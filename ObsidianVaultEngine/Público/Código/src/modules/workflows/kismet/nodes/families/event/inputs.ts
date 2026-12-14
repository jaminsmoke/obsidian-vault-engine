import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import type { WorkflowInput } from "../../types";

const reference = /^\{\{\s*input\.([a-z][a-z0-9_]*)\s*\}\}$/;
const namePattern = /^[a-z][a-z0-9_]*$/;
const keys: Record<WorkflowInput["type"], readonly string[]> = {
  text: ["type", "default", "options"],
  number: ["type", "default", "min", "max"],
  boolean: ["type", "default"],
};

/** Nombre del parámetro cuando el valor es una referencia completa `{{input.nombre}}`. */
export function inputName(value: unknown): string | undefined {
  return typeof value === "string" ? reference.exec(value)?.[1] : undefined;
}

function option<const T extends readonly string[]>(value: unknown, values: T): T[number] | undefined {
  return typeof value === "string" && values.includes(value) ? value : undefined;
}

function numberField(value: unknown, name: string, id: string, field: string): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(t("wfe.inNumber", { field, name, id }));
  }
  return value;
}

export function parseInputs(value: unknown, id: string): Record<string, WorkflowInput> | undefined {
  if (value === undefined) return undefined;
  if (!isRecord(value)) throw new Error(t("wfe.inputsObject", { id }));
  const entries = Object.entries(value);
  if (!entries.length) throw new Error(t("wfe.inputsEmpty", { id }));
  const inputs: Record<string, WorkflowInput> = {};
  for (const [name, raw] of entries) {
    if (!namePattern.test(name)) {
      throw new Error(t("wfe.inName", { name, id }));
    }
    if (!isRecord(raw)) throw new Error(t("wfe.inNeedsType", { name, id }));
    const type = option(raw.type, ["text", "number", "boolean"] as const);
    if (!type) throw new Error(t("wfe.inTypeInvalid", { name, id }));
    for (const key of Object.keys(raw)) {
      if (!keys[type].includes(key)) throw new Error(t("wfe.inKeyUnsupported", { name, id, key }));
    }
    if (type === "text") {
      const choices = raw.options;
      if (choices !== undefined && (!Array.isArray(choices) || !choices.length
        || choices.some((entry) => typeof entry !== "string" || !entry.trim()))) {
        throw new Error(t("wfe.inOptionsList", { name, id }));
      }
      if (raw.default !== undefined && typeof raw.default !== "string") {
        throw new Error(t("wfe.inDefaultText", { name, id }));
      }
      const list = choices as string[] | undefined;
      if (typeof raw.default === "string" && list && !list.includes(raw.default)) {
        throw new Error(t("wfe.inDefaultOption", { name, id }));
      }
      inputs[name] = { type, default: raw.default, options: list };
    } else if (type === "number") {
      if (raw.default !== undefined && (typeof raw.default !== "number" || !Number.isFinite(raw.default))) {
        throw new Error(t("wfe.inDefaultNumber", { name, id }));
      }
      const min = numberField(raw.min, name, id, "min");
      const max = numberField(raw.max, name, id, "max");
      if (min !== undefined && max !== undefined && min > max) {
        throw new Error(t("wfe.inRange", { name, id }));
      }
      inputs[name] = { type, default: raw.default, min, max };
    } else {
      if (raw.default !== undefined && typeof raw.default !== "boolean") {
        throw new Error(t("wfe.inDefaultBool", { name, id }));
      }
      inputs[name] = { type, default: raw.default };
    }
  }
  return inputs;
}
