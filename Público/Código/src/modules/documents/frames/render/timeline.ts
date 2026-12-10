import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import {
  formatScalar,
  getByPath,
  renderTemplate,
  resolveCollection,
  safeHref,
  summarizeItem,
} from "../shared/helpers";
import { executionErrorMessage, isExecutionFailed } from "../shared/types";
import type { BaseComposioFrame } from "../base/base";
import { collectionWindow } from "./window";

export function renderTimelineData(
  this: BaseComposioFrame,
  tool: ComposioTool,
  result: ComposioExecutionResult,
  at: number,
): void {
  if (!this.valueEl) return;
  this.valueEl.empty();
  this.valueEl.removeClass("composio-block-error");

  if (isExecutionFailed(result)) {
    this.renderError(executionErrorMessage(result));
    return;
  }

  const data = result.data ?? result;
  const raw = resolveCollection(data, this.config.path)?.items;
  if (!Array.isArray(raw)) {
    this.renderError(t("block.listNeedPath"));
    return;
  }

  const items = collectionWindow(raw, this.config.limit);
  if (items.length === 0) {
    this.valueEl.setText(this.config.empty ?? t("block.empty"));
  } else {
    const list = this.valueEl.createEl("ul", { cls: "composio-timeline" });
    for (const item of items) {
      const li = list.createEl("li", { cls: "composio-timeline-item" });
      const dot = li.createSpan({ cls: "composio-timeline-dot" });
      dot.setAttribute("aria-hidden", "true");
      const body = li.createDiv({ cls: "composio-timeline-body" });
      let title = this.config.item
        ? renderTemplate(this.config.item, item)
        : summarizeItem(item);
      if (this.config.format === "line") {
        title = title.split(String.fromCharCode(10))[0].trimEnd();
      } else if (this.config.format === "short") {
        title = title.slice(0, 7);
      }
      const href = this.config.link
        ? safeHref(renderTemplate(this.config.link, item))
        : null;
      if (href) {
        const link = body.createEl("a", { text: title, href });
        link.rel = "noopener";
      } else {
        body.createSpan({ text: title });
      }
      const meta: string[] = [];
      if (this.config.datePath) {
        const when = getByPath(item, this.config.datePath);
        if (when !== undefined && when !== null && when !== "") {
          meta.push(formatScalar(when, { format: "relative" }));
        }
      }
      if (this.config.subtitle) {
        meta.push(renderTemplate(this.config.subtitle, item));
      }
      if (meta.length > 0) {
        body.createDiv({ text: meta.join(" · "), cls: "composio-timeline-meta" });
      }
    }
  }

  if (this.statusEl) {
    this.statusEl.setText(
      t("block.statusItems", { count: raw.length, time: new Date(at).toLocaleTimeString("es-ES") }),
    );
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
  this.valueEl.title = t("block.titleItems", { tool: tool.slug, count: raw.length });
}
