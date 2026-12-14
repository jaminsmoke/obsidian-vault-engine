import { describe, expect, test } from "bun:test";
import { differsFromDefault, isEmptyValue, matchesFilter, normalizeSearch, sameValue, SectionMemory } from "./state";

describe("estado del kit Details (P248)", () => {
  test("SectionMemory recuerda por clave y usa el valor por defecto", () => {
    const memory = new SectionMemory();
    expect(memory.isOpen("tool:paginate", false)).toBe(false);
    memory.remember("tool:paginate", true);
    expect(memory.isOpen("tool:paginate", false)).toBe(true);
    expect(memory.isOpen("otra")).toBe(true);
  });

  test("sameValue ignora el orden de claves y las claves undefined", () => {
    expect(sameValue({ a: 1, b: [1, 2] }, { b: [1, 2], a: 1, c: undefined })).toBe(true);
    expect(sameValue([1, 2], [2, 1])).toBe(false);
  });

  test("differsFromDefault: ↩ solo cuando hay algo distinto del defecto", () => {
    expect(differsFromDefault(undefined, 100)).toBe(false);
    expect(differsFromDefault(100, 100)).toBe(false);
    expect(differsFromDefault(50, 100)).toBe(true);
    expect(differsFromDefault("", undefined)).toBe(false);
    expect(differsFromDefault("Notas", undefined)).toBe(true);
    expect(differsFromDefault(false, undefined)).toBe(false);
    expect(differsFromDefault(true, false)).toBe(true);
    expect(differsFromDefault({}, undefined)).toBe(false);
    expect(isEmptyValue([])).toBe(true);
  });

  test("la búsqueda no distingue tildes ni mayúsculas y exige todas las palabras", () => {
    expect(normalizeSearch("Configuración")).toBe("configuracion");
    expect(matchesFilter("pagin", "Paginación", "paginate")).toBe(true);
    expect(matchesFilter("tamaño pagina", "Tamaño de página")).toBe(true);
    expect(matchesFilter("tamaño cuenta", "Tamaño de página")).toBe(false);
    expect(matchesFilter("  ", "lo que sea")).toBe(true);
  });
});
