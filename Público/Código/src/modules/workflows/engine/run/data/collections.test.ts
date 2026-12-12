import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../../core/i18n";
import { parseDataNode } from "../../../kismet/nodes/families/data/parse";
import type { DataNode } from "../../../kismet/nodes/types";
import { evaluateDataNode } from "./evaluate";

const NOW = Date.parse("2026-06-15T12:00:00Z");
let tick = 0;
const context = { now: NOW, clock: () => NOW + (tick += 1000) };

function evaluate(yaml: Record<string, unknown>, wired: Record<string, unknown> = {}) {
  const node = parseDataNode(yaml, "n", undefined) as DataNode;
  return evaluateDataNode(node, (pin) => Promise.resolve(wired[pin]), context);
}

async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

const rows = [{ n: 3, t: "b", d: "2026-01-03" }, { n: 1, t: "a", d: "2026-01-01" }, { n: 2, t: "c", d: "2026-01-02" }];

describe("familia Datos: texto, listas, matemáticas y fechas (P259)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("texto", async () => {
    expect(await evaluate({ op: "join" }, { list: ["a", 1, true] })).toEqual({ result: "a, 1, true" });
    expect(await evaluate({ op: "join", values: { separator: "-" } }, { list: [] })).toEqual({ result: "" });
    expect(await evaluate({ op: "split" }, { text: "a,b,,c" })).toEqual({ result: ["a", "b", "", "c"] });
    expect(await evaluate({ op: "replace", values: { search: ".", replacement: "!" } }, { text: "a.b.c" })).toEqual({ result: "a!b!c" });
    expect(await evaluate({ op: "replace", values: { search: "" } }, { text: "abc" })).toEqual({ result: "abc" });
    expect(await evaluate({ op: "text-contains", values: { search: "Mundo" } }, { text: "Hola Mundo" })).toEqual({ result: true });
    expect(await evaluate({ op: "text-contains", values: { search: "mundo" } }, { text: "Hola Mundo" })).toEqual({ result: false });
    expect(await evaluate({ op: "format-text", template: "{n} notas de {who}, {otro}", fields: "n: Number, who" }, { n: 3, who: { a: 1 } }))
      .toEqual({ result: '3 notas de {"a":1}, {otro}' });
    expect(await evaluate({ op: "to-lower" }, { text: "ÁRBOL" })).toEqual({ result: "árbol" });
    expect(await evaluate({ op: "to-upper" }, { text: "ñu" })).toEqual({ result: "ÑU" });
    expect(await evaluate({ op: "trim" }, { text: "  x \n" })).toEqual({ result: "x" });
    expect(await evaluate({ op: "text-length" }, { text: "año🙂" })).toEqual({ result: 4 });
  });

  test("listas: acceso", async () => {
    expect(await evaluate({ op: "get-item", values: { index: 1 } }, { list: ["a", "b"] })).toEqual({ value: "b" });
    expect(await evaluate({ op: "get-item", values: { index: -1 } }, { list: ["a", "b"] })).toEqual({ value: "b" });
    expect(await evaluate({ op: "get-item" }, { list: ["a"] })).toEqual({ value: "a" });
    expect(await failure(evaluate({ op: "get-item", values: { index: 5 } }, { list: ["a"] }))).toContain("fuera de la lista");
    expect(await failure(evaluate({ op: "get-item", values: { index: 0.5 } }, { list: ["a"] }))).toContain("0.5");
    expect(await failure(evaluate({ op: "get-item", element: "Number" }, { list: ["a"] }))).toContain("Number");
    expect(await evaluate({ op: "first" }, { list: [1, 2] })).toEqual({ value: 1 });
    expect(await evaluate({ op: "last" }, { list: [1, 2] })).toEqual({ value: 2 });
    expect(await failure(evaluate({ op: "first" }, { list: [] }))).toContain("vacía");
    expect(await failure(evaluate({ op: "last" }, { list: [] }))).toContain("vacía");
    expect(await evaluate({ op: "array-length" }, { list: [1, 2, 3] })).toEqual({ result: 3 });
    expect(await evaluate({ op: "array-contains" }, { list: [{ a: 1 }], value: { a: 1 } })).toEqual({ result: true });
    expect(await evaluate({ op: "array-contains" }, { list: [1, 2], value: "1" })).toEqual({ result: false });
  });

  test("listas: transformación", async () => {
    expect(await evaluate({ op: "filter", path: "n", cmp: "gte", values: { value: 2 } }, { list: rows }))
      .toEqual({ result: [rows[0], rows[2]] });
    expect(await evaluate({ op: "filter", values: { value: "x" } }, { list: ["x", "y", "x"] })).toEqual({ result: ["x", "x"] });
    expect(await evaluate({ op: "map-field", path: "t" }, { list: rows })).toEqual({ result: ["b", "a", "c"] });
    expect(await evaluate({ op: "sort", path: "n", sortAs: "number" }, { list: rows })).toEqual({ result: [rows[1], rows[2], rows[0]] });
    expect(await evaluate({ op: "sort", path: "d", sortAs: "date", direction: "desc" }, { list: rows }))
      .toEqual({ result: [rows[0], rows[2], rows[1]] });
    expect(await evaluate({ op: "sort" }, { list: ["b", "c", "a"] })).toEqual({ result: ["a", "b", "c"] });
    expect(await evaluate({ op: "slice", values: { start: 1 } }, { list: [1, 2, 3] })).toEqual({ result: [2, 3] });
    expect(await evaluate({ op: "slice", values: { start: 0, end: -1 } }, { list: [1, 2, 3] })).toEqual({ result: [1, 2] });
    expect(await evaluate({ op: "concat" }, { a: [1], b: [2, 3] })).toEqual({ result: [1, 2, 3] });
    expect(await evaluate({ op: "unique" }, { list: [1, "1", 1, { a: 1 }, { a: 1 }] })).toEqual({ result: [1, "1", { a: 1 }] });
    const input = [3, 1, 2];
    await evaluate({ op: "sort", sortAs: "number" }, { list: input });
    expect(input).toEqual([3, 1, 2]);
  });

  test("matemáticas", async () => {
    expect(await evaluate({ op: "add", values: { a: 2, b: 3 } })).toEqual({ result: 5 });
    expect(await evaluate({ op: "subtract", values: { a: 2, b: 3 } })).toEqual({ result: -1 });
    expect(await evaluate({ op: "multiply", values: { a: 2, b: 3 } })).toEqual({ result: 6 });
    expect(await evaluate({ op: "divide", values: { a: 3, b: 2 } })).toEqual({ result: 1.5 });
    expect(await failure(evaluate({ op: "divide", values: { a: 3, b: 0 } }))).toBe("No se puede dividir entre cero.");
    expect(await evaluate({ op: "min", values: { a: 2, b: -3 } })).toEqual({ result: -3 });
    expect(await evaluate({ op: "max", values: { a: 2, b: -3 } })).toEqual({ result: 2 });
    expect(await evaluate({ op: "round", values: { value: 2.345, decimals: 1 } })).toEqual({ result: 2.3 });
    expect(await evaluate({ op: "round", values: { value: 2.5 } })).toEqual({ result: 3 });
    expect(await failure(evaluate({ op: "round", values: { value: 2.5, decimals: -1 } }))).toContain("decimales");
    expect(await evaluate({ op: "clamp", values: { value: 12, min: 0, max: 10 } })).toEqual({ result: 10 });
    expect(await evaluate({ op: "clamp", values: { value: -2, min: 0, max: 10 } })).toEqual({ result: 0 });
    expect(await failure(evaluate({ op: "clamp", values: { value: 1, min: 5, max: 1 } }))).toContain("Mín");
    expect(await failure(evaluate({ op: "multiply", values: { a: 1e308, b: 10 } }))).toContain("finito");
    expect(await failure(evaluate({ op: "add", values: { a: "dos", b: 1 } }))).toContain("Number");
  });

  test("fechas", async () => {
    const first = await evaluate({ op: "now" });
    const second = await evaluate({ op: "now" });
    expect(first.result).not.toBe(second.result);
    expect(typeof first.result === "string" && first.result.endsWith("Z")).toBe(true);
    expect(await evaluate({ op: "parse-date" }, { text: "2026-03-01T10:00:00Z" })).toEqual({ result: "2026-03-01T10:00:00.000Z" });
    expect(await failure(evaluate({ op: "parse-date" }, { text: "mañana" }))).toBe("mañana no es una fecha válida.");
    const local = new Date(2026, 0, 2, 3, 4, 5).toISOString();
    expect(await evaluate({ op: "format-date", pattern: "DD/MM/YYYY HH:mm:ss" }, { date: local })).toEqual({ result: "02/01/2026 03:04:05" });
    expect(await evaluate({ op: "format-date" }, { date: local })).toEqual({ result: "2026-01-02" });
    expect(await evaluate({ op: "add-days", values: { days: 2 } }, { date: "2026-01-30T00:00:00Z" })).toEqual({ result: "2026-02-01T00:00:00.000Z" });
    expect(await evaluate({ op: "add-days", values: { days: -1 } }, { date: "2026-01-01T00:00:00Z" })).toEqual({ result: "2025-12-31T00:00:00.000Z" });
    expect(await evaluate({ op: "days-between" }, { from: "2026-01-01", to: "2026-01-11T12:00:00Z" })).toEqual({ result: 10 });
    expect(await evaluate({ op: "days-between" }, { from: "2026-01-11", to: "2026-01-01" })).toEqual({ result: -10 });
    expect(await failure(evaluate({ op: "days-between", values: { from: "x" } }, { to: "2026-01-01" }))).toContain("Date");
  });
});
