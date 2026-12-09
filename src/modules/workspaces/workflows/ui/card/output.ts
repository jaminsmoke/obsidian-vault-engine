import {
  appendDataTable,
  asText,
  renderTemplate,
  summarizeItem,
} from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { isRecord } from "../../../../../core/data/guards";
import { prettyJson } from "../../../../../core/data/json";
import type { WorkflowNodeState } from "../../engine/run";
import type { PrintNode } from "../../nodes/types";

const automatic: PrintNode = { type: "print", id: "salida", format: "auto", columns: [] };

/** Formato `auto`: registros → tabla; escalares → lista; objeto suelto → JSON. */
export function automaticFormat(data: unknown): "text" | "json" | "list" | "table" {
  if (!Array.isArray(data)) {
    return typeof data === "object" && data !== null ? "json" : "text";
  }
  return data.length > 0 && data.every((row) => isRecord(row)) ? "table" : "list";
}

/** Texto del empty state cuando el print termina bien con lista vacía (no es un error). */
export function emptyPrintCopy(node: PrintNode): { title: string; hint: string } {
  const title = node.label
    ? t("wf.out.noneLabel", { label: node.label })
    : t("wf.out.none");
  return {
    title,
    hint: t("wf.out.hint"),
  };
}

export class WorkflowOutput {
  private page = 0;
  private shown?: { node: PrintNode; data: unknown };

  render(root: HTMLElement, state: WorkflowNodeState | undefined, repaint: () => void): void {
    if (state?.status !== "done" || !state.result) return;
    this.renderResult(root, state.result, repaint);
  }

  renderValue(root: HTMLElement, data: unknown, repaint: () => void): void {
    this.renderResult(root, { node: automatic, data }, repaint);
  }

  private renderResult(root: HTMLElement, result: { node: PrintNode; data: unknown }, repaint: () => void): void {
    if (!this.shown || this.shown.data !== result.data || this.shown.node !== result.node) {
      this.shown = result;
      this.page = 0;
    }
    const { data, node } = result;
    const format = node.format === "auto" ? automaticFormat(data) : node.format;
    if (format === "text" || format === "json") {
      root.createEl("pre", {
        cls: "composio-workflow-payload",
        text: format === "json" ? prettyJson(data) : asText(data) || t("wf.out.noValue"),
      });
      return;
    }
    if (!Array.isArray(data)) {
      root.createDiv({ cls: "composio-block-error", text: t("wf.out.needList", { format }) });
      return;
    }
    const rows: unknown[] = data;
    if (!rows.length) {
      const copy = emptyPrintCopy(node);
      const empty = root.createDiv({
        cls: "composio-empty",
        attr: { role: "status" },
      });
      empty.createEl("p", { text: copy.title });
      empty.createEl("p", { cls: "composio-hint", text: copy.hint });
      return;
    }
    const pageSize = 10;
    const pages = Math.ceil(rows.length / pageSize);
    const subset = rows.slice(this.page * pageSize, (this.page + 1) * pageSize);
    if (format === "table") {
      const wrap = root.createDiv({ cls: "composio-workflow-payload" });
      const first = rows[0];
      const inferred = isRecord(first) ? Object.keys(first).slice(0, 6).map((path) => ({ path })) : [];
      const columns = node.columns.length ? node.columns : inferred.length ? inferred : [{ label: t("wf.out.valueCol"), path: "" }];
      appendDataTable(wrap, subset, columns, node.link);
    } else {
      const list = root.createEl("ul", { cls: "composio-workflow-payload" });
      for (const row of subset) {
        list.createEl("li", { text: node.item ? renderTemplate(node.item, row) : summarizeItem(row) });
      }
    }
    const footer = root.createDiv({ cls: "composio-workflow-footer" });
    footer.createSpan({
      text: pages > 1
        ? t("wf.out.resultsPaged", { count: rows.length, page: this.page + 1, pages })
        : t("wf.out.results", { count: rows.length }),
    });
    if (pages <= 1) return;
    const previous = footer.createEl("button", { text: t("wf.out.prev") });
    const next = footer.createEl("button", { text: t("wf.out.next") });
    previous.disabled = this.page === 0;
    next.disabled = this.page === pages - 1;
    previous.onclick = () => { this.page--; repaint(); };
    next.onclick = () => { this.page++; repaint(); };
  }
}
