import { describe, expect, test } from "bun:test";
import { t } from "../../../../core/i18n";
import type { ComposioFormField } from "../shared/types";
import { formFieldValue } from "./values";

const field = (extra: Partial<ComposioFormField> = {}): ComposioFormField => ({
  key: "campo",
  ...extra,
});

describe("formFieldValue", () => {
  test("recorta el texto", () => {
    expect(formFieldValue("  hola  ", field())).toBe("hola");
  });

  test("un campo vacío no obligatorio se omite", () => {
    expect(formFieldValue("   ", field())).toBeUndefined();
  });

  test("un campo obligatorio vacío falla con su etiqueta", () => {
    expect(() =>
      formFieldValue("", field({ required: true, label: "Nombre" })),
    ).toThrow(t("block.requiredField", { field: "Nombre" }));
  });

  test("sin etiqueta usa la clave en el error", () => {
    expect(() => formFieldValue("", field({ required: true }))).toThrow(
      t("block.requiredField", { field: "campo" }),
    );
  });

  test("convierte números", () => {
    expect(formFieldValue("42", field({ type: "number" }))).toBe(42);
    expect(formFieldValue("-3.5", field({ type: "number" }))).toBe(-3.5);
  });

  test("parsea JSON válido", () => {
    expect(formFieldValue('{"a":1}', field({ type: "json" }))).toEqual({ a: 1 });
    expect(formFieldValue("[1,2]", field({ type: "json" }))).toEqual([1, 2]);
  });

  test("un JSON inválido falla con su etiqueta", () => {
    expect(() =>
      formFieldValue("{roto", field({ type: "json", label: "Datos" })),
    ).toThrow(t("block.invalidJson", { field: "Datos" }));
  });
});
