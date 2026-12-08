import type { ComposioExecutionResult, ComposioTool } from "../../../../api/composio";
import { t } from "../../../../i18n";
import { asText, formatScalar, getByPath, renderTemplate, safeHref } from "../helpers";
import { executionErrorMessage, isExecutionFailed } from "../types";
import type { BaseComposioFrame } from "../base";

export function renderValue(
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
  let raw: unknown;
  if (this.config.template) {
    raw = renderTemplate(this.config.template, data);
  } else if (this.config.path) {
    raw = getByPath(data, this.config.path);
    if (raw === undefined) raw = getByPath(result, this.config.path);
  } else {
    raw = data;
  }

  const format = this.config.format ?? "text";
  const text = asText(raw);
  const display = `${this.config.prefix ?? ""}${text}${this.config.suffix ?? ""}`;

  if (format === "number") {
    const number = Number(raw);
    const formatted = Number.isNaN(number)
      ? display
      : new Intl.NumberFormat("es-ES", {
          maximumFractionDigits: this.config.decimals ?? 2,
        }).format(number);
    this.valueEl.setText(`${this.config.prefix ?? ""}${formatted}${this.config.suffix ?? ""}`);
  } else if (format === "date") {
    const date = raw instanceof Date ? raw : new Date(String(raw));
    const formatted = Number.isNaN(date.getTime())
      ? display
      : date.toLocaleString("es-ES");
    this.valueEl.setText(`${this.config.prefix ?? ""}${formatted}${this.config.suffix ?? ""}`);
  } else if (format === "boolean") {
    this.valueEl.setText(`${this.config.prefix ?? ""}${raw ? t("block.yes") : t("block.no")}${this.config.suffix ?? ""}`);
  } else if (format === "badge") {
    this.renderBadge(display, String(raw));
  } else if (format === "link") {
    const href = safeHref(
      this.config.hrefPath ? getByPath(data, this.config.hrefPath) : raw,
    );
    if (href) {
      const link = this.valueEl.createEl("a", { text: display, href });
      link.rel = "noopener";
    } else {
      this.valueEl.setText(display);
    }
  } else if (format === "image") {
    const src = safeHref(
      this.config.hrefPath ? getByPath(data, this.config.hrefPath) : raw,
    );
    if (src) {
      const width = Number(this.config.imageWidth);
      const height = Number(this.config.imageHeight);
      this.mountBlockImage(this.valueEl, src, this.config.label || asText(raw), {
        width: Number.isFinite(width) && width > 0 ? width : undefined,
        height: Number.isFinite(height) && height > 0 ? height : undefined,
      });
    } else {
      this.valueEl.setText(display);
    }
  } else if (format === "list" && Array.isArray(raw)) {
    const list = this.valueEl.createEl("ul");
    for (const item of raw.slice(0, 100)) {
      const line = this.config.item
        ? renderTemplate(this.config.item, item)
        : asText(item);
      list.createEl("li", { text: line });
    }
  } else if (format === "json") {
    this.valueEl.createEl("pre", { text: asText(raw) });
  } else if (format === "relative" || format === "short" || format === "line") {
    this.valueEl.setText(
      formatScalar(raw, {
        format,
        prefix: this.config.prefix,
        suffix: this.config.suffix,
      }),
    );
  } else {
    this.valueEl.setText(display);
  }

  if (this.statusEl) {
    this.statusEl.setText(t("block.updatedAt", { time: new Date(at).toLocaleTimeString("es-ES") }));
  }
  if (this.config.id) {
    this.plugin.setBlockValue(this.config.id, display);
  }
  this.valueEl.title = `${tool.slug} · ${JSON.stringify(data).slice(0, 500)}`;
}

export function renderBadge(this: BaseComposioFrame, text: string, raw: string): void {
  if (!this.valueEl) return;
  const badge = this.valueEl.createSpan({
    text,
    cls: "composio-badge",
  });
  const color = this.config.map?.[raw];
  if (color) badge.addClass(`is-${color}`);
}
