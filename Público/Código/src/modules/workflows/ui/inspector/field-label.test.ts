import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { inspectorFieldLabel, localizeSecretButtonLabel } from "./field-label";

const RAW_KEYS = ["id", "label", "inputs", "event", "name", "match", "workflow", "value"] as const;

describe("inspectorFieldLabel (P224)", () => {
  test("en español las claves crudas se traducen y el title conserva la clave", () => {
    withLocale("es", () => {
      for (const key of RAW_KEYS) {
        const label = inspectorFieldLabel(key);
        expect(label.text).not.toBe(key);
        expect(label.title).toBe(key);
        expect(label.text).not.toMatch(/^[a-z]+$/);
      }
      expect(inspectorFieldLabel("id").text).toBe("Identificador");
      expect(inspectorFieldLabel("Tipo")).toEqual({ text: "Tipo" });
    });
  });

  test("en inglés tampoco deja la clave en minúsculas", () => {
    withLocale("en", () => {
      expect(inspectorFieldLabel("event")).toEqual({ text: "Event", title: "event" });
      expect(inspectorFieldLabel("value").text).toBe("Value");
    });
  });
});

describe("localizeSecretButtonLabel (P224)", () => {
  test("Change y Add siguen el idioma del plugin", () => {
    expect(withLocale("es", () => localizeSecretButtonLabel("Change"))).toBe("Cambiar");
    expect(withLocale("es", () => localizeSecretButtonLabel("Add"))).toBe("Añadir");
    expect(withLocale("en", () => localizeSecretButtonLabel("Change"))).toBe("Change");
    expect(localizeSecretButtonLabel("Guardar")).toBeNull();
  });
});
