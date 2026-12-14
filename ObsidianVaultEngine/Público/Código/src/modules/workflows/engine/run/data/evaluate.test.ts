import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../../core/i18n";
import { parseDataNode } from "../../../kismet/nodes/families/data/parse";
import type { DataNode } from "../../../kismet/nodes/types";
import { evaluateDataNode } from "./evaluate";
import { compareValues, textOf } from "./shared";

const NOW = Date.parse("2026-06-15T12:00:00Z");
const context = { now: NOW, clock: () => NOW };

function node(yaml: Record<string, unknown>): DataNode {
  return parseDataNode(yaml, "n", undefined) as DataNode;
}

function evaluate(yaml: Record<string, unknown>, wired: Record<string, unknown> = {}) {
  return evaluateDataNode(node(yaml), (pin) => Promise.resolve(wired[pin]), context);
}

async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

describe("familia Datos: evaluación (P258)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("Compare cubre los operadores del if", async () => {
    expect(compareValues("eq", 1, 1)).toBe(true);
    expect(compareValues("eq", 1, "1")).toBe(false);
    expect(compareValues("neq", "a", "b")).toBe(true);
    expect(compareValues("gt", 3, 2)).toBe(true);
    expect(compareValues("gte", 2, 2)).toBe(true);
    expect(compareValues("lt", "a", "b")).toBe(true);
    expect(compareValues("lte", 3, 2)).toBe(false);
    expect(compareValues("gt", {}, 1)).toBe(false);
    expect(await evaluate({ op: "compare", cmp: "gt", values: { b: 10 } }, { a: 12 })).toEqual({ result: true });
    expect(await evaluate({ op: "compare", values: { a: "x", b: "x" } })).toEqual({ result: true });
  });

  test("And, Or, Not, Exists y Select", async () => {
    expect(await evaluate({ op: "and", values: { a: true, b: false } })).toEqual({ result: false });
    expect(await evaluate({ op: "or", values: { a: true, b: false } })).toEqual({ result: true });
    expect(await evaluate({ op: "not" }, { a: false })).toEqual({ result: true });
    expect(await evaluate({ op: "exists" })).toEqual({ result: false });
    expect(await evaluate({ op: "exists" }, { value: 0 })).toEqual({ result: true });
    expect(await evaluate({ op: "exists" }, { value: null })).toEqual({ result: false });
    expect(await evaluate({ op: "select", values: { whenTrue: "sí", whenFalse: "no" } }, { condition: true })).toEqual({ value: "sí" });
    expect(await evaluate({ op: "select", values: { condition: false, whenTrue: "sí" } })).toEqual({ value: undefined });
  });

  test("Older Than usa el instante de la ejecución", async () => {
    expect(await evaluate({ op: "older-than", values: { days: 30 } }, { date: "2026-01-01" })).toEqual({ result: true });
    expect(await evaluate({ op: "older-than", values: { days: 30 } }, { date: "2026-06-10" })).toEqual({ result: false });
    expect(await evaluate({ op: "older-than", values: { days: 1 } })).toEqual({ result: false });
    expect(await evaluate({ op: "older-than", values: { days: 1 } }, { date: "no es fecha" })).toEqual({ result: false });
  });

  test("Make/Break Object con campos tipados", async () => {
    expect(await evaluate({ op: "make-object", fields: "titulo: String, n: Number" }, { titulo: "A", n: 2 }))
      .toEqual({ result: { titulo: "A", n: 2 } });
    expect(await evaluate({ op: "make-object", fields: ["a", "b"], values: { a: 1 } })).toEqual({ result: { a: 1 } });
    expect(await evaluate({ op: "break-object", fields: { titulo: "String", falta: "Any" } }, { object: { titulo: "A", otro: 1 } }))
      .toEqual({ titulo: "A", falta: undefined });
    expect(await failure(evaluate({ op: "break-object", fields: { n: "Number" } }, { object: { n: "dos" } })))
      .toContain("n");
  });

  test("Make/Break Array", async () => {
    expect(await evaluate({ op: "make-array", count: 3, values: { item0: "a", item2: "c" } })).toEqual({ result: ["a", "c"] });
    expect(await evaluate({ op: "break-array", count: 2 }, { list: ["x", "y", "z"] })).toEqual({ item0: "x", item1: "y", length: 3 });
    expect(await evaluate({ op: "break-array", count: 2 }, { list: [] })).toEqual({ item0: undefined, item1: undefined, length: 0 });
  });

  test("Get Field, Set Field y Keys", async () => {
    const object = { a: { b: 5 }, c: "x" };
    expect(await evaluate({ op: "get-field", path: "a.b" }, { object })).toEqual({ value: 5 });
    expect(await evaluate({ op: "get-field", path: "nada" }, { object })).toEqual({ value: undefined });
    expect(await failure(evaluate({ op: "get-field", path: "c", element: "Number" }, { object }))).toContain("Number");
    const set = await evaluate({ op: "set-field", path: "a.d.e", values: { value: 1 } }, { object });
    expect(set).toEqual({ result: { a: { b: 5, d: { e: 1 } }, c: "x" } });
    expect(object).toEqual({ a: { b: 5 }, c: "x" });
    expect(await evaluate({ op: "keys" }, { object })).toEqual({ result: ["a", "c"] });
  });

  test("Parse JSON y To JSON", async () => {
    expect(await evaluate({ op: "parse-json" }, { text: '{"a":[1,2]}' })).toEqual({ value: { a: [1, 2] } });
    expect(await failure(evaluate({ op: "parse-json" }, { text: "{a" }))).toContain("JSON");
    expect(await evaluate({ op: "to-json" }, { value: { a: 1 } })).toEqual({ result: '{"a":1}' });
    expect(await evaluate({ op: "to-json", pretty: true }, { value: { a: 1 } })).toEqual({ result: '{\n  "a": 1\n}' });
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(await failure(evaluate({ op: "to-json" }, { value: circular }))).toContain("JSON");
  });

  test("conversiones", async () => {
    expect(await evaluate({ op: "to-string" }, { value: 12 })).toEqual({ result: "12" });
    expect(await evaluate({ op: "to-string" }, { value: { a: 1 } })).toEqual({ result: '{"a":1}' });
    expect(await evaluate({ op: "to-string" })).toEqual({ result: "" });
    expect(await evaluate({ op: "to-number" }, { value: " 3.5 " })).toEqual({ result: 3.5 });
    expect(await evaluate({ op: "to-number" }, { value: true })).toEqual({ result: 1 });
    expect(await failure(evaluate({ op: "to-number" }, { value: "" }))).toContain("número");
    expect(await failure(evaluate({ op: "to-number" }, { value: "abc" }))).toContain("abc");
    expect(await evaluate({ op: "to-boolean" }, { value: "Sí" })).toEqual({ result: true });
    expect(await evaluate({ op: "to-boolean" }, { value: "no" })).toEqual({ result: false });
    expect(await evaluate({ op: "to-boolean" }, { value: 2 })).toEqual({ result: true });
    expect(await failure(evaluate({ op: "to-boolean" }, { value: "quizá" }))).toContain("quizá");
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(textOf(circular)).toBe("[unserializable]");
  });

  test("entradas obligatorias y valores escritos con tipo", async () => {
    expect(await failure(evaluate({ op: "and", values: { a: true } }))).toContain("b");
    expect(await failure(evaluate({ op: "older-than", values: { days: "muchos" } }))).toContain("Number");
    expect(await evaluate({ op: "parse-json", values: { text: 5 } })).toEqual({ value: 5 });
  });
});
