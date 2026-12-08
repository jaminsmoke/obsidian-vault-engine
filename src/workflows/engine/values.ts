import { getByPath, isRecord } from "../../blocks/helpers";
import type { IfNode, PrintNode } from "../nodes/types";

export function bindings(template: unknown, item: unknown, depth = 0): unknown {
  if (depth > 20) throw new Error("Los argumentos del nodo tienen demasiados niveles.");
  if (typeof template === "string") {
    const ref = /^\{\{\s*item(?:\.([^}]+?))?\s*\}\}$/.exec(template);
    if (!ref) return template;
    const bound = getByPath(item, ref[1]?.trim());
    if (bound === undefined) throw new Error(`El elemento no contiene ${ref[1] ?? "datos"}.`);
    return bound;
  }
  if (Array.isArray(template)) return template.map((entry: unknown) => bindings(entry, item, depth + 1));
  if (isRecord(template)) {
    return Object.fromEntries(Object.entries(template).map(([key, data]) => [key, bindings(data, item, depth + 1)]));
  }
  return template;
}

function comparable(a: unknown, b: unknown): number | undefined {
  if (typeof a === "number" && typeof b === "number" && Number.isFinite(a) && Number.isFinite(b)) return a - b;
  if (typeof a === "string" && typeof b === "string") return a < b ? -1 : a > b ? 1 : 0;
  return undefined;
}

export function matches(node: IfNode, item: unknown, now: number): boolean {
  const actual = getByPath(item, node.path);
  if (node.op === "exists") return actual !== null && actual !== undefined;
  if (node.op === "eq") return actual === node.value;
  if (node.op === "neq") return actual !== node.value;
  if (node.op === "older-than-days") {
    if (typeof actual !== "string" || typeof node.value !== "number") return false;
    const date = Date.parse(actual);
    return Number.isFinite(date) && date <= now - node.value * 86_400_000;
  }
  const comparison = comparable(actual, node.value);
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
  const rows: unknown[] = data;
  return rows.map((row) => ({ row, key: sortValue(getByPath(row, sort.path), sort.as) }))
    .sort((a, b) => {
      if (a.key === undefined) return b.key === undefined ? 0 : 1;
      if (b.key === undefined) return -1;
      const byKey = comparable(a.key, b.key) ?? 0;
      return sort.direction === "desc" ? -byKey : byKey;
    })
    .map(({ row }) => row);
}
