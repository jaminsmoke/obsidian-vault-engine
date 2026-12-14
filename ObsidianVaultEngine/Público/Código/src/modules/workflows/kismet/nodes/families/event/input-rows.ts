import { t } from "../../../../../../core/i18n";
import { parseInputs } from "./inputs";
import type { WorkflowInput } from "../../types";

/** Fila editable de un parámetro (`inputs`) o variable (`vars`) del evento. */
export type InputRow = {
  name: string;
  type: WorkflowInput["type"];
  /** Valor predeterminado como texto (`""` = sin valor). */
  fallback: string;
  /** Texto: `a, b, c` (opciones). Número: `min..max` (`1..`, `..10`). */
  extra: string;
};

export function inputRowsFromSpecs(specs: Record<string, WorkflowInput> | undefined): InputRow[] {
  return Object.entries(specs ?? {}).map(([name, spec]) => ({
    name,
    type: spec.type,
    fallback: spec.default !== undefined ? String(spec.default) : "",
    extra: extraText(spec),
  }));
}

function extraText(spec: WorkflowInput): string {
  if (spec.type === "text") return spec.options?.join(", ") ?? "";
  if (spec.type === "number" && (spec.min !== undefined || spec.max !== undefined)) {
    return `${spec.min ?? ""}..${spec.max ?? ""}`;
  }
  return "";
}

function finiteNumber(text: string, name: string): number {
  const value = Number(text);
  if (!text.trim() || !Number.isFinite(value)) throw new Error(t("wfe.varDefault", { name }));
  return value;
}

function parseRange(text: string, name: string): { min?: number; max?: number } {
  if (!text.trim()) return {};
  const match = /^\s*(-?\d+(?:\.\d+)?)?\s*\.\.\s*(-?\d+(?:\.\d+)?)?\s*$/.exec(text);
  if (!match || (match[1] === undefined && match[2] === undefined)) throw new Error(t("wfe.inputExtra", { name }));
  return {
    min: match[1] !== undefined ? Number(match[1]) : undefined,
    max: match[2] !== undefined ? Number(match[2]) : undefined,
  };
}

/**
 * Filas → `inputs`/`vars` validados con `parseInputs`. Ignora filas sin
 * nombre; undefined si no queda ninguna (se borra la clave del YAML).
 */
export function specsFromInputRows(rows: readonly InputRow[], nodeId: string): Record<string, WorkflowInput> | undefined {
  const specs: Record<string, WorkflowInput> = {};
  for (const row of rows) {
    const name = row.name.trim();
    if (!name) continue;
    if (specs[name]) throw new Error(t("wfe.varDuplicated", { name }));
    const text = row.fallback.trim();
    if (row.type === "number") {
      const { min, max } = parseRange(row.extra, name);
      specs[name] = clean({ type: "number", default: text ? finiteNumber(text, name) : undefined, min, max });
    } else if (row.type === "boolean") {
      if (text && text !== "true" && text !== "false") throw new Error(t("wfe.varDefault", { name }));
      specs[name] = clean({ type: "boolean", default: text ? text === "true" : undefined });
    } else {
      const options = row.extra.split(",").map((option) => option.trim()).filter(Boolean);
      specs[name] = clean({ type: "text", default: text || undefined, options: options.length ? options : undefined });
    }
  }
  const declared = Object.keys(specs).length ? specs : undefined;
  parseInputs(declared, nodeId);
  return declared;
}

/** Quita claves undefined para que el YAML quede limpio. */
function clean<T extends WorkflowInput>(spec: T): T {
  return Object.fromEntries(Object.entries(spec).filter(([, value]) => value !== undefined)) as T;
}
