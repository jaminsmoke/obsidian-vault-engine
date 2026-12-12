import { isRecord } from "../../../../core/data/guards";
import { getByPath } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { inputName } from "../../kismet/nodes/families/event/inputs";
import type { IfNode, PrintNode } from "../../kismet/nodes/types";
import type { WorkflowInputs, WorkflowVars } from "./inputs";

function substitute(value: unknown, inputs: WorkflowInputs, vars: WorkflowVars): unknown {
  const name = inputName(value);
  if (name) {
    if (!(name in inputs)) throw new Error(t("wfe.paramNotInStart", { name }));
    return inputs[name];
  }
  const variable = typeof value === "string"
    ? /^\{\{\s*vars\.([a-z][a-z0-9_]*)\s*\}\}$/.exec(value)?.[1]
    : undefined;
  if (!variable) return value;
  if (!(variable in vars)) throw new Error(t("wfe.varNotAssigned", { name: variable }));
  return vars[variable];
}

export function bindings(
  template: unknown, item: unknown, inputs: WorkflowInputs = {}, vars: WorkflowVars = {}, depth = 0,
): unknown {
  if (depth > 20) throw new Error(t("wfe.argsTooDeep"));
  if (typeof template === "string") {
    if (inputName(template) || /^\{\{\s*vars\./.test(template)) return substitute(template, inputs, vars);
    const ref = /^\{\{\s*item(?:\.([^}]+?))?\s*\}\}$/.exec(template);
    if (!ref) return template;
    const bound = getByPath(item, ref[1]?.trim());
    if (bound === undefined) throw new Error(t("wfe.itemMissing", { path: ref[1] ?? t("wfe.itemData") }));
    return bound;
  }
  if (Array.isArray(template)) {
    return template.map((entry: unknown) => bindings(entry, item, inputs, vars, depth + 1));
  }
  if (isRecord(template)) {
    return Object.fromEntries(Object.entries(template)
      .map(([key, data]) => [key, bindings(data, item, inputs, vars, depth + 1)]));
  }
  return template;
}

/**
 * Sustituye `{{input.x}}` dentro de un texto, como una consulta DQL.
 *
 * `bindings` solo sustituye cuando el marcador ocupa todo el valor; aquí hace
 * falta reemplazo parcial. Los valores ya vienen validados por `resolveInputs`.
 */
export function interpolateInputs(
  text: string, inputs: WorkflowInputs = {}, vars: WorkflowVars = {},
): string {
  return text.replace(/\{\{\s*(input|vars)\.([^}\s]+)\s*\}\}/g, (_match, scope: string, name: string) => {
    if (scope === "input") {
      if (!(name in inputs)) throw new Error(t("wfe.paramNotInStart", { name }));
      return String(inputs[name]);
    }
    if (!(name in vars)) throw new Error(t("wfe.varNotAssigned", { name }));
    return String(vars[name]);
  });
}

export function comparable(a: unknown, b: unknown): number | undefined {
  if (typeof a === "number" && typeof b === "number" && Number.isFinite(a) && Number.isFinite(b)) return a - b;
  if (typeof a === "string" && typeof b === "string") return a < b ? -1 : a > b ? 1 : 0;
  return undefined;
}

export function matches(
  node: IfNode, item: unknown, now: number, inputs: WorkflowInputs = {}, vars: WorkflowVars = {},
): boolean {
  const actual = getByPath(item, node.path);
  if (node.op === "exists") return actual !== null && actual !== undefined;
  const expected = substitute(node.value, inputs, vars);
  if (node.op === "eq") return actual === expected;
  if (node.op === "neq") return actual !== expected;
  if (node.op === "older-than-days") {
    if (typeof actual !== "string" || typeof expected !== "number") return false;
    const date = Date.parse(actual);
    return Number.isFinite(date) && date <= now - expected * 86_400_000;
  }
  const comparison = comparable(actual, expected);
  if (comparison === undefined) return false;
  switch (node.op) {
    case "gt": return comparison > 0;
    case "gte": return comparison >= 0;
    case "lt": return comparison < 0;
    case "lte": return comparison <= 0;
  }
}

function sortValue(value: unknown, type: "date" | "number" | "text"): string | number | undefined {
  if (type === "date" && typeof value === "string") {
    const time = Date.parse(value);
    return Number.isFinite(time) ? time : undefined;
  }
  if (type === "number" && typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (type === "text" && typeof value === "string") return value;
  return undefined;
}

export function printData(node: PrintNode, data: unknown): unknown {
  const sort = node.sort;
  if (!Array.isArray(data) || !sort) return data;
  return sortRows(data, sort);
}

/** Orden estable por `path` (vacío = el propio elemento); los valores sin clave van al final. */
export function sortRows(rows: readonly unknown[], sort: { path: string; as: "date" | "number" | "text"; direction: "asc" | "desc" }): unknown[] {
  return rows.map((row) => ({ row, key: sortValue(sort.path ? getByPath(row, sort.path) : row, sort.as) }))
    .sort((a, b) => {
      if (a.key === undefined) return b.key === undefined ? 0 : 1;
      if (b.key === undefined) return -1;
      const byKey = comparable(a.key, b.key) ?? 0;
      return sort.direction === "desc" ? -byKey : byKey;
    })
    .map(({ row }) => row);
}
