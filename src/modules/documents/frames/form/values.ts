import { t } from "../../../../core/i18n";
import type { ComposioFormField } from "../shared/types";

/** Valor de un campo no-checkbox; `undefined` si está vacío y no es obligatorio. */
export function formFieldValue(raw: string, field: ComposioFormField): unknown {
  const value = raw.trim();
  if (!value) {
    if (field.required) {
      throw new Error(t("block.requiredField", { field: field.label || field.key }));
    }
    return undefined;
  }
  if (field.type === "json") {
    try {
      return JSON.parse(value);
    } catch {
      throw new Error(t("block.invalidJson", { field: field.label || field.key }));
    }
  }
  return field.type === "number" ? Number(value) : value;
}
