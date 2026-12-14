import { t } from "../../../../../core/i18n";
import type { DataNode, CompareOp } from "../../../kismet/nodes/types";
import type { PureOutputs } from "../pure";
import { comparable } from "../values";

/** Lo que una operación necesita del motor: el instante de la ejecución y el reloj real. */
export type DataContext = { now: number; clock: () => number };
export type DataArgs = Record<string, unknown>;
export type Evaluate = (args: DataArgs, node: DataNode, context: DataContext) => PureOutputs;

export const DAY = 86_400_000;

/** Misma semántica que el `if`: `===` para igualdad; números o textos para ordenar. */
export function compareValues(cmp: CompareOp, a: unknown, b: unknown): boolean {
  if (cmp === "eq") return a === b;
  if (cmp === "neq") return a !== b;
  const order = comparable(a, b);
  if (order === undefined) return false;
  switch (cmp) {
    case "gt": return order > 0;
    case "gte": return order >= 0;
    case "lt": return order < 0;
    case "lte": return order <= 0;
  }
}

/** Texto legible de cualquier valor (sin lanzar con referencias circulares). */
export function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (value === undefined || value === null) return "";
  if (typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") return String(value);
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    // Referencias circulares o BigInt anidados: el texto no puede romper la ejecución.
    return "[unserializable]";
  }
}

export function toNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value.trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  throw new Error(t("wfe.data.notNumber", { value: textOf(value).slice(0, 60) }));
}

const truthy = new Set(["true", "1", "yes", "y", "sí", "si", "on"]);
const falsy = new Set(["false", "0", "no", "n", "off", ""]);

export function toBoolean(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number" && !Number.isNaN(value)) return value !== 0;
  if (typeof value === "string") {
    const key = value.trim().toLowerCase();
    if (truthy.has(key)) return true;
    if (falsy.has(key)) return false;
  }
  throw new Error(t("wfe.data.notBoolean", { value: textOf(value).slice(0, 60) }));
}

