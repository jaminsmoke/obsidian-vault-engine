import { Notice, Setting, setIcon } from "obsidian";
import { t } from "../../core/i18n";
import { errorMessage } from "../../core/runtime/errors";
import { noticeError } from "../../core/runtime/notice";
import { openInBrowser } from "../../core/runtime/open-external";
import { SCOPED_KEY_DASHBOARD_URL } from "../../core/security/keys/scoped-key";
import {
  groupAccountsByUser,
  type AccountSummary,
} from "../../integrations/others/composio/user-ids";
import { ConfirmMessageModal } from "../modals";
import type { VaultEngineSettingTab } from "./tab";

export type AccountsLoadState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; accounts: AccountSummary[] };

export function renderAccountsSection(this: VaultEngineSettingTab, setting: Setting): void {
  setting.settingEl.addClass("ve-accounts-section");
  const host = setting.controlEl.createDiv({ cls: "ve-accounts-panel" });
  // La fila se pinta antes de entrar en el DOM: el primer pintado no puede
  // depender de `isConnected` (P236: antes quedaba vacía sin clave).
  paintAccountsPanel(this, host);

  if (this.accountsLoadState.kind === "idle" && this.plugin.settings.projectApiKey.trim()) {
    void refreshAccounts(this, host);
  }
}

export function renderDisconnectAllRow(this: VaultEngineSettingTab, setting: Setting): void {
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

async function refreshAccounts(tab: VaultEngineSettingTab, host: HTMLElement): Promise<void> {
  tab.accountsLoadState = { kind: "loading" };
  paintAccountsPanel(tab, host);
  try {
    const raw = await tab.plugin.client.listConnectedAccounts({ projectWide: true });
    const currentUser = tab.plugin.client.userId;
    const grouped = groupAccountsByUser(raw);
    const mine = grouped.find((group) => group.userId === currentUser);
    tab.accountsLoadState = { kind: "ready", accounts: mine?.accounts ?? [] };
  } catch (error) {
    tab.accountsLoadState = { kind: "error", message: errorMessage(error) };
  }
  // La subpágina pudo cerrarse mientras se cargaba.
  if (host.isConnected) paintAccountsPanel(tab, host);
}

function paintAccountsPanel(tab: VaultEngineSettingTab, host: HTMLElement): void {
  host.empty();
  const hasKey = Boolean(tab.plugin.settings.projectApiKey.trim());
  if (!hasKey) {
    accountsEmptyState(host, "key-round", t("settings.accountsNeedKey"));
    return;
  }

  const loadState = tab.accountsLoadState;
  const toolbar = host.createDiv({ cls: "ve-accounts-toolbar" });
  const refresh = toolbar.createEl("button", { text: t("common.refresh") });
  refresh.disabled = loadState.kind === "loading";
  refresh.onclick = () => void refreshAccounts(tab, host);
  // «Mostrar nombres» solo tiene sentido con cuentas listadas.
  if (loadState.kind === "ready" && loadState.accounts.length) {
    const toggle = toolbar.createEl("button", {
      text: tab.accountsShowNames
        ? t("settings.hideDisplayNames")
        : t("settings.showDisplayNames"),
      cls: "ve-ghost-button",
    });
    toggle.onclick = () => {
      tab.accountsShowNames = !tab.accountsShowNames;
      paintAccountsPanel(tab, host);
    };
  }

  if (loadState.kind === "idle" || loadState.kind === "loading") {
    host.createDiv({
      text: t("settings.accountsLoading"),
      cls: "ve-hint",
    });
    return;
  }
  if (loadState.kind === "error") {
    host.createDiv({
      text: loadState.message,
      cls: "ve-block-error",
    });
    return;
  }

  if (!loadState.accounts.length) {
    const empty = accountsEmptyState(host, "plug-zap", t("settings.accountsEmpty"));
    const open = empty.createEl("button", { text: t("settings.accountsConnectApps") });
    open.onclick = () => tab.plugin.openToolsSettings();
    return;
  }

  const list = host.createDiv({ cls: "ve-accounts-list" });
  for (const account of loadState.accounts) {
    paintAccountRow(tab, list, account);
  }
}

/** Estado vacío con icono y texto (P236). */
function accountsEmptyState(host: HTMLElement, icon: string, text: string): HTMLElement {
  const empty = host.createDiv({ cls: "ve-accounts-empty" });
  setIcon(empty.createSpan({ cls: "ve-accounts-empty-icon" }), icon);
  empty.createSpan({ text });
  return empty;
}

function paintAccountRow(
  tab: VaultEngineSettingTab,
  parent: HTMLElement,
  account: AccountSummary,
): void {
  const row = parent.createDiv({ cls: "ve-account-row" });
  const main = row.createDiv();
  main.createDiv({
    text: account.toolkit,
    cls: "ve-account-toolkit",
  });
  const meta: string[] = [account.status];
  if (account.alias) meta.push(account.alias);
  meta.push(account.userId);
  main.createDiv({ text: meta.join(" · "), cls: "ve-hint" });
  if (tab.accountsShowNames && account.displayName) {
    main.createDiv({ text: account.displayName, cls: "ve-hint" });
  } else if (account.displayName) {
    main.createDiv({
      text: t("settings.displayNameHidden"),
      cls: "ve-hint",
    });
  }

  const actions = row.createDiv({ cls: "ve-actions" });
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
        noticeError(error);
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
