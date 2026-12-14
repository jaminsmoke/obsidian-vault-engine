import { describe, expect, test } from "bun:test";
import type { WorkflowEntry } from "../../registry/entries";
import { Debouncer, TimedTriggers } from "./triggers";

function fakeTimers() {
  let next = 1;
  const live = new Map<number, () => void>();
  return {
    live,
    timers: {
      set: (callback: () => void) => { const id = next++; live.set(id, callback); return id; },
      clear: (id: number) => { live.delete(id); },
    },
    flush: () => { for (const [id, callback] of [...live]) { live.delete(id); callback(); } },
  };
}

describe("Debouncer (file-modify, P244)", () => {
  test("solo dispara la última edición de cada clave", () => {
    const fake = fakeTimers();
    const debouncer = new Debouncer(fake.timers);
    const fired: string[] = [];
    debouncer.touch("a", 3000, () => fired.push("a1"));
    debouncer.touch("a", 3000, () => fired.push("a2"));
    debouncer.touch("b", 3000, () => fired.push("b"));
    expect(debouncer.size).toBe(2);
    fake.flush();
    expect(fired.sort()).toEqual(["a2", "b"]);
    expect(debouncer.size).toBe(0);
  });

  test("clear cancela los pendientes (unload)", () => {
    const fake = fakeTimers();
    const debouncer = new Debouncer(fake.timers);
    const fired: string[] = [];
    debouncer.touch("a", 3000, () => fired.push("a"));
    debouncer.clear();
    expect(fake.live.size).toBe(0);
    fake.flush();
    expect(fired).toEqual([]);
  });
});

const entry = (event: string, extra: Partial<WorkflowEntry>): WorkflowEntry => ({
  path: "Público/Lógica/Flujo.workflow", event, workflow: "flujo", kind: "interval", ...extra,
});
const at = (text: string) => new Date(text);

describe("TimedTriggers (P244)", () => {
  test("interval dispara un periodo después de verse y luego cada periodo", () => {
    const timed = new TimedTriggers();
    const every = entry("cada", { kind: "interval", every: 60_000 });
    expect(timed.due([every], [], at("2026-12-11T10:00:00"))).toEqual([]);
    expect(timed.due([every], [], at("2026-12-11T10:00:40"))).toEqual([]);
    expect(timed.due([every], [], at("2026-12-11T10:01:00"))).toEqual([every]);
    expect(timed.due([every], [], at("2026-12-11T10:01:20"))).toEqual([]);
    expect(timed.due([every], [], at("2026-12-11T10:02:00"))).toEqual([every]);
  });

  test("cambiar el periodo reinicia la cuenta y quitar el evento poda su estado", () => {
    const timed = new TimedTriggers();
    timed.due([entry("cada", { every: 60_000 })], [], at("2026-12-11T10:00:00"));
    const slower = entry("cada", { every: 120_000 });
    expect(timed.due([slower], [], at("2026-12-11T10:01:00"))).toEqual([]);
    expect(timed.due([slower], [], at("2026-12-11T10:03:00"))).toEqual([slower]);
    timed.due([], [], at("2026-12-11T10:04:00"));
    expect(timed.due([slower], [], at("2026-12-11T10:06:00"))).toEqual([]);
  });

  test("schedule dispara una vez por minuto y día elegido", () => {
    const timed = new TimedTriggers();
    const daily = entry("diario", { kind: "schedule", time: "09:00" });
    // 2026-12-11 es viernes.
    const weekdays = entry("laborables", { kind: "schedule", time: "09:00", days: ["mon", "tue"] });
    expect(timed.due([], [daily, weekdays], at("2026-12-11T08:59:50"))).toEqual([]);
    expect(timed.due([], [daily, weekdays], at("2026-12-11T09:00:05"))).toEqual([daily]);
    expect(timed.due([], [daily, weekdays], at("2026-12-11T09:00:25"))).toEqual([]);
    expect(timed.due([], [daily, weekdays], at("2026-12-12T09:00:10"))).toEqual([daily]);
    expect(timed.due([], [daily, weekdays], at("2026-12-14T09:00:10"))).toEqual([daily, weekdays]);
  });
});
