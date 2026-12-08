import type { ComposioExecutionResult, ComposioTool } from "../../api/composio";
import { t } from "../../i18n";
import { asText, formatScalar, getByPath, renderTemplate, safeHref } from "../helpers";
import { executionErrorMessage, isExecutionFailed } from "../types";
import type { BaseComposioBlock } from "../base";

export function renderFields(
  this: BaseComposioBlock,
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

  const props = Array.isArray(this.config.props) ? this.config.props : [];
  if (props.length === 0) {
    this.renderError(t("block.fieldsNeedProps"));
    return;
  }

  const data = result.data ?? result;
  const list = this.valueEl.createDiv({ cls: "composio-fields" });

  for (const prop of props) {
    if (!prop?.path && !prop?.template) continue;
    const row = list.createDiv({ cls: "composio-field-row" });
    row.createSpan({
      text: prop.label || prop.path || "",
      cls: "composio-field-name",
    });
    const valueEl = row.createSpan({ cls: "composio-field-value" });

    const raw = prop.template
      ? renderTemplate(prop.template, data)
      : getByPath(data, prop.path);
    if (raw === undefined || raw === null || raw === "") {
      valueEl.setText("—");
      valueEl.addClass("is-empty");
      continue;
    }

    const prefix = prop.prefix ?? "";
    const suffix = prop.suffix ?? "";
    const text = asText(raw);
    const display = `${prefix}${text}${suffix}`;
    const format = prop.format ?? "text";

    if (format === "image") {
      const src = safeHref(prop.hrefPath ? getByPath(data, prop.hrefPath) : raw);
      if (src) {
        this.mountBlockImage(valueEl, src, prop.label || text);
      } else {
        valueEl.setText(display);
      }
    } else if (format === "badge") {
      const badge = valueEl.createSpan({ text: display, cls: "composio-badge" });
      const color = prop.map?.[asText(raw)];
      if (color) badge.addClass(`is-${color}`);
    } else if (format === "link") {
      const href = safeHref(prop.hrefPath ? getByPath(data, prop.hrefPath) : raw);
      if (href) {
        const link = valueEl.createEl("a", { text: display, href });
        link.rel = "noopener";
      } else {
        valueEl.setText(display);
      }
    } else if (format === "json") {
      valueEl.createEl("pre", { text: asText(raw) });
    } else {
      valueEl.setText(
        formatScalar(raw, { format, prefix, suffix, decimals: prop.decimals }),
      );
    }
  }

  if (this.statusEl) {
    this.statusEl.setText(t("block.updatedAt", { time: new Date(at).toLocaleTimeString("es-ES") }));
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, this.valueEl.textContent ?? "");
  this.valueEl.title = t("block.titleFields", { tool: tool.slug, count: props.length });
}
