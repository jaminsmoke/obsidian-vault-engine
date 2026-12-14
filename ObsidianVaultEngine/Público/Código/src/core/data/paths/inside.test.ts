import { describe, expect, test } from "bun:test";
import { isPathInside } from "./inside";
import { posix } from "./posix";

describe("isPathInside", () => {
  test("la propia raíz cuenta como dentro", () => {
    expect(isPathInside("Privado", "Privado")).toBe(true);
  });

  test("descendientes directos y profundos", () => {
    expect(isPathInside("Privado/nota.md", "Privado")).toBe(true);
    expect(isPathInside("Privado/Lógica/a/b.md", "Privado/Lógica")).toBe(true);
  });

  test("prefijos engañosos no cuentan (segmentos completos)", () => {
    expect(isPathInside("foo-bar", "foo")).toBe(false);
    expect(isPathInside("foo-bar/x.md", "foo")).toBe(false);
    expect(isPathInside("foobar", "foo")).toBe(false);
    expect(isPathInside("Privado2/a.md", "Privado")).toBe(false);
  });

  test("el padre no está dentro del hijo", () => {
    expect(isPathInside("Privado", "Privado/Lógica")).toBe(false);
    expect(isPathInside("Público/a.md", "Privado")).toBe(false);
  });

  test("raíz vacía solo coincide con la ruta vacía", () => {
    expect(isPathInside("", "")).toBe(true);
    expect(isPathInside("a/b.md", "")).toBe(false);
    expect(isPathInside(posix("/a/b.md"), "")).toBe(false);
  });

  test("ruta vacía solo está dentro de la raíz vacía", () => {
    expect(isPathInside("", "Privado")).toBe(false);
  });

  test("rutas Windows: unifica separadores en ruta y raíz", () => {
    expect(isPathInside("Privado\\Lógica\\a.md", "Privado/Lógica")).toBe(true);
    expect(isPathInside("Privado/Lógica/a.md", "Privado\\Lógica")).toBe(true);
    expect(isPathInside("C:\\vault\\Privado\\a.md", "C:\\vault")).toBe(true);
    expect(isPathInside("C:\\vault-2\\a.md", "C:\\vault")).toBe(false);
  });

  test("no recorta barras: las rutas deben llegar normalizadas", () => {
    expect(isPathInside("Privado/a.md", "Privado/")).toBe(false);
    expect(isPathInside(posix("Privado/a.md"), posix("Privado/"))).toBe(true);
    expect(isPathInside(posix("\\Privado\\a.md"), posix("/Privado/"))).toBe(true);
  });

  test("distingue mayúsculas (el llamador decide la caja)", () => {
    expect(isPathInside("privado/a.md", "Privado")).toBe(false);
    expect(isPathInside("privado/a.md", "Privado".toLowerCase())).toBe(true);
  });
});
