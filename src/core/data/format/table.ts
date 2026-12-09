import type { ComposioColumn } from "./column";
import { formatScalar } from "./format";
import { getByPath, renderTemplate, safeHref } from "../paths/path";

export function appendDataTable(
  root: HTMLElement,
  rows: unknown[],
  columns: ComposioColumn[],
  linkTemplate?: string,
): void {
  const table = root.createEl("table", { cls: "composio-table" });
  const head = table.createEl("thead").createEl("tr");
  for (const column of columns) {
    head.createEl("th", { text: column.label || column.path, attr: { scope: "col" } });
  }
  const body = table.createEl("tbody");
  for (const item of rows) {
    const row = body.createEl("tr");
    for (const column of columns) {
      const cell = row.createEl("td");
      const text = formatScalar(getByPath(item, column.path), { format: column.format });
      const href = column.link && linkTemplate ? safeHref(renderTemplate(linkTemplate, item)) : null;
      if (href) {
        const link = cell.createEl("a", { text, href });
        link.rel = "noopener";
      } else {
        cell.setText(text);
      }
    }
  }
}
