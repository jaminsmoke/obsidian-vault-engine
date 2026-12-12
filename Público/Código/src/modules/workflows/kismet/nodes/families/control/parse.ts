import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { inputName } from "../event/inputs";
import { option, string } from "../../fields";
import type { WorkflowNode } from "../../types";
import { MAX_FLOW_BRANCHES } from "../../flow-ports";
import { parsePinType } from "../../pin-types";

export const ifOperators = ["eq", "neq", "gt", "gte", "lt", "lte", "exists", "older-than-days"] as const;
export type IfOperator = (typeof ifOperators)[number];

export const ifOperatorLabels: Record<IfOperator, string> = {
  get eq() { return t("wf.op.eq"); },
  get neq() { return t("wf.op.neq"); },
  get gt() { return t("wf.op.gt"); },
  get gte() { return t("wf.op.gte"); },
  get lt() { return t("wf.op.lt"); },
  get lte() { return t("wf.op.lte"); },
  get exists() { return t("wf.op.exists"); },
  get "older-than-days"() { return t("wf.op.olderThanDays"); },
};

export type IfSettings = { path?: string; op: IfOperator; value?: unknown };

/** Ajustes de un nodo if, compartidos por el Canvas y el panel Details. */
export function parseIfSettings(data: unknown, where: string): IfSettings {
  if (!isRecord(data)) throw new Error(t("wfe.expectedObject", { where }));
  const op = option(data.op, ifOperators);
  if (!op) throw new Error(t("wfe.ifBadOp", { where }));
  const template = inputName(data.value) !== undefined;
  if (op === "older-than-days" && !template
    && (typeof data.value !== "number" || !Number.isFinite(data.value) || data.value < 0)) {
    throw new Error(t("wfe.ifDaysThreshold", { where }));
  }
  if (op !== "exists" && data.value === undefined) throw new Error(t("wfe.missingValue", { where }));
  return { path: string(data.path), op, value: data.value };
}

/** Convierte lo escrito en el panel Details al valor que entiende el motor. */
export function ifValueFromText(op: IfOperator, text: string): unknown {
  if (op === "exists") return undefined;
  const trimmed = text.trim();
  if (!trimmed) return undefined;
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

/** Tope de `Delay` (P260): un minuto. */
export const MAX_DELAY_MS = 60_000;
export const DEFAULT_DELAY_MS = 1000;
/** Tipos de la familia Control. */
export type ControlKind = "if" | "for" | "switch" | "sequence" | "delay" | "break" | "continue" | "try";

function parseFor(data: Record<string, unknown>, id: string, label: string | undefined): WorkflowNode {
  if (data.mode !== undefined && data.mode !== "each" && data.mode !== "batch") throw new Error(t("wfe.forMode", { id }));
  const node: WorkflowNode = { id, label, type: "for", path: string(data.path) };
  if (data.mode !== "each") return node;
  const element = data.element === undefined ? undefined : parsePinType(data.element);
  if (data.element !== undefined && !element) throw new Error(t("wfe.forElement", { id }));
  return { ...node, mode: "each", ...(element && element.name !== "Any" ? { element } : {}) };
}

function parseCases(value: unknown, id: string): Array<string | number> {
  const list = Array.isArray(value) ? value as unknown[] : undefined;
  if (!list?.length || list.length > MAX_FLOW_BRANCHES) throw new Error(t("wfe.switchCases", { id, max: MAX_FLOW_BRANCHES }));
  const seen = new Set<string>();
  return list.map((entry) => {
    const ok = typeof entry === "string" ? entry.trim() !== "" : typeof entry === "number" && Number.isFinite(entry);
    const key = String(entry);
    if (!ok || seen.has(key)) throw new Error(t("wfe.switchCase", { id, value: key }));
    seen.add(key);
    return entry as string | number;
  });
}

/** Milisegundos de `Delay`: entero entre 0 y el tope. */
export function delayMs(value: unknown, where: string): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > MAX_DELAY_MS) {
    throw new Error(t("wfe.delayMs", { id: where, max: MAX_DELAY_MS }));
  }
  return value;
}

/** Nodos de control de flujo: `if`, `for`/`ForEach`, `Switch`, `Sequence`, `Delay`, `Break`/`Continue` y `Try`. */
export function parseControlNode(
  type: ControlKind, data: Record<string, unknown>, id: string, label: string | undefined,
): WorkflowNode {
  switch (type) {
    case "for": return parseFor(data, id, label);
    case "if": return { id, label, type, ...parseIfSettings(data, id) };
    case "switch": return { id, label, type, path: string(data.path), cases: parseCases(data.cases, id) };
    case "sequence": {
      const count = data.count ?? 2;
      if (typeof count !== "number" || !Number.isInteger(count) || count < 2 || count > MAX_FLOW_BRANCHES) {
        throw new Error(t("wfe.sequenceCount", { id, max: MAX_FLOW_BRANCHES }));
      }
      return { id, label, type, count };
    }
    case "delay": return { id, label, type, ms: data.ms === undefined ? undefined : delayMs(data.ms, id) };
    case "break":
    case "continue":
    case "try":
      return { id, label, type };
  }
}
