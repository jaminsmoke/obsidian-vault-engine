import type { ComposioExecutionResult, ComposioTool } from "../../api/composio";
import { resolveCollection } from "../helpers";
import { appendDataTable } from "../table";
import { executionErrorMessage, isExecutionFailed } from "../types";
import type { BaseComposioBlock } from "../base";

export function renderTableData(
  this: BaseComposioBlock,
  tool: ComposioTool,
  result: ComposioExecutionResult,
  at: number,
  rawOverride?: unknown,
  pagesLoaded = 1,
): void {
  if (!this.valueEl) return;
  this.valueEl.empty();
  this.valueEl.removeClass("composio-block-error");

  if (isExecutionFailed(result)) {
    this.renderError(executionErrorMessage(result));
    return;
  }

  const data = result.data ?? result;
  const raw = rawOverride ?? resolveCollection(data, this.config.path)?.items;
  if (!Array.isArray(raw)) {
    this.renderError("La tool no devolvió una lista. Indica `path` o revisa la respuesta.");
    return;
  }

  const columns = Array.isArray(this.config.columns) ? this.config.columns : [];
  if (columns.length === 0) {
    this.renderError("El bloque `table` necesita `columns`.");
    return;
  }

  const limit = Math.min(Math.max(this.config.limit ?? 50, 1), 200);
  const available = raw.slice(0, limit);
  const defaultPageSize = Number(this.config.pages ?? 1) > 1 ? 10 : 0;
  const pageSize = Math.min(
    Math.max(Math.trunc(Number(this.config.pageSize ?? defaultPageSize)) || 0, 0),
    200,
  );
  const pageCount = pageSize > 0 ? Math.max(1, Math.ceil(available.length / pageSize)) : 1;
  const currentPage =
    pageSize > 0 ? Math.min(Math.max(this.tablePage, 1), pageCount) : 1;
  this.tablePage = currentPage;
  const rows =
    pageSize > 0
      ? available.slice((currentPage - 1) * pageSize, currentPage * pageSize)
      : available;

  if (rows.length === 0) {
    this.valueEl.setText(this.config.empty ?? "Sin resultados.");
  } else {
    appendDataTable(this.valueEl, rows, columns, this.config.link);
  }

  if (pageSize > 0 && pageCount > 1) {
    const pager = this.valueEl.createDiv({ cls: "composio-table-pager" });
    const go = (page: number) => {
      this.tablePage = page;
      this.renderTableData(tool, result, at, rawOverride, pagesLoaded);
    };
    const prev = pager.createEl("button", {
      text: "← Anterior",
      cls: "composio-pager-button",
    });
    prev.type = "button";
    prev.disabled = currentPage <= 1;
    prev.addEventListener("click", () => go(currentPage - 1));
    pager.createSpan({
      text: `Página ${currentPage} de ${pageCount}`,
      cls: "composio-pager-status",
    });
    const next = pager.createEl("button", {
      text: "Siguiente →",
      cls: "composio-pager-button",
    });
    next.type = "button";
    next.disabled = currentPage >= pageCount;
    next.addEventListener("click", () => go(currentPage + 1));
  }

  if (this.statusEl) {
    const pageInfo = pageCount > 1 ? ` · página ${currentPage} de ${pageCount}` : "";
    const loadedInfo = pagesLoaded > 1 ? ` · ${pagesLoaded} cargadas` : "";
    this.statusEl.setText(
      `${raw.length} elementos${pageInfo}${loadedInfo} · ${new Date(at).toLocaleTimeString("es-ES")}`,
    );
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
  this.valueEl.title = `${tool.slug} · ${raw.length} elementos`;
}
