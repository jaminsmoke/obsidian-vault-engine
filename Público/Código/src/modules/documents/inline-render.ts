import { t } from "../../core/i18n";
import { isWriteTool } from "../../integrations/others/composio/tools/tool-kind";
import { loadCachedResult } from "./load-cache";
import { parseInlineArgs } from "./frames/shared/helpers";
import {
  formatScalar,
  getByPath,
  safeHref,
} from "../../core/data";
import {
  executionErrorMessage,
  isExecutionFailed,
} from "../../integrations/others/composio/execution/execution";
import { errorMessage } from "../../core/runtime/errors";
import { INLINE_RERENDER_DELAY_MS } from "../../core/runtime/time/limits";
import { isTrustedNotePath } from "../../core/security/policy/safe-mode";
import type ComposioToolsPlugin from "../../main";

export function parseInlineConfig(source: string): Record<string, string> {
  const config: Record<string, string> = {};
  for (const token of source.replace(/^composio:\s*/, "").split(/\s+/)) {
    const at = token.indexOf("=");
    if (at <= 0) continue;
    config[token.slice(0, at)] = token.slice(at + 1);
  }
  return config;
}

/** Registra el pintado de `composio:` en vista de lectura (dos pasadas: el DOM tarda en montarse). */
export function registerInlinePostProcessor(plugin: ComposioToolsPlugin): void {
  plugin.registerMarkdownPostProcessor((element, ctx) => {
    const processInline = (): void => {
      for (const code of Array.from(element.querySelectorAll("code"))) {
        if (code.closest("pre")) continue;
        const source = code.textContent?.trim() ?? "";
        if (!source.startsWith("composio:")) continue;
        // `composio:` a secas se menciona en la documentación; solo se pinta con opciones.
        if (!/^composio:\s*\S+=/.test(source)) continue;
        const span = createSpan({ cls: "composio-inline", text: "…" });
        code.replaceWith(span);
        void plugin.renderInline(span, source, ctx.sourcePath);
      }
    };
    processInline();
    window.setTimeout(processInline, INLINE_RERENDER_DELAY_MS);
  });
}

/** Variante `composio:` en código inline; solo lecturas, con `args.*` literales. */
export async function renderInline(
  this: ComposioToolsPlugin,
  el: HTMLElement,
  source: string,
  sourcePath = "",
): Promise<void> {
  const config = parseInlineConfig(source);
  if (!config.tool) {
    el.setText(t("main.inlineNoTool"));
    el.addClass("composio-inline-error");
    return;
  }
  if (!isTrustedNotePath(sourcePath, this.settings)) {
    el.empty();
    el.removeClass("composio-inline-error");
    const gate = el.createSpan({ cls: "composio-safe-gate composio-inline-safe-gate" });
    gate.createSpan({ text: t("main.inlineSafe") });
    const button = gate.createEl("button", { text: t("block.load"), cls: "mod-cta" });
    button.onclick = () => {
      void renderInlineLoaded(this, el, config, sourcePath);
    };
    return;
  }
  await renderInlineLoaded(this, el, config, sourcePath);
}

async function renderInlineLoaded(
  plugin: ComposioToolsPlugin,
  el: HTMLElement,
  config: Record<string, string>,
  notePath = "",
): Promise<void> {
  try {
    let tool = plugin.tools.find((item) => item.slug === config.tool);
    if (!tool) {
      tool = await plugin.client.getTool(config.tool);
      plugin.tools.push(tool);
    }
    if (isWriteTool(tool)) {
      throw new Error(t("main.inlineReadOnly"));
    }
    const args = parseInlineArgs(config);
    const loaded = await loadCachedResult(plugin, tool, args, {
      account: config.account,
      origin: "inline",
      notePath: notePath || undefined,
    });
    const result = loaded.result;
    if (isExecutionFailed(result)) {
      throw new Error(executionErrorMessage(result));
    }

    const data = result.data ?? result;
    if (config.format === "image") {
      const src = safeHref(getByPath(data, config.path));
      if (!src) throw new Error(t("main.noImageUrl"));
      el.empty();
      plugin.mountExternalImage(el, src, tool.name || tool.slug, "composio-inline-image", {
        width: config.width,
        height: config.height,
      });
      return;
    }

    const raw = config.path ? getByPath(data, config.path) : data;
    el.empty();
    el.removeClass("composio-inline-error");
    el.setText(
      formatScalar(raw, {
        format: config.format,
        prefix: config.prefix,
        suffix: config.suffix,
        decimals: config.decimals ? Number(config.decimals) : undefined,
      }),
    );
  } catch (error) {
    el.empty();
    el.setText(errorMessage(error));
    el.addClass("composio-inline-error");
  }
}
