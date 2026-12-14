import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { pinType } from "./pin-types";
import { coercePinValue, pinValueMatches } from "./pin-values";

describe("valores de pin (P256)", () => {
  test("las referencias del Vault son rutas con la forma de su nivel", () => {
    expect(pinValueMatches(pinType("Project"), "")).toBe(true);
    expect(pinValueMatches(pinType("Project"), "Público")).toBe(false);
    expect(pinValueMatches(pinType("Zone"), "Público")).toBe(true);
    expect(pinValueMatches(pinType("Zone"), "Público/Lógica")).toBe(false);
    expect(pinValueMatches(pinType("Subvault"), "Público/Lógica")).toBe(true);
    expect(pinValueMatches(pinType("Subvault"), "Público")).toBe(false);
    expect(pinValueMatches(pinType("File"), "Público/Lógica/a.md")).toBe(true);
    expect(pinValueMatches(pinType("Folder"), 3)).toBe(false);
  });

  test("escalares, fechas, objetos y listas tipadas", () => {
    expect(pinValueMatches(pinType("Number"), 2)).toBe(true);
    expect(pinValueMatches(pinType("Number"), Number.NaN)).toBe(false);
    expect(pinValueMatches(pinType("Boolean"), false)).toBe(true);
    expect(pinValueMatches(pinType("Date"), "2026-12-12")).toBe(true);
    expect(pinValueMatches(pinType("Date"), "mañana")).toBe(false);
    expect(pinValueMatches(pinType("Object"), { a: 1 })).toBe(true);
    expect(pinValueMatches(pinType("Object"), [1])).toBe(false);
    expect(pinValueMatches(pinType("Array", "Number"), [1, 2])).toBe(true);
    expect(pinValueMatches(pinType("Array", "Number"), [1, "2"])).toBe(false);
    expect(pinValueMatches(pinType("Array"), [1, "2"])).toBe(true);
    expect(pinValueMatches(pinType("Any"), undefined)).toBe(true);
  });

  test("sube por la cascada al convertir", () => {
    const file = "Público/Lógica/Notas/a.md";
    expect(coercePinValue(file, pinType("File"), pinType("Folder"), "x")).toBe("Público/Lógica/Notas");
    expect(coercePinValue(file, pinType("File"), pinType("Subvault"), "x")).toBe("Público/Lógica");
    expect(coercePinValue(file, pinType("File"), pinType("Zone"), "x")).toBe("Público");
    expect(coercePinValue(file, pinType("File"), pinType("Project"), "x")).toBe("");
    expect(coercePinValue("Público/Lógica", pinType("Subvault"), pinType("Zone"), "x")).toBe("Público");
  });

  test("convierte a texto y valida lo que llega por Any", () => {
    expect(coercePinValue(3, pinType("Number"), pinType("String"), "x")).toBe("3");
    expect(coercePinValue(true, pinType("Boolean"), pinType("String"), "x")).toBe("true");
    expect(coercePinValue(4, pinType("Any"), pinType("Number"), "x")).toBe(4);
    withLocale("es", () => {
      expect(() => coercePinValue("4", pinType("Any"), pinType("Number"), "umbral"))
        .toThrow("El pin umbral esperaba un valor de tipo Number.");
      expect(() => coercePinValue("a", pinType("String"), pinType("Number"), "umbral"))
        .toThrow("El pin umbral no puede recibir String como Number.");
    });
    withLocale("en", () => {
      expect(() => coercePinValue("Público", pinType("Zone"), pinType("File"), "file"))
        .toThrow("Pin file cannot receive Zone as File.");
    });
  });
});
