import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import {
  parseWorkflowSubscriptions, SUBSCRIPTIONS_MAX, subscriptionsRecord, subscriptionSummary,
} from "./subscriptions";

const run = { kind: "run" };

/** Cada prueba corre en español: los mensajes de error salen de `t`. */
const es = (body: () => void) => () => withLocale("es", body);

describe("suscripciones del workflow (P266)", () => {
  test("sin lista devuelve una lista vacía", () => {
    expect(parseWorkflowSubscriptions(undefined)).toEqual([]);
  });

  test("lee evento, referencia y acción", () => {
    const subscriptions = parseWorkflowSubscriptions([
      { event: "file-modify", reference: { kind: "folder", value: "/Notas/" }, action: run },
      { event: "file-create", reference: { kind: "file", value: "Notas/Hoy.md" }, action: { kind: "custom", name: "nueva-nota" } },
      { event: "page-open", reference: { kind: "zone", value: "público" }, action: { kind: "run", event: "inicio" } },
    ]);
    expect(subscriptions).toEqual([
      { event: "file-modify", reference: { kind: "folder", value: "Notas" }, action: { kind: "run" } },
      { event: "file-create", reference: { kind: "file", value: "Notas/Hoy.md" }, action: { kind: "custom", name: "nueva-nota" } },
      { event: "page-open", reference: { kind: "zone", value: "público" }, action: { kind: "run", event: "inicio" } },
    ]);
  });

  test("la zona se guarda tal cual, sin normalizar la caja", () => {
    const [subscription] = parseWorkflowSubscriptions([
      { event: "file-open", reference: { kind: "zone", value: "Público" }, action: run },
    ]);
    expect(subscription.reference.value).toBe("Público");
  });

  test("rechaza listas y entradas mal formadas", es(() => {
    expect(() => parseWorkflowSubscriptions({})).toThrow(/lista de suscripciones/);
    expect(() => parseWorkflowSubscriptions([1])).toThrow(/no es un objeto/);
    expect(() => parseWorkflowSubscriptions([{ event: "file-delete" }])).toThrow(/referencia válida/);
  }));

  test("rechaza eventos, referencias, zonas, acciones y nombres desconocidos", es(() => {
    const bad = (entry: unknown) => () => parseWorkflowSubscriptions([entry]);
    expect(bad({ event: "file-move", reference: { kind: "file", value: "a.md" }, action: run })).toThrow(/evento desconocido/);
    expect(bad({ event: "file-open", reference: { kind: "glob", value: "a" }, action: run })).toThrow(/referencia válida/);
    expect(bad({ event: "file-open", reference: { kind: "file", value: "  " }, action: run })).toThrow(/valor de referencia/);
    expect(bad({ event: "file-open", reference: { kind: "zone", value: "Otra" }, action: run })).toThrow(/Privado o Público/);
    expect(bad({ event: "file-open", reference: { kind: "file", value: "a.md" }, action: { kind: "shout" } })).toThrow(/acción válida/);
    expect(bad({ event: "file-open", reference: { kind: "file", value: "a.md" }, action: { kind: "custom", name: "Mal Nombre" } })).toThrow(/nombre de evento custom/);
  }));

  test("rechaza duplicados y listas demasiado largas", es(() => {
    const entry = { event: "file-open", reference: { kind: "file", value: "a.md" }, action: run };
    expect(() => parseWorkflowSubscriptions([entry, entry])).toThrow(/repite otra igual/);
    const many = Array.from({ length: SUBSCRIPTIONS_MAX + 1 }, (_, index) => ({
      event: "file-open", reference: { kind: "file", value: `n${index}.md` }, action: run,
    }));
    expect(() => parseWorkflowSubscriptions(many)).toThrow(/como mucho/);
  }));

  test("ida y vuelta al documento", () => {
    const list = parseWorkflowSubscriptions([
      { event: "file-rename", reference: { kind: "zone", value: "Privado" }, action: { kind: "run", event: "inicio" } },
      { event: "file-delete", reference: { kind: "match", value: "tag:#temporal" }, action: { kind: "custom", name: "limpieza" } },
    ]);
    expect(subscriptionsRecord(list)).toEqual([
      { event: "file-rename", reference: { kind: "zone", value: "Privado" }, action: { kind: "run", event: "inicio" } },
      { event: "file-delete", reference: { kind: "match", value: "tag:#temporal" }, action: { kind: "custom", name: "limpieza" } },
    ]);
    expect(parseWorkflowSubscriptions(subscriptionsRecord(list))).toEqual(list);
  });

  test("el resumen traduce evento y referencia", es(() => {
    const [subscription] = parseWorkflowSubscriptions([
      { event: "file-modify", reference: { kind: "folder", value: "Notas" }, action: run },
    ]);
    expect(subscriptionSummary(subscription)).toBe("Archivo modificado · Carpeta Notas");
  }));
});
