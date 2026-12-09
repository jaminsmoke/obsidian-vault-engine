import {
  App,
  Notice,
  PluginSettingTab,
} from "obsidian";
import { asText } from "../../core/data";
import { t } from "../../core/i18n";
import {
  applyBaseUrl,
  applyControlValue,
  readControlValue,
} from "../../core/composio/settings/settings";
import { applyWorkspacesEnabled } from "../../modules/workspaces/packages/ui/commands";
import { refreshWorkspaceExplorer } from "../../modules/workspaces/packages/ui/explorer";
import { refreshDocumentBars } from "../../modules/documents/insertion/document-bar";
import { ConfirmHostModal } from "../modals";
import type ComposioToolsPlugin from "../../main";
import {
  decorateSettingIcons,
  syncGroupCollapsedClasses,
} from "./appearance";
import {
  renderAccountsSection,
  renderDisconnectAllRow,
  type AccountsLoadState,
} from "./accounts";
import { commitUserId, renderKeyRow, renderUserRow } from "./connection";
import { getSettingDefinitions } from "./definitions";
import { copyDiagnostic, renderStatusCard, testConnection } from "./status";

export class ComposioSettingTab extends PluginSettingTab {
  plugin: ComposioToolsPlugin;
  /** Feedback de la última prueba/validación de Project API key. */
  protected keyFeedback: { kind: "project"; text: string; ok: boolean } | null = null;
  accountsLoadState: AccountsLoadState = { kind: "idle" };
  accountsShowNames = false;

  constructor(app: App, plugin: ComposioToolsPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  resetAccountsLoadState(): void {
    this.accountsLoadState = { kind: "idle" };
    this.accountsShowNames = false;
  }

  update(): void {
    super.update();
    syncGroupCollapsedClasses(this);
    decorateSettingIcons(this);
  }

  getControlValue(key: string): unknown {
    return readControlValue(this.plugin.settings, key);
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    if (key === "assistedInstall") {
      const update = applyControlValue(this.plugin.settings, key, value);
      if (update.persist) await this.plugin.saveSettings();
      this.update();
      return;
    }
    if (key === "documentBar") {
      const update = applyControlValue(this.plugin.settings, key, value);
      if (update.persist) await this.plugin.saveSettings();
      refreshDocumentBars(this.plugin);
      this.update();
      return;
    }
    if (key === "workspacesEnabled") {
      const result = await applyWorkspacesEnabled(this.plugin, Boolean(value));
      if (!result.ok) {
        new Notice(t("common.composioNotice", { message: result.error ?? "" }));
        this.update();
        return;
      }
      refreshWorkspaceExplorer();
      this.update();
      return;
    }

    const scope = this.plugin.client.accountScope;
    const update = applyControlValue(this.plugin.settings, key, value);

    if (update.error) {
      new Notice(t("common.composioNotice", { message: update.error }));
      this.update();
      return;
    }
    if (update.confirmHost && update.pendingBaseUrl) {
      this.confirmBaseUrl(update.pendingBaseUrl, update.confirmHost);
      return;
    }

    if (update.secret === "project") {
      if (await this.plugin.setProjectApiKey(asText(value))) {
        new Notice(t("settings.keySaved"));
        this.update();
      }
      return;
    }
    if (scope !== this.plugin.client.accountScope) {
      this.plugin.clearBlockCache();
      this.plugin.clearExecutionLog();
      this.plugin.invalidateToolkits();
    }
    if (update.persist) await this.plugin.saveSettings();
  }

  private confirmBaseUrl(baseUrl: string, host: string): void {
    new ConfirmHostModal(
      this.app,
      host,
      baseUrl,
      () => {
        void (async () => {
          applyBaseUrl(this.plugin.settings, baseUrl);
          this.plugin.clearBlockCache();
          this.plugin.invalidateToolkits();
          await this.plugin.saveSettings();
          new Notice(t("settings.baseUrlSet", { url: baseUrl }));
          this.update();
        })();
      },
      () => this.update(),
    ).open();
  }

  // Métodos delegados a módulos hermanos (`this` se preserva por asignación de campo).
  getSettingDefinitions = getSettingDefinitions;
  renderStatusCard = renderStatusCard;
  renderKeyRow = renderKeyRow;
  renderUserRow = renderUserRow;
  commitUserId = commitUserId;
  renderAccountsSection = renderAccountsSection;
  renderDisconnectAllRow = renderDisconnectAllRow;
  testConnection = testConnection;
  copyDiagnostic = copyDiagnostic;
}
