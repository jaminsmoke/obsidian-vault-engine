import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { asText, formatScalar, getByPath, renderTemplate, safeHref } from "../shared/helpers";
import { executionErrorMessage, isExecutionFailed } from "../shared/types";
import type { BaseComposioFrame } from "../base/base";

export type FieldProp = {
  path?: string;
  template?: string;
  prefix?: string;
  suffix?: string;
  hrefPath?: string;
};

export type FieldDisplay = {
  text: string;
  raw: unknown;
  empty: boolean;
  href: string | null;
};

/** Texto, valor crudo y enlace seguro de una fila `fields`. */
export function fieldDisplay(prop: FieldProp, data: unknown): FieldDisplay {
  const raw = prop.template ? renderTemplate(prop.template, data) : getByPath(data, prop.path);
  const empty = raw === undefined || raw === null || raw === "";
  const href = safeHref(prop.hrefPath ? getByPath(data, prop.hrefPath) : raw);
  return {
    text: `${prop.prefix ?? ""}${asText(raw)}${prop.suffix ?? ""}`,
    raw,
    empty,
    href,
  };
}

export function renderFields(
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

    const display = fieldDisplay(prop, data);
    if (display.empty) {
      valueEl.setText("—");
      valueEl.addClass("is-empty");
      continue;
    }

    const format = prop.format ?? "text";

    if (format === "image") {
      if (display.href) {
        this.mountBlockImage(valueEl, display.href, prop.label || asText(display.raw));
      } else {
        valueEl.setText(display.text);
      }
    } else if (format === "badge") {
      const badge = valueEl.createSpan({ text: display.text, cls: "composio-badge" });
      const color = prop.map?.[asText(display.raw)];
      if (color) badge.addClass(`is-${color}`);
    } else if (format === "link") {
      if (display.href) {
        const link = valueEl.createEl("a", { text: display.text, href: display.href });
        link.rel = "noopener";
      } else {
        valueEl.setText(display.text);
      }
    } else if (format === "json") {
      valueEl.createEl("pre", { text: asText(display.raw) });
    } else {
      valueEl.setText(
        formatScalar(display.raw, {
          format,
          prefix: prop.prefix,
          suffix: prop.suffix,
          decimals: prop.decimals,
        }),
      );
    }
  }

  if (this.statusEl) {
    this.statusEl.setText(t("block.updatedAt", { time: new Date(at).toLocaleTimeString("es-ES") }));
  }
  if (this.config.id) this.plugin.setBlockValue(this.config.id, this.valueEl.textContent ?? "");
  this.valueEl.title = t("block.titleFields", { tool: tool.slug, count: props.length });
}
