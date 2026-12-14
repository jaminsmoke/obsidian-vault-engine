import {
  appendDataTable,
  asText,
  renderTemplate,
  summarizeItem,
} from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { isRecord } from "../../../../core/data/guards";
import { prettyJson } from "../../../../core/data/json";
import { errorMessage } from "../../../../core/runtime/errors";
import { safeOutput } from "../../shared/safe-output";
import type { WorkflowNodeState } from "../../run-types";
import type { PrintNode } from "../../kismet/nodes/types";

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

  render(root: HTMLElement, state: WorkflowNodeState | undefined): void {
    if (state?.status !== "done" || !state.result) return;
    // Solo `print` pinta datos; `Notice` (P267) deja el texto en la traza.
    if (state.result.node.type !== "print") return;
    this.renderResult(root, { node: state.result.node, data: state.result.data });
  }

  renderValue(root: HTMLElement, data: unknown): void {
    this.renderResult(root, { node: automatic, data });
  }

  private renderResult(root: HTMLElement, result: { node: PrintNode; data: unknown }): void {
    if (!this.shown || this.shown.data !== result.data || this.shown.node !== result.node) {
      this.shown = result;
      this.page = 0;
    }
    // P259: un fallo al pintar un valor raro deja un aviso, no rompe la vista.
    try {
      this.paintResult(root, result.node, safeOutput(result.data));
    } catch (error) {
      root.createDiv({ cls: "ve-block-error", attr: { role: "alert" }, text: t("wf.out.renderFailed", { message: errorMessage(error) }) });
    }
  }

  private paintResult(root: HTMLElement, node: PrintNode, data: unknown): void {
    const format = node.format === "auto" ? automaticFormat(data) : node.format;
    if (format === "text" || format === "json") {
      root.createEl("pre", {
        cls: "ve-workflow-payload",
        text: format === "json" ? prettyJson(data) : asText(data) || t("wf.out.noValue"),
      });
      return;
    }
    if (!Array.isArray(data)) {
      root.createDiv({ cls: "ve-block-error", text: t("wf.out.needList", { format }) });
      return;
    }
    const rows: unknown[] = data;
    if (!rows.length) {
      const copy = emptyPrintCopy(node);
      const empty = root.createDiv({
        cls: "ve-empty",
        attr: { role: "status" },
      });
      empty.createEl("p", { text: copy.title });
      empty.createEl("p", { cls: "ve-hint", text: copy.hint });
      return;
    }
    const pageSize = 10;
    const pages = Math.ceil(rows.length / pageSize);
    const toolbar = root.createDiv({ cls: "ve-workflow-footer" });
    const count = toolbar.createSpan({ attr: { role: "status" } });
    const previous = pages > 1 ? toolbar.createEl("button", { text: t("wf.out.prev") }) : undefined;
    const next = pages > 1 ? toolbar.createEl("button", { text: t("wf.out.next") }) : undefined;
    const container = format === "table"
      ? root.createDiv({
        cls: "ve-workflow-table-scroll",
        attr: { tabindex: "0", role: "region", "aria-label": t("wf.out.tableRegion") },
      })
      : root.createEl("ul", { cls: "ve-workflow-payload" });

    const paint = () => {
      count.setText(pages > 1
        ? t("wf.out.resultsPaged", { count: rows.length, page: this.page + 1, pages })
        : t("wf.out.results", { count: rows.length }));
      container.empty();
      const subset = rows.slice(this.page * pageSize, (this.page + 1) * pageSize);
      if (format === "table") {
        const first = rows[0];
        const inferred = isRecord(first) ? Object.keys(first).slice(0, 6).map((path) => ({ path })) : [];
        const columns = node.columns.length ? node.columns : inferred.length ? inferred : [{ label: t("wf.out.valueCol"), path: "" }];
        appendDataTable(container, subset, columns, node.link, t("wf.out.showFullValue"));
        container.scrollTop = 0;
      } else {
        for (const row of subset) {
          container.createEl("li", { text: node.item ? renderTemplate(node.item, row) : summarizeItem(row) });
        }
      }
      if (previous) previous.disabled = this.page === 0;
      if (next) next.disabled = this.page === pages - 1;
    };
    if (previous && next) {
      const move = (offset: number, current: HTMLButtonElement, fallback: HTMLButtonElement) => {
        const focused = current.ownerDocument.activeElement === current;
        this.page += offset;
        paint();
        if (focused && current.disabled) fallback.focus({ preventScroll: true });
      };
      previous.onclick = () => move(-1, previous, next);
      next.onclick = () => move(1, next, previous);
    }
    paint();
  }
}
