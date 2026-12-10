import { MarkdownView, Notice, TFile } from "obsidian";
import type { ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { shouldConfirmWriteAction } from "../../../../core/security/policy/safe-mode";
import { ConfirmActionModal } from "../../../../ui/modals";
import { isWriteTool } from "../../../../integrations/others/composio/tools/tool-kind";
import { actionResultValue } from "../shared/helpers";
import {
  executionErrorMessage,
  isExecutionFailed,
  type ComposioButtonConfig,
} from "../shared/types";
import type { BaseComposioFrame } from "../base/base";

export function createResultArea(this: BaseComposioFrame, root: HTMLElement): HTMLElement {
  const wrap = root.createDiv({ cls: "composio-block-result-wrap" });
  const resultEl = wrap.createEl("pre", { cls: "composio-block-result" });
  resultEl.setText("");
  const copy = wrap.createEl("button", {
    text: t("common.copy"),
    cls: "composio-block-copy",
  });
  copy.title = t("block.copyResult");
  copy.onclick = () => {
    const text = resultEl.textContent ?? "";
    if (!text) return;
    const done = (): void => {
      new Notice(t("block.resultCopied"));
    };
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(text)
        .then(done, () => new Notice(t("block.resultCopyFail")));
      return;
    }
    new Notice(t("block.resultCopyFail"));
  };
  return resultEl;
}

export async function renderButton(this: BaseComposioFrame, root: HTMLElement): Promise<void> {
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
      text: t("block.writeDisabled"),
      cls: "composio-hint",
    });
  }
}

export async function renderActions(this: BaseComposioFrame, root: HTMLElement): Promise<void> {
  const configs = Array.isArray(this.config.buttons) ? this.config.buttons : [];
  if (configs.length === 0) {
    root.createDiv({
      text: t("block.actionsNeedButtons"),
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
      text: t("block.writeDisabledSome"),
      cls: "composio-hint",
    });
  }
}

export async function renderAction(
  this: BaseComposioFrame,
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
  this: BaseComposioFrame,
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
  this: BaseComposioFrame,
  tool: ComposioTool,
  args: Record<string, unknown>,
  config: ComposioButtonConfig,
  button: HTMLButtonElement,
  resultEl: HTMLElement,
  scope: string,
): Promise<void> {
  button.disabled = true;
  resultEl.setText(t("detail.running"));
  try {
    if (scope !== this.plugin.client.accountScope) throw new Error(t("block.connectionChanged"));
    if (isWriteTool(tool) && !this.plugin.settings.allowWriteActions) throw new Error(t("block.writeDisabledShort"));
    const result = await this.plugin.client.execute(tool.slug, args, config.account, {
      origin: "block",
      notePath: this.ctx.sourcePath,
    });
    if (isExecutionFailed(result)) {
      const message = executionErrorMessage(result);
      resultEl.setText(message);
      resultEl.addClass("composio-block-error");
      new Notice(t("common.composioNotice", { message }));
      return;
    }
    const pretty = JSON.stringify(result.data ?? result, null, 2);
    resultEl.removeClass("composio-block-error");
    const mode = config.result ?? "inline";
    resultEl.setText(mode === "notice" ? "" : pretty);
    if (mode === "notice" || mode === "both") {
      new Notice(
        config.successMessage || t("block.toolRan", { name: tool.name || tool.slug }),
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
    new Notice(t("common.composioNotice", { message }));
  } finally {
    button.disabled = false;
  }
}

export function insertPayload(this: BaseComposioFrame, payload: string, config: ComposioButtonConfig): void {
  const text =
    config.insertFormat === "text" ? payload : "```json\n" + payload + "\n```\n";
  if (config.insert === "end") {
    const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
    if (!(file instanceof TFile)) {
      new Notice(t("block.noteNotFound"));
      return;
    }
    void this.plugin.app.vault.append(file, "\n" + text);
    new Notice(t("block.appended"));
    return;
  }
  const view = this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
  if (!view) {
    new Notice(t("block.openNote"));
    return;
  }
  view.editor.replaceSelection(text);
  new Notice(t("block.inserted"));
}
