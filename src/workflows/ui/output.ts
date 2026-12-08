import { asText, isRecord, renderTemplate, summarizeItem } from "../../blocks/helpers";
import { appendDataTable } from "../../blocks/table";
import { prettyJson } from "../../lib/json";
import type { WorkflowNodeState } from "../engine/run";
import type { PrintNode } from "../nodes/types";

const automatic: PrintNode = { type: "print", id: "salida", format: "auto", columns: [] };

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
    const format = node.format === "auto"
      ? Array.isArray(data) ? "list" : typeof data === "object" && data !== null ? "json" : "text"
      : node.format;
    if (format === "text" || format === "json") {
      root.createEl("pre", {
        cls: "composio-workflow-payload",
        text: format === "json" ? prettyJson(data) : asText(data) || "Sin valor",
      });
      return;
    }
    if (!Array.isArray(data)) {
      root.createDiv({ cls: "composio-block-error", text: `El formato ${format} necesita una lista.` });
      return;
    }
    const rows: unknown[] = data;
    if (!rows.length) {
      root.createDiv({ cls: "composio-workflow-status", text: "Sin resultados" });
      return;
    }
    const pageSize = 10;
    const pages = Math.ceil(rows.length / pageSize);
    const subset = rows.slice(this.page * pageSize, (this.page + 1) * pageSize);
    if (format === "table") {
      const wrap = root.createDiv({ cls: "composio-workflow-payload" });
      const first = rows[0];
      const inferred = isRecord(first) ? Object.keys(first).slice(0, 6).map((path) => ({ path })) : [];
      const columns = node.columns.length ? node.columns : inferred.length ? inferred : [{ label: "Valor", path: "" }];
      appendDataTable(wrap, subset, columns, node.link);
    } else {
      const list = root.createEl("ul", { cls: "composio-workflow-payload" });
      for (const row of subset) {
        list.createEl("li", { text: node.item ? renderTemplate(node.item, row) : summarizeItem(row) });
      }
    }
    const footer = root.createDiv({ cls: "composio-workflow-footer" });
    footer.createSpan({ text: `${rows.length} resultados${pages > 1 ? ` · ${this.page + 1}/${pages}` : ""}` });
    if (pages <= 1) return;
    const previous = footer.createEl("button", { text: "Anterior" });
    const next = footer.createEl("button", { text: "Siguiente" });
    previous.disabled = this.page === 0;
    next.disabled = this.page === pages - 1;
    previous.onclick = () => { this.page--; repaint(); };
    next.onclick = () => { this.page++; repaint(); };
  }
}
