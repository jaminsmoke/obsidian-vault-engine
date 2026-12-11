import { describe, expect, test } from "bun:test";
import { inputRowsFromSpecs, specsFromInputRows } from "./input-rows";

describe("input rows (P244)", () => {
  test("ida y vuelta de texto con opciones, número con rango y booleano", () => {
    const specs = {
      modo: { type: "text" as const, default: "rápido", options: ["rápido", "lento"] },
      limite: { type: "number" as const, default: 5, min: 1, max: 10 },
      activo: { type: "boolean" as const, default: true },
    };
    const rows = inputRowsFromSpecs(specs);
    expect(rows).toEqual([
      { name: "modo", type: "text", fallback: "rápido", extra: "rápido, lento" },
      { name: "limite", type: "number", fallback: "5", extra: "1..10" },
      { name: "activo", type: "boolean", fallback: "true", extra: "" },
    ]);
    expect(specsFromInputRows(rows, "e")).toEqual(specs);
  });

  test("ignora filas sin nombre y devuelve undefined si no queda ninguna", () => {
    expect(specsFromInputRows([{ name: " ", type: "text", fallback: "", extra: "" }], "e")).toBeUndefined();
    expect(specsFromInputRows([{ name: "n", type: "number", fallback: "", extra: "1.." }], "e"))
      .toEqual({ n: { type: "number", min: 1 } });
  });

  test("rechaza duplicados, números y rangos inválidos", () => {
    expect(() => specsFromInputRows([
      { name: "a", type: "text", fallback: "", extra: "" },
      { name: "a", type: "text", fallback: "", extra: "" },
    ], "e")).toThrow();
    expect(() => specsFromInputRows([{ name: "a", type: "number", fallback: "x", extra: "" }], "e")).toThrow();
    expect(() => specsFromInputRows([{ name: "a", type: "number", fallback: "", extra: "1-5" }], "e")).toThrow();
    expect(() => specsFromInputRows([{ name: "a", type: "boolean", fallback: "sí", extra: "" }], "e")).toThrow();
  });
});
