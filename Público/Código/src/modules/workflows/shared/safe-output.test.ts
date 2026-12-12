import { describe, expect, test } from "bun:test";
import { CIRCULAR, safeOutput, safeOutputLimits } from "./safe-output";

describe("salida defensiva de Print y Return (P259)", () => {
  test("lo que ya es JSON dentro de los límites sale igual", () => {
    const data = [{ a: 1, b: "x", c: [true, null, { d: 2.5 }] }, { a: 2 }];
    expect(safeOutput(data)).toEqual(data);
    expect(safeOutput("hola")).toBe("hola");
    expect(safeOutput(null)).toBeNull();
    expect(safeOutput(undefined)).toBeUndefined();
    expect(safeOutput({ a: undefined, b: 1 })).toEqual({ b: 1 });
  });

  test("referencias circulares → [circular]; las compartidas no lo son", () => {
    const loop: Record<string, unknown> = { name: "a" };
    loop.self = loop;
    loop.list = [loop];
    expect(safeOutput(loop)).toEqual({ name: "a", self: CIRCULAR, list: [CIRCULAR] });
    const shared = { x: 1 };
    expect(safeOutput({ a: shared, b: shared })).toEqual({ a: { x: 1 }, b: { x: 1 } });
  });

  test("valores que no son JSON pasan a texto", () => {
    function hola() { return 1; }
    const out = safeOutput({
      n: Number.NaN, inf: Number.POSITIVE_INFINITY, big: BigInt(12), sym: Symbol("s"), fn: hola, arrow: () => 0,
      error: new TypeError("mal"), date: new Date("2026-01-02T00:00:00Z"), bad: new Date("x"),
      map: new Map<unknown, unknown>([["k", 1], [2, "dos"]]), set: new Set([1, 1, 2]), re: /a+/g,
    });
    expect(out).toEqual({
      n: "NaN", inf: "Infinity", big: "12n", sym: "Symbol(s)", fn: "[function hola]", arrow: "[function arrow]",
      error: "TypeError: mal", date: "2026-01-02T00:00:00.000Z", bad: "Invalid Date",
      map: { k: 1, 2: "dos" }, set: [1, 2], re: "/a+/g",
    });
  });

  test("profundidad, listas, claves, textos y total acotados", () => {
    let deep: unknown = "fondo";
    for (let level = 0; level < 50; level++) deep = { level, deep };
    expect(JSON.stringify(safeOutput(deep))).toContain("[…]");
    const limits = { ...safeOutputLimits, items: 3, keys: 2, chars: 5 };
    expect(safeOutput([1, 2, 3, 4, 5], limits)).toEqual([1, 2, 3, "… (+2)"]);
    expect(safeOutput({ a: 1, b: 2, c: 3 }, limits)).toEqual({ a: 1, b: 2, "…": "+1" });
    expect(safeOutput("abcdefgh", limits)).toBe("abcde… (+3)");
    const huge = Array.from({ length: 50 }, () => Array.from({ length: 50 }, (_, index) => index));
    const out = safeOutput(huge, { ...safeOutputLimits, total: 100 }) as unknown[];
    expect(out).toHaveLength(50);
    expect(out.at(-1)).toBe("[…]");
  });

  test("un getter que lanza no rompe nada", () => {
    const hostile = Object.defineProperty({}, "boom", { enumerable: true, get() { throw new Error("no"); } });
    expect(safeOutput(hostile)).toBe("[…]");
  });

  test("el texto activo se conserva como texto (sin interpretar)", () => {
    const text = "<img src=x onerror=alert(1)> [[Nota]] `rm -rf /`";
    expect(safeOutput({ text })).toEqual({ text });
  });
});
