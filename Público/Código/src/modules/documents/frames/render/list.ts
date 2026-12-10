import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { renderTemplate, resolveCollection, safeHref, summarizeItem } from "../shared/helpers";
import { executionErrorMessage, isExecutionFailed } from "../shared/types";
import type { BaseComposioFrame } from "../base/base";
import { collectionWindow } from "./window";

export function renderListData(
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

  const items = collectionWindow(raw, this.config.limit);
  if (items.length === 0) {
    this.valueEl.setText(this.config.empty ?? t("block.empty"));
  } else {
    const list = this.valueEl.createEl("ul", { cls: "composio-list-block" });
    for (const item of items) {
      const li = list.createEl("li");
      let title = this.config.item
        ? renderTemplate(this.config.item, item)
        : summarizeItem(item);
      const href = this.config.link
        ? safeHref(renderTemplate(this.config.link, item))
        : null;
      if (href) {
        const link = li.createEl("a", { text: title, href });
        link.rel = "noopener";
      } else {
        li.createSpan({ text: title });
      }
      if (this.config.subtitle) {
        li.createDiv({
          text: renderTemplate(this.config.subtitle, item),
          cls: "composio-list-sub",
        });
      }
    }
  }

  if (this.statusEl) {
    const time = new Date(at).toLocaleTimeString("es-ES");
    this.statusEl.setText(
      pagesLoaded > 1
        ? t("block.statusItemsPages", { count: raw.length, pages: pagesLoaded, time })
        : t("block.statusItems", { count: raw.length, time }),
    );
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
  this.valueEl.title = t("block.titleItems", { tool: tool.slug, count: raw.length });
}
