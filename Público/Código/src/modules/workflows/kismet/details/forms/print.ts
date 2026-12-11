import { parseYaml, stringifyYaml } from "obsidian";
import { isRecord } from "../../../../../core/data/guards";
import { t } from "../../../../../core/i18n";
import { parseWorkflowNode } from "../../nodes/parse";
import type { PrintNode } from "../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

const formats = ["auto", "text", "json", "list", "table"] as const;

export function renderPrintForm(parent: HTMLElement, node: PrintNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "ve-details-form" });
  const format = formRow(form, "format").row.createEl("select");
  for (const value of formats) {
    format.createEl("option", { value, text: t(`wf.summary.format.${value}`) }).selected = value === node.format;
  }
  const item = formRow(form, "item").row.createEl("input", {
    type: "text", placeholder: t("wf.details.itemPlaceholder"),
  });
  item.value = node.item ?? "";
  const link = formRow(form, "link").row.createEl("input", {
    type: "text", placeholder: t("wf.details.linkPlaceholder"),
  });
  link.value = node.link ?? "";
  const columns = formRow(form, "columns").row.createEl("textarea");
  columns.value = stringifyYaml(node.columns);
  columns.rows = 5;
  columns.spellcheck = false;
  const sort = formRow(form, "sort").row.createEl("textarea");
  sort.value = node.sort ? stringifyYaml(node.sort) : "";
  sort.placeholder = t("wf.details.sortPlaceholder");
  sort.rows = 3;
  sort.spellcheck = false;

  const editor = formActions(form);
  editor.addSave(t("wf.details.save"), async () => {
    const rawColumns = columns.value.trim();
    const parsedColumns: unknown = rawColumns ? parseYaml(rawColumns) : [];
    if (!Array.isArray(parsedColumns)) throw new Error(t("wfe.columnsList", { id: node.id }));
    const rawSort = sort.value.trim();
    const parsedSort: unknown = rawSort ? parseYaml(rawSort) : undefined;
    if (parsedSort !== undefined && !isRecord(parsedSort)) throw new Error(t("wfe.sortPath", { id: node.id }));
    const patch = {
      type: "print",
      format: format.value,
      item: item.value.trim() || undefined,
      link: link.value.trim() || undefined,
      columns: parsedColumns.length ? parsedColumns : undefined,
      sort: parsedSort,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
