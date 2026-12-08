import { describe, expect, test } from "bun:test";
import { isValidBaseRef } from "./base-ref";

describe("isValidBaseRef", () => {
  test("acepta una ruta relativa con extensión .base", () => {
    expect(isValidBaseRef("Paneles/Mi base.base")).toBe(true);
  });

  test("acepta una vista con #", () => {
    expect(isValidBaseRef("Paneles/Mi base.base#Vista 1")).toBe(true);
  });

  test("rechaza una referencia sin extensión", () => {
    expect(isValidBaseRef("Paneles/Mi base")).toBe(false);
  });

  test("rechaza rutas con ..", () => {
    expect(isValidBaseRef("../Paneles/Mi base.base")).toBe(false);
    expect(isValidBaseRef("Paneles/../Mi base.base")).toBe(false);
  });

  test("rechaza corchetes, pipes y saltos de línea", () => {
    expect(isValidBaseRef("Paneles/[x].base")).toBe(false);
    expect(isValidBaseRef("Paneles/a|b.base")).toBe(false);
    expect(isValidBaseRef("Paneles/a.base\n")).toBe(false);
  });

  test("rechaza una referencia vacía o solo con #", () => {
    expect(isValidBaseRef("")).toBe(false);
    expect(isValidBaseRef("#Vista")).toBe(false);
  });

  test("rechaza más de una vista", () => {
    expect(isValidBaseRef("Paneles/a.base#uno#dos")).toBe(false);
  });
});
