import type { VeColumn } from "../../../../../../core/data";
import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { option, string } from "../../fields";
import { parseReturn } from "../../outputs";
import type { WorkflowNode } from "../../types";

const formats = ["auto", "text", "json", "list", "table"] as const;

/** Nodos de salida: `print` (tabla/lista/JSON en el panel), `return` y `notice`. */
export function parseOutputNode(
  type: "print" | "return" | "notice", data: Record<string, unknown>, id: string, label: string | undefined,
): WorkflowNode {
  if (type === "return") return parseReturn(data, id, label);
  // `Notice` (P267): el mensaje puede venir escrito o por cable en su pin.
  if (type === "notice") return { id, label, type, message: string(data.message) };
  const format = option(data.format ?? "auto", formats);
  if (!format) throw new Error(t("wfe.printFormat", { id }));
  const columns: VeColumn[] = [];
  if (data.columns !== undefined && !Array.isArray(data.columns)) {
    throw new Error(t("wfe.columnsList", { id }));
  }
  for (const column of Array.isArray(data.columns) ? data.columns as unknown[] : []) {
    if (!isRecord(column) || typeof column.path !== "string") {
      throw new Error(t("wfe.columnPath", { id }));
    }
    columns.push({ path: column.path, label: string(column.label), format: string(column.format), link: column.link === true });
  }
  const sort = isRecord(data.sort) ? data.sort : undefined;
  const path = string(sort?.path);
  if (data.sort !== undefined && !path) throw new Error(t("wfe.sortPath", { id }));
  const direction = option(sort?.direction ?? "asc", ["asc", "desc"]);
  const as = option(sort?.as ?? "text", ["text", "number", "date"]);
  if (!direction || !as) throw new Error(t("wfe.sortInvalid", { id }));
  return {
    id, label, type, format, columns, item: string(data.item), link: string(data.link),
    sort: path ? { path, direction, as } : undefined,
  };
}
