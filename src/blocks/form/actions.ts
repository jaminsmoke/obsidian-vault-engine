import { MarkdownView, Notice, TFile } from "obsidian";
import type { ComposioTool } from "../../api/composio";
import { errorMessage } from "../../lib/errors";
import { shouldConfirmWriteAction } from "../../lib/safe-mode";
import { ConfirmActionModal } from "../../ui/modals";
import { actionResultValue, isWriteTool } from "../helpers";
import {
  executionErrorMessage,
  isExecutionFailed,
  type ComposioButtonConfig,
} from "../types";
import type { BaseComposioBlock } from "../base";

export function createResultArea(this: BaseComposioBlock, root: HTMLElement): HTMLElement {
  const wrap = root.createDiv({ cls: "composio-block-result-wrap" });
  const resultEl = wrap.createEl("pre", { cls: "composio-block-result" });
  resultEl.setText("");
  const copy = wrap.createEl("button", {
    text: "Copiar",
    cls: "composio-block-copy",
  });
  copy.title = "Copiar resultado";
  copy.onclick = () => {
    const text = resultEl.textContent ?? "";
    if (!text) return;
    const done = (): void => {
      new Notice("Resultado copiado.");
    };
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(text)
        .then(done, () => new Notice("No se pudo copiar el resultado."));
      return;
    }
    new Notice("No se pudo copiar el resultado.");
  };
  return resultEl;
}

export async function renderButton(this: BaseComposioBlock, root: HTMLElement): Promise<void> {
  if (this.config.description) {
    root.createDiv({
      text: this.config.description,
      cls: "composio-block-desc",
    });
  }

  const actions = root.createDiv({ cls: "composio-block-actions" });
  const resultEl = this.createResultArea(root);
  const writeDisabled = await this.renderAction(actions, this.config, resultEl);
  if (writeDisabled) {
    root.createDiv({
      text: "Acciones de escritura desactivadas en Ajustes → Composio Tools.",
      cls: "composio-hint",
    });
  }
}

export async function renderActions(this: BaseComposioBlock, root: HTMLElement): Promise<void> {
  const configs = Array.isArray(this.config.buttons) ? this.config.buttons : [];
  if (configs.length === 0) {
    root.createDiv({
      text: "El bloque `actions` necesita una lista `buttons`.",
      cls: "composio-block-error",
    });
    return;
  }
  if (this.config.description) {
    root.createDiv({
      text: this.config.description,
      cls: "composio-block-desc",
    });
  }

  const actions = root.createDiv({ cls: "composio-block-actions" });
  const resultEl = this.createResultArea(root);
  let writeDisabled = false;
  for (const config of configs) {
    if (!config.tool) continue;
    writeDisabled =
      (await this.renderAction(actions, { account: this.config.account, ...config }, resultEl)) || writeDisabled;
  }
  if (writeDisabled) {
    root.createDiv({
      text: "Algunas acciones de escritura están desactivadas en Ajustes → Composio Tools.",
      cls: "composio-hint",
    });
  }
}

export async function renderAction(
  this: BaseComposioBlock,
  parent: HTMLElement,
  config: ComposioButtonConfig,
  resultEl: HTMLElement,
): Promise<boolean> {
  let tool: ComposioTool;
  try {
    tool = await this.getTool(config.tool);
  } catch (error) {
    parent.createDiv({ text: errorMessage(error), cls: "composio-block-error" });
    return false;
  }
  const button = parent.createEl("button", {
    text: config.label || tool.name || tool.slug,
  });
  button.title = config.description ?? tool.description ?? tool.slug;
  if (config.variant === "danger") button.addClass("mod-warning");
  else button.addClass("mod-cta");

  const write = isWriteTool(tool);
  const disabled = write && !this.plugin.settings.allowWriteActions;
  if (disabled) button.disabled = true;

  button.onclick = () => {
    void this.runAction(tool, config, button, resultEl);
  };
  return disabled;
}

export async function runAction(
  this: BaseComposioBlock,
  tool: ComposioTool,
  config: ComposioButtonConfig,
  button: HTMLButtonElement,
  resultEl: HTMLElement,
): Promise<void> {
  const scope = this.plugin.client.accountScope;
  const args = (await this.resolveValue(config.args ?? {})) as Record<
    string,
    unknown
  >;
  const write = isWriteTool(tool);
  if (
    write &&
    shouldConfirmWriteAction(config.confirm, this.plugin.settings.permitirConfirmFalse)
  ) {
    new ConfirmActionModal(
      this.plugin.app,
      config.label || tool.name || tool.slug,
      args,
      () => {
        void this.executeAction(tool, args, config, button, resultEl, scope);
      },
      config.account,
    ).open();
    return;
  }
  await this.executeAction(tool, args, config, button, resultEl, scope);
}

export async function executeAction(
  this: BaseComposioBlock,
  tool: ComposioTool,
  args: Record<string, unknown>,
  config: ComposioButtonConfig,
  button: HTMLButtonElement,
  resultEl: HTMLElement,
  scope: string,
): Promise<void> {
  button.disabled = true;
  resultEl.setText("Ejecutando…");
  try {
    if (scope !== this.plugin.client.accountScope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
    if (isWriteTool(tool) && !this.plugin.settings.allowWriteActions) throw new Error("Las acciones de escritura están desactivadas.");
    const result = await this.plugin.client.execute(tool.slug, args, config.account);
    if (isExecutionFailed(result)) {
      const message = executionErrorMessage(result);
      resultEl.setText(message);
      resultEl.addClass("composio-block-error");
      new Notice(`Composio: ${message}`);
      return;
    }
    const pretty = JSON.stringify(result.data ?? result, null, 2);
    resultEl.removeClass("composio-block-error");
    const mode = config.result ?? "inline";
    resultEl.setText(mode === "notice" ? "" : pretty);
    if (mode === "notice" || mode === "both") {
      new Notice(
        config.successMessage || `Composio: ${tool.name || tool.slug} ejecutada.`,
      );
    }
    if (config.id)
      this.plugin.setBlockValue(
        config.id,
        actionResultValue(result, config.idPath),
      );
    if (config.insert) this.insertPayload(pretty, config);
  } catch (error) {
    const message = errorMessage(error);
    resultEl.setText(message);
    resultEl.addClass("composio-block-error");
    new Notice(`Composio: ${message}`);
  } finally {
    button.disabled = false;
  }
}

export function insertPayload(this: BaseComposioBlock, payload: string, config: ComposioButtonConfig): void {
  const text =
    config.insertFormat === "text" ? payload : "```json\n" + payload + "\n```\n";
  if (config.insert === "end") {
    const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
    if (!(file instanceof TFile)) {
      new Notice("No se encontró la nota de origen.");
      return;
    }
    void this.plugin.app.vault.append(file, "\n" + text);
    new Notice("Resultado añadido al final de la nota.");
    return;
  }
  const view = this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
  if (!view) {
    new Notice("Abre una nota para insertar el resultado.");
    return;
  }
  view.editor.replaceSelection(text);
  new Notice("Resultado insertado en la nota.");
}
