import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { inputName, parseInputs } from "./inputs";

describe("inputName", () => {
  test("reconoce una referencia completa a un parámetro", () => {
    expect(inputName("{{input.dias}}")).toBe("dias");
    expect(inputName("{{ input.dias }}")).toBe("dias");
    expect(inputName("{{input.limite_max}}")).toBe("limite_max");
  });

  test("ignora textos, mayúsculas y referencias mezcladas", () => {
    expect(inputName("texto")).toBeUndefined();
    expect(inputName("{{input.Dias}}")).toBeUndefined();
    expect(inputName("hola {{input.dias}}")).toBeUndefined();
    expect(inputName(7)).toBeUndefined();
  });
});

describe("parseInputs", () => {
  test("sin valor devuelve undefined", () => {
    expect(parseInputs(undefined, "inicio")).toBeUndefined();
  });

  test("exige un objeto", () => {
    withLocale("es", () => {
      expect(() => parseInputs("x", "inicio")).toThrow(
        "inputs debe ser un objeto en inicio.",
      );
    });
  });

  test("exige al menos un parámetro", () => {
    withLocale("es", () => {
      expect(() => parseInputs({}, "inicio")).toThrow(
        "Define al menos un parámetro en inicio",
      );
    });
  });

  test("valida el nombre del parámetro", () => {
    withLocale("es", () => {
      expect(() => parseInputs({ Dias: { type: "number" } }, "inicio")).toThrow(
        "debe usar minúsculas, números o guiones bajos",
      );
    });
  });

  test("exige un objeto por parámetro y un tipo válido", () => {
    withLocale("es", () => {
      expect(() => parseInputs({ dias: 3 }, "inicio")).toThrow(
        "necesita un type.",
      );
      expect(() => parseInputs({ dias: { type: "date" } }, "inicio")).toThrow(
        "necesita type: text, number o boolean.",
      );
    });
  });

  test("rechaza claves que no van con el tipo", () => {
    withLocale("es", () => {
      expect(() =>
        parseInputs({ dias: { type: "number", options: ["a"] } }, "inicio"),
      ).toThrow("no admite options.");
    });
  });

  test("valida las opciones y el valor por defecto de un texto", () => {
    withLocale("es", () => {
      expect(() =>
        parseInputs({ modo: { type: "text", options: [] } }, "inicio"),
      ).toThrow("debe ser una lista de textos.");
      expect(() =>
        parseInputs({ modo: { type: "text", options: ["a", 2] } }, "inicio"),
      ).toThrow("debe ser una lista de textos.");
      expect(() =>
        parseInputs({ modo: { type: "text", default: 1 } }, "inicio"),
      ).toThrow("debe ser un texto.");
      expect(() =>
        parseInputs({ modo: { type: "text", options: ["a"], default: "b" } }, "inicio"),
      ).toThrow("debe ser una de sus opciones.");
    });
  });

  test("acepta un texto con opciones y valor por defecto válido", () => {
    expect(
      parseInputs({ modo: { type: "text", options: ["a", "b"], default: "b" } }, "inicio"),
    ).toEqual({ modo: { type: "text", options: ["a", "b"], default: "b" } });
  });

  test("valida el rango de un número", () => {
    withLocale("es", () => {
      expect(() =>
        parseInputs({ dias: { type: "number", default: "3" } }, "inicio"),
      ).toThrow("debe ser un número.");
      expect(() =>
        parseInputs({ dias: { type: "number", min: "1" } }, "inicio"),
      ).toThrow("El min de dias en inicio debe ser un número.");
      expect(() =>
        parseInputs({ dias: { type: "number", min: 5, max: 1 } }, "inicio"),
      ).toThrow("El rango de dias en inicio está invertido.");
    });
  });

  test("acepta un número con rango", () => {
    expect(
      parseInputs({ dias: { type: "number", default: 7, min: 1, max: 30 } }, "inicio"),
    ).toEqual({ dias: { type: "number", default: 7, min: 1, max: 30 } });
  });

  test("valida el valor por defecto de un booleano", () => {
    withLocale("es", () => {
      expect(() =>
        parseInputs({ activo: { type: "boolean", default: "sí" } }, "inicio"),
      ).toThrow("debe ser true o false.");
    });
    expect(parseInputs({ activo: { type: "boolean", default: true } }, "inicio")).toEqual({
      activo: { type: "boolean", default: true },
    });
  });

  test("varios parámetros válidos", () => {
    expect(
      parseInputs(
        {
          dias: { type: "number", default: 30 },
          modo: { type: "text" },
          activo: { type: "boolean" },
        },
        "inicio",
      ),
    ).toEqual({
      dias: { type: "number", default: 30, min: undefined, max: undefined },
      modo: { type: "text", default: undefined, options: undefined },
      activo: { type: "boolean", default: undefined },
    });
  });
});
