import { describe, expect, test } from "bun:test";
import { isRecord, optionalText } from "./guards";

describe("isRecord", () => {
  test("acepta objetos planos", () => {
    expect(isRecord({ a: 1 })).toBe(true);
    expect(isRecord(Object.create(null))).toBe(true);
  });

  test("rechaza null, arrays y escalares", () => {
    expect(isRecord(null)).toBe(false);
    expect(isRecord([])).toBe(false);
    expect(isRecord("texto")).toBe(false);
    expect(isRecord(1)).toBe(false);
    expect(isRecord(undefined)).toBe(false);
  });
});

describe("optionalText", () => {
  test("recorta y devuelve texto no vacío", () => {
    expect(optionalText("  hola  ")).toBe("hola");
  });

  test("devuelve undefined para vacío o solo espacios", () => {
    expect(optionalText("")).toBeUndefined();
    expect(optionalText("   ")).toBeUndefined();
  });

  test("devuelve undefined para valores que no son texto", () => {
    expect(optionalText(42)).toBeUndefined();
    expect(optionalText(null)).toBeUndefined();
  });
});
