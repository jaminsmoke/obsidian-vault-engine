import { isRecord } from "../../blocks/helpers";
import type { WorkflowInput } from "./types";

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
    throw new Error(`El ${field} de ${name} en ${id} debe ser un número.`);
  }
  return value;
}

export function parseInputs(value: unknown, id: string): Record<string, WorkflowInput> | undefined {
  if (value === undefined) return undefined;
  if (!isRecord(value)) throw new Error(`inputs debe ser un objeto en ${id}.`);
  const entries = Object.entries(value);
  if (!entries.length) throw new Error(`Define al menos un parámetro en ${id} o quita inputs.`);
  const inputs: Record<string, WorkflowInput> = {};
  for (const [name, raw] of entries) {
    if (!namePattern.test(name)) {
      throw new Error(`El parámetro ${name} de ${id} debe usar minúsculas, números o guiones bajos.`);
    }
    if (!isRecord(raw)) throw new Error(`El parámetro ${name} de ${id} necesita un type.`);
    const type = option(raw.type, ["text", "number", "boolean"] as const);
    if (!type) throw new Error(`El parámetro ${name} de ${id} necesita type: text, number o boolean.`);
    for (const key of Object.keys(raw)) {
      if (!keys[type].includes(key)) throw new Error(`El parámetro ${name} de ${id} no admite ${key}.`);
    }
    if (type === "text") {
      const choices = raw.options;
      if (choices !== undefined && (!Array.isArray(choices) || !choices.length
        || choices.some((entry) => typeof entry !== "string" || !entry.trim()))) {
        throw new Error(`options de ${name} en ${id} debe ser una lista de textos.`);
      }
      if (raw.default !== undefined && typeof raw.default !== "string") {
        throw new Error(`El valor predeterminado de ${name} en ${id} debe ser un texto.`);
      }
      const list = choices as string[] | undefined;
      if (typeof raw.default === "string" && list && !list.includes(raw.default)) {
        throw new Error(`El valor predeterminado de ${name} en ${id} debe ser una de sus opciones.`);
      }
      inputs[name] = { type, default: raw.default, options: list };
    } else if (type === "number") {
      if (raw.default !== undefined && (typeof raw.default !== "number" || !Number.isFinite(raw.default))) {
        throw new Error(`El valor predeterminado de ${name} en ${id} debe ser un número.`);
      }
      const min = numberField(raw.min, name, id, "min");
      const max = numberField(raw.max, name, id, "max");
      if (min !== undefined && max !== undefined && min > max) {
        throw new Error(`El rango de ${name} en ${id} está invertido.`);
      }
      inputs[name] = { type, default: raw.default, min, max };
    } else {
      if (raw.default !== undefined && typeof raw.default !== "boolean") {
        throw new Error(`El valor predeterminado de ${name} en ${id} debe ser true o false.`);
      }
      inputs[name] = { type, default: raw.default };
    }
  }
  return inputs;
}
