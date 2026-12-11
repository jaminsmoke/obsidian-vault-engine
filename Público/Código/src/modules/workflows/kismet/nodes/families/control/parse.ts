import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { inputName } from "../event/inputs";
import { option, string } from "../../fields";
import type { WorkflowNode } from "../../types";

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

/** Nodos de control de flujo: `if` y `for`. */
export function parseControlNode(
  type: "if" | "for", data: Record<string, unknown>, id: string, label: string | undefined,
): WorkflowNode {
  if (type === "for") return { id, label, type, path: string(data.path) };
  return { id, label, type, ...parseIfSettings(data, id) };
}
