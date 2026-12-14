import { Modal, Notice } from "obsidian";
import type VaultEnginePlugin from "../main";
import { t } from "../core/i18n";
import {
  kindLabel,
  originLabel,
  statusLabel,
  type ExecutionLogEntry,
} from "../integrations/others/composio/execution/execution-log";

let openModal: ExecutionLogModal | null = null;

/** Abre el registro reutilizando la instancia abierta: no apila modales. */
export function openExecutionLogModal(plugin: VaultEnginePlugin): void {
  if (openModal) {
    const previous = openModal;
    openModal = null;
    previous.close();
  }
  const modal: ExecutionLogModal = new ExecutionLogModal(plugin, () => {
    if (openModal === modal) openModal = null;
  });
  openModal = modal;
  modal.open();
}

/** Visor del registro en memoria: tool, cuenta, origen y hora; copiar sin rutas. */
export class ExecutionLogModal extends Modal {
  constructor(
    private plugin: VaultEnginePlugin,
    private readonly onClosed?: () => void,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    this.modalEl.addClass("ve-execution-log-modal");
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
    this.onClosed?.();
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: t("execLog.title") });
    contentEl.createEl("p", {
      cls: "ve-hint",
      text: t("execLog.hint", { count: this.plugin.executionLog.size() }),
    });

    const actions = contentEl.createDiv({ cls: "ve-actions" });
    const empty = this.plugin.executionLog.size() === 0;
    // P236: sin entradas, «Copiar» no es la acción principal.
    const copy = actions.createEl("button", { text: t("execLog.copy") });
    copy.toggleClass("mod-cta", !empty);
    copy.disabled = empty;
    copy.onclick = () => void this.copy();
    const clear = actions.createEl("button", { text: t("execLog.clear") });
    clear.disabled = empty;
    clear.onclick = () => {
      this.plugin.executionLog.clear();
      this.render();
    };
    const refresh = actions.createEl("button", { text: t("execLog.refresh") });
    refresh.onclick = () => this.render();

    const list = contentEl.createDiv({ cls: "ve-execution-log-list" });
    const entries = this.plugin.executionLog.list();
    if (entries.length === 0) {
      list.createEl("p", { cls: "ve-hint", text: t("execLog.empty") });
      return;
    }
    for (const entry of entries) {
      this.renderRow(list, entry);
    }
  }

  private renderRow(parent: HTMLElement, entry: ExecutionLogEntry): void {
    const row = parent.createDiv({ cls: "ve-execution-log-row" });
    row.createEl("strong", { text: entry.tool });
    const meta = [
      new Date(entry.at).toLocaleString(),
      kindLabel(entry.kind),
      originLabel(entry.origin),
      entry.kind === "composio"
        ? entry.accountAlias || t("execLog.noAccount")
        : t("execLog.local"),
    ];
    if (entry.status === "error") meta.push(statusLabel(entry.status));
    if (entry.notePath) meta.push(t("execLog.note", { path: entry.notePath }));
    row.createDiv({ cls: "ve-hint", text: meta.join(" · ") });
  }

  private async copy(): Promise<void> {
    const text = this.plugin.executionLog.toCopyText();
    try {
      await navigator.clipboard.writeText(text);
      new Notice(t("execLog.copied"));
    } catch {
      new Notice(t("execLog.copyFail"));
    }
  }
}
