import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import type { ReturnNode } from "./types";

export function workflowId(value: unknown): string | undefined {
  if (value === undefined) return;
  if (typeof value !== "string" || !/^[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)*$/.test(value.trim())) {
    throw new Error(t("wfe.workflowIdInvalid"));
  }
  return value.trim();
}

export function parseReturn(data: Record<string, unknown>, id: string, label?: string): ReturnNode {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (!/^[a-z][a-z0-9_-]*$/.test(name) || name.length > 64) {
    throw new Error(t("wfe.returnName", { id }));
  }
  let base: Record<string, string> | undefined;
  if (data.base !== undefined) {
    if (!isRecord(data.base) || !Object.keys(data.base).length) throw new Error(t("wfe.baseColumns", { id }));
    const fields = Object.entries(data.base).map(([field, path]) => {
      if (!/^[a-z][a-z0-9_]*$/.test(field) || field.startsWith("composio_") || typeof path !== "string") {
        throw new Error(t("wfe.baseColumnInvalid", { id }));
      }
      return [field, path.trim()] as const;
    });
    base = Object.fromEntries(fields);
  }
  return { type: "return", id, label, name, base };
}
