import { App, Modal, Notice } from "obsidian";
import type VaultEnginePlugin from "../main";
import { t } from "../core/i18n";
import { errorMessage } from "../core/runtime/errors";
import { prettyJson } from "../core/data/json";
import { type UserIdGroup } from "../integrations/others/composio/user-ids";

export class ConnectModal extends Modal {
  plugin: VaultEnginePlugin;
  private toolkit = "gmail";
  private statusEl: HTMLElement | null = null;

  constructor(app: App, plugin: VaultEnginePlugin) {
    super(app);
    this.plugin = plugin;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: t("modal.connect.title") });
    contentEl.createEl("p", { text: t("modal.connect.body") });

    let input: HTMLInputElement | null = null;
    const status = contentEl.createEl("p", { cls: "ve-hint" });
    this.statusEl = status;

    const row = contentEl.createDiv({ cls: "ve-actions" });
    const field = row.createEl("input", {
      type: "text",
      placeholder: "gmail",
      value: this.toolkit,
    });
    input = field;
    const button = row.createEl("button", {
      text: t("modal.connect.button"),
      cls: "mod-cta",
    });
    button.onclick = () => {
      this.toolkit = (input?.value || "").trim().toLowerCase();
      if (!this.toolkit) {
        status.setText(t("modal.connect.needSlug"));
        return;
      }
      void this.connect();
    };
  }

  private async connect(): Promise<void> {
    if (!this.statusEl) return;
    this.statusEl.removeClass("ve-block-error");
    this.statusEl.setText(t("modal.connect.opening"));
    try {
      const accountId = await this.plugin.startToolkitConnection(this.toolkit);
      this.statusEl.setText(t("modal.connect.waiting"));
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        await this.plugin.includeToolkit(this.toolkit);
        await this.plugin.refreshTools(true);
        this.statusEl.setText(t("modal.connect.done"));
        new Notice(t("modal.connect.notice", { toolkit: this.toolkit }));
        this.close();
        return;
      }
      this.statusEl.setText(t("modal.connect.ended", { status: result }));
    } catch (error) {
      this.statusEl.addClass("ve-block-error");
      this.statusEl.setText(errorMessage(error));
    }
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

export class ConfirmHostModal extends Modal {
  private confirmed = false;

  constructor(
    app: App,
    private host: string,
    private baseUrl: string,
    private onConfirm: () => void,
    private onCancel: () => void = () => {},
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: t("modal.host.title") });
    contentEl.createEl("p", { text: t("modal.host.body", { host: this.host }) });
    contentEl.createEl("pre", { text: this.baseUrl, cls: "ve-block-result" });
    const actions = contentEl.createDiv({ cls: "ve-actions" });
    const cancel = actions.createEl("button", { text: t("common.cancel") });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", {
      text: t("modal.host.confirm"),
      cls: "mod-warning",
    });
    confirm.onclick = () => {
      this.confirmed = true;
      this.close();
      this.onConfirm();
    };
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.confirmed) this.onCancel();
  }
}

export class ConfirmActionModal extends Modal {
  private title: string;
  private args: Record<string, unknown>;
  private onConfirm: () => void;

  constructor(
    app: App,
    title: string,
    args: Record<string, unknown>,
    onConfirm: () => void,
    private account?: string,
  ) {
    super(app);
    this.title = title;
    this.args = args;
    this.onConfirm = onConfirm;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: t("modal.action.title", { name: this.title }) });
    contentEl.createEl("p", {
      text: t("modal.action.body"),
      cls: "ve-hint",
    });
    if (this.account) {
      contentEl.createEl("p", {
        text: t("modal.action.account", { account: this.account }),
      });
    }
    contentEl.createEl("pre", {
      text: prettyJson(this.args),
      cls: "ve-block-result",
    });
    const actions = contentEl.createDiv({ cls: "ve-actions" });
    const cancel = actions.createEl("button", { text: t("common.cancel") });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", {
      text: t("common.execute"),
      cls: "mod-cta",
    });
    confirm.onclick = () => {
      this.close();
      this.onConfirm();
    };
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

/** Confirmación genérica (cambio de User ID, Desconectar todo, etc.). */
export class ConfirmMessageModal extends Modal {
  constructor(
    app: App,
    private title: string,
    private body: string,
    private confirmLabel: string,
    private onConfirm: () => void,
    private warning = false,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: this.title });
    contentEl.createEl("p", { text: this.body, cls: "ve-hint" });
    const actions = contentEl.createDiv({ cls: "ve-actions" });
    const cancel = actions.createEl("button", { text: t("common.cancel") });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", {
      text: this.confirmLabel,
      cls: this.warning ? "mod-warning" : "mod-cta",
    });
    confirm.onclick = () => {
      this.close();
      this.onConfirm();
    };
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

/** Lista User IDs del proyecto; el displayName queda oculto hasta «Mostrar». */
export class UserIdPickerModal extends Modal {
  private showNames = false;

  constructor(
    app: App,
    private groups: UserIdGroup[],
    private onPick: (userId: string) => void,
  ) {
    super(app);
  }

  onOpen(): void {
    this.render();
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: t("modal.userIds.title") });
    contentEl.createEl("p", {
      text: t("modal.userIds.body"),
      cls: "ve-hint",
    });

    if (!this.groups.length) {
      contentEl.createEl("p", { text: t("modal.userIds.empty") });
      const close = contentEl.createEl("button", { text: t("common.cancel") });
      close.onclick = () => this.close();
      return;
    }

    const toggle = contentEl.createEl("button", {
      text: this.showNames ? t("modal.userIds.hideNames") : t("modal.userIds.showNames"),
      cls: "ve-ghost-button",
    });
    toggle.onclick = () => {
      this.showNames = !this.showNames;
      this.render();
    };

    const list = contentEl.createDiv({ cls: "ve-user-id-list" });
    for (const group of this.groups) {
      const row = list.createDiv({ cls: "ve-user-id-row" });
      const main = row.createDiv();
      main.createDiv({ text: group.userId, cls: "ve-user-id-value" });
      main.createDiv({
        text: t("modal.userIds.accounts", { count: group.accountCount }),
        cls: "ve-hint",
      });
      if (this.showNames && group.displayNames.length) {
        main.createDiv({
          text: group.displayNames.join(" · "),
          cls: "ve-hint",
        });
      }
      const actions = row.createDiv({ cls: "ve-actions" });
      const use = actions.createEl("button", {
        text: t("modal.userIds.use"),
        cls: "mod-cta",
      });
      use.onclick = () => {
        this.close();
        this.onPick(group.userId);
      };
      const copy = actions.createEl("button", { text: t("common.copy") });
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(group.userId);
          new Notice(t("modal.userIds.copied"));
        } catch {
          new Notice(t("modal.userIds.copyFail"));
        }
      };
    }

    const cancel = contentEl.createEl("button", { text: t("common.cancel") });
    cancel.onclick = () => this.close();
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
