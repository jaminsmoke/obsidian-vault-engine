import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { clamp } from "../../../../core/runtime/time/limits";
import { resolveCollection } from "../shared/helpers";
import { appendDataTable } from "../shared/table";
import { executionErrorMessage, isExecutionFailed } from "../shared/types";
import type { BaseComposioFrame } from "../base/base";
import { collectionWindow } from "./window";

export type TableConfig = { pages?: number; pageSize?: number };

/** Calcula la página visible y las filas de una tabla. */
export function tableWindow<T>(
  items: T[],
  config: TableConfig,
  tablePage: number,
): { pageSize: number; pageCount: number; currentPage: number; rows: T[] } {
  const defaultPageSize = Number(config.pages ?? 1) > 1 ? 10 : 0;
  const pageSize = Math.min(
    Math.max(Math.trunc(Number(config.pageSize ?? defaultPageSize)) || 0, 0),
    200,
  );
  const pageCount = pageSize > 0 ? Math.max(1, Math.ceil(items.length / pageSize)) : 1;
  const currentPage = pageSize > 0 ? clamp(tablePage, 1, pageCount) : 1;
  const from = (currentPage - 1) * pageSize;
  const rows = pageSize > 0 ? items.slice(from, from + pageSize) : items;
  return { pageSize, pageCount, currentPage, rows };
}

export function renderTableData(
  this: BaseComposioFrame,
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
    this.renderError(t("block.listNeedPath"));
    return;
  }

  const columns = Array.isArray(this.config.columns) ? this.config.columns : [];
  if (columns.length === 0) {
    this.renderError(t("block.tableNeedColumns"));
    return;
  }

  const available = collectionWindow(raw, this.config.limit);
  const { pageSize, pageCount, currentPage, rows } = tableWindow(
    available,
    this.config,
    this.tablePage,
  );
  this.tablePage = currentPage;

  if (rows.length === 0) {
    this.valueEl.setText(this.config.empty ?? t("block.empty"));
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
      text: t("block.pagerPrev"),
      cls: "composio-pager-button",
    });
    prev.type = "button";
    prev.disabled = currentPage <= 1;
    prev.addEventListener("click", () => go(currentPage - 1));
    pager.createSpan({
      text: t("block.pagerStatus", { page: currentPage, pages: pageCount }),
      cls: "composio-pager-status",
    });
    const next = pager.createEl("button", {
      text: t("block.pagerNext"),
      cls: "composio-pager-button",
    });
    next.type = "button";
    next.disabled = currentPage >= pageCount;
    next.addEventListener("click", () => go(currentPage + 1));
  }

  if (this.statusEl) {
    const time = new Date(at).toLocaleTimeString("es-ES");
    const count = raw.length;
    const paged = pageCount > 1;
    const loaded = pagesLoaded > 1;
    this.statusEl.setText(
      paged && loaded
        ? t("block.statusItemsPageLoaded", { count, page: currentPage, pages: pageCount, loaded: pagesLoaded, time })
        : paged
          ? t("block.statusItemsPage", { count, page: currentPage, pages: pageCount, time })
          : loaded
            ? t("block.statusItemsLoaded", { count, loaded: pagesLoaded, time })
            : t("block.statusItems", { count, time }),
    );
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
  this.valueEl.title = t("block.titleItems", { tool: tool.slug, count: raw.length });
}
