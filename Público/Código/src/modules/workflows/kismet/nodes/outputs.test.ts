import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { parseReturn, workflowId } from "./outputs";

describe("workflowId", () => {
  test("sin valor devuelve undefined", () => {
    expect(workflowId(undefined)).toBeUndefined();
  });

  test("acepta identificadores con puntos y guiones", () => {
    expect(workflowId("github.repos")).toBe("github.repos");
    expect(workflowId("github.repos-sin-actividad")).toBe("github.repos-sin-actividad");
    expect(workflowId("  github.repos  ")).toBe("github.repos");
  });

  test("rechaza identificadores inválidos", () => {
    withLocale("es", () => {
      for (const value of ["GitHub.repos", "github.", "1github", "github repos", "", 7]) {
        expect(() => workflowId(value)).toThrow(
          "El identificador del workflow debe usar letras minúsculas, números, puntos o guiones.",
        );
      }
    });
  });
});

describe("parseReturn", () => {
  test("crea un nodo de salida mínimo", () => {
    expect(parseReturn({ name: "salida" }, "fin", "Salida")).toEqual({
      type: "return",
      id: "fin",
      label: "Salida",
      name: "salida",
      base: undefined,
    });
  });

  test("sin nombre falla", () => {
    withLocale("es", () => {
      expect(() => parseReturn({}, "fin")).toThrow(
        "La salida fin necesita un nombre válido.",
      );
    });
  });

  test("recorta el nombre y acepta guiones", () => {
    expect(parseReturn({ name: "  repos-filtrados  " }, "fin").name).toBe(
      "repos-filtrados",
    );
  });

  test("valida el nombre de la salida", () => {
    withLocale("es", () => {
      expect(() => parseReturn({ name: "Repos" }, "fin")).toThrow(
        "La salida fin necesita un nombre válido.",
      );
      expect(() => parseReturn({ name: "a".repeat(65) }, "fin")).toThrow(
        "La salida fin necesita un nombre válido.",
      );
    });
  });

  test("exige columnas si se declara base", () => {
    withLocale("es", () => {
      expect(() => parseReturn({ name: "x", base: {} }, "fin")).toThrow(
        "Define las columnas de base en fin.",
      );
      expect(() => parseReturn({ name: "x", base: "x" }, "fin")).toThrow(
        "Define las columnas de base en fin.",
      );
    });
  });

  test("valida los nombres y rutas de columna", () => {
    withLocale("es", () => {
      expect(() =>
        parseReturn({ name: "x", base: { Composio: "name" } }, "fin"),
      ).toThrow("Columna de Base no válida en fin.");
      expect(() =>
        parseReturn({ name: "x", base: { composio_id: "id" } }, "fin"),
      ).toThrow("Columna de Base no válida en fin.");
      expect(() =>
        parseReturn({ name: "x", base: { titulo: 7 } }, "fin"),
      ).toThrow("Columna de Base no válida en fin.");
    });
  });

  test("normaliza una base válida", () => {
    expect(
      parseReturn({ name: "x", base: { titulo: " name ", estrellas: "stars" } }, "fin").base,
    ).toEqual({ titulo: "name", estrellas: "stars" });
  });
});
