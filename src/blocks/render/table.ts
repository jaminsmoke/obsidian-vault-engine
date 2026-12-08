import type { ComposioExecutionResult, ComposioTool } from "../../api/composio";
import { t } from "../../i18n";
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
    this.renderError(t("block.listNeedPath"));
    return;
  }

  const columns = Array.isArray(this.config.columns) ? this.config.columns : [];
  if (columns.length === 0) {
    this.renderError(t("block.tableNeedColumns"));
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
