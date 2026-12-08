import type { ComposioExecutionResult, ComposioTool } from "../../api/composio";
import { renderTemplate, resolveCollection, safeHref, summarizeItem } from "../helpers";
import { executionErrorMessage, isExecutionFailed } from "../types";
import type { BaseComposioBlock } from "../base";

export function renderListData(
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

  const limit = Math.min(Math.max(this.config.limit ?? 50, 1), 200);
  const items = raw.slice(0, limit);
  if (items.length === 0) {
    this.valueEl.setText(this.config.empty ?? "Sin resultados.");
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
    this.statusEl.setText(
      `${raw.length} elementos${pagesLoaded > 1 ? ` · ${pagesLoaded} páginas` : ""} · ${new Date(at).toLocaleTimeString("es-ES")}`,
    );
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
  this.valueEl.title = `${tool.slug} · ${raw.length} elementos`;
}
