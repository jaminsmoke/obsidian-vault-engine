import { Notice, Setting } from "obsidian";
import { t } from "../../core/i18n";
import { errorMessage } from "../../core/runtime/errors";
import { openInBrowser } from "../../core/runtime/open-external";
import { SCOPED_KEY_DASHBOARD_URL } from "../../core/security/keys/scoped-key";
import {
  groupAccountsByUser,
  type AccountSummary,
} from "../../integrations/others/composio/user-ids";
import { ConfirmMessageModal } from "../modals";
import type { ComposioSettingTab } from "./tab";

export type AccountsLoadState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; accounts: AccountSummary[] };

export function renderAccountsSection(this: ComposioSettingTab, setting: Setting): void {
  setting.settingEl.addClass("composio-accounts-section");
  const host = setting.controlEl.createDiv({ cls: "composio-accounts-panel" });
  paintAccountsPanel(this, host);

  if (this.accountsLoadState.kind === "idle" && this.plugin.settings.projectApiKey.trim()) {
    void refreshAccounts(this);
  }
}

export function renderDisconnectAllRow(this: ComposioSettingTab, setting: Setting): void {
  setting.addButton((button) =>
    button
      .setButtonText(t("settings.disconnectAll"))
      .setDestructive()
      .onClick(() => {
        new ConfirmMessageModal(
          this.app,
          t("settings.disconnectAllTitle"),
          t("settings.disconnectAllBody"),
          t("settings.disconnectAllConfirm"),
          () => {
            void (async () => {
              await this.plugin.disconnectAllLocal();
              this.resetAccountsLoadState();
              new Notice(t("settings.disconnectAllDone"));
              this.update();
            })();
          },
          true,
        ).open();
      }),
  );
  setting.addButton((button) =>
    button.setButtonText(t("settings.openComposioDashboard")).onClick(() => {
      openInBrowser(SCOPED_KEY_DASHBOARD_URL);
    }),
  );
}

function accountsHost(tab: ComposioSettingTab): HTMLElement | null {
  return tab.containerEl.querySelector(".composio-accounts-panel");
}

async function refreshAccounts(tab: ComposioSettingTab): Promise<void> {
  tab.accountsLoadState = { kind: "loading" };
  const loadingHost = accountsHost(tab);
  if (loadingHost) paintAccountsPanel(tab, loadingHost);
  try {
    const raw = await tab.plugin.client.listConnectedAccounts({ projectWide: true });
    const currentUser = tab.plugin.client.userId;
    const grouped = groupAccountsByUser(raw);
    const mine = grouped.find((group) => group.userId === currentUser);
    tab.accountsLoadState = { kind: "ready", accounts: mine?.accounts ?? [] };
  } catch (error) {
    tab.accountsLoadState = { kind: "error", message: errorMessage(error) };
  }
  const host = accountsHost(tab);
  if (host) paintAccountsPanel(tab, host);
}

function paintAccountsPanel(tab: ComposioSettingTab, host: HTMLElement): void {
  if (!host.isConnected) return;
  host.empty();
  const hasKey = Boolean(tab.plugin.settings.projectApiKey.trim());
  if (!hasKey) {
    host.createDiv({
      text: t("settings.accountsNeedKey"),
      cls: "composio-hint",
    });
    return;
  }

  const toolbar = host.createDiv({ cls: "composio-accounts-toolbar" });
  const refresh = toolbar.createEl("button", { text: t("common.refresh") });
  refresh.onclick = () => void refreshAccounts(tab);
  const toggle = toolbar.createEl("button", {
    text: tab.accountsShowNames
      ? t("settings.hideDisplayNames")
      : t("settings.showDisplayNames"),
    cls: "composio-ghost-button",
  });
  toggle.onclick = () => {
    tab.accountsShowNames = !tab.accountsShowNames;
    const current = accountsHost(tab);
    if (current) paintAccountsPanel(tab, current);
  };

  const loadState = tab.accountsLoadState;
  if (loadState.kind === "idle" || loadState.kind === "loading") {
    host.createDiv({
      text: t("settings.accountsLoading"),
      cls: "composio-hint",
    });
    return;
  }
  if (loadState.kind === "error") {
    host.createDiv({
      text: loadState.message,
      cls: "composio-block-error",
    });
    return;
  }

  if (!loadState.accounts.length) {
    host.createDiv({
      text: t("settings.accountsEmpty"),
      cls: "composio-hint",
    });
    return;
  }

  const list = host.createDiv({ cls: "composio-accounts-list" });
  for (const account of loadState.accounts) {
    paintAccountRow(tab, list, account);
  }
}

function paintAccountRow(
  tab: ComposioSettingTab,
  parent: HTMLElement,
  account: AccountSummary,
): void {
  const row = parent.createDiv({ cls: "composio-account-row" });
  const main = row.createDiv();
  main.createDiv({
    text: account.toolkit,
    cls: "composio-account-toolkit",
  });
  const meta: string[] = [account.status];
  if (account.alias) meta.push(account.alias);
  meta.push(account.userId);
  main.createDiv({ text: meta.join(" · "), cls: "composio-hint" });
  if (tab.accountsShowNames && account.displayName) {
    main.createDiv({ text: account.displayName, cls: "composio-hint" });
  } else if (account.displayName) {
    main.createDiv({
      text: t("settings.displayNameHidden"),
      cls: "composio-hint",
    });
  }

  const actions = row.createDiv({ cls: "composio-actions" });
  const reconnect = actions.createEl("button", {
    text: t("settings.reconnectAccount"),
  });
  reconnect.onclick = () => {
    void (async () => {
      reconnect.setAttribute("disabled", "true");
      try {
        await tab.plugin.startToolkitConnection(account.toolkit);
        new Notice(t("settings.reconnectOpened", { toolkit: account.toolkit }));
      } catch (error) {
        new Notice(t("common.composioNotice", { message: errorMessage(error) }));
      } finally {
        reconnect.removeAttribute("disabled");
      }
    })();
  };
  const revoke = actions.createEl("button", {
    text: t("settings.revokeInComposio"),
  });
  revoke.onclick = () => openInBrowser(SCOPED_KEY_DASHBOARD_URL);
}
