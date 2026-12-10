import { setIcon } from "obsidian";
import type {
  ComposioConnectedAccount,
  ComposioTool,
  ComposioToolkitStatus,
} from "../../../core/composio/client";
import { t } from "../../../core/i18n";
import { buildCatalogIndex, type CatalogEntry } from "../../../core/composio/catalog";
import { VAULT_ENGINE_ICON } from "../../../core/plugin-identity";
import type ComposioToolsPlugin from "../../../main";
import {
  accountLabel,
  accountSelectionKey,
  accountsFor,
  connectedCount,
  connectToolkit,
  ensureAccounts,
  ensureConnectedToolkits,
  ensureToolkits,
  isConnected,
  refreshToolkits,
  renderConnections,
  renderToolkit,
  scheduleRemoteSearch,
} from "./connections";
import { iconButton } from "./helpers";

/**
 * Panel de conexiones / tools (antes ItemView en el sidebar).
 * Se monta en Ajustes → Herramientas (P127).
 */
export class ToolsPanel {
  plugin: ComposioToolsPlugin;
  private host: HTMLElement | null = null;
  private mounted = false;

  tools: ComposioTool[] = [];
  toolkits: ComposioToolkitStatus[] = [];
  toolkitsLoaded = false;
  toolkitsLoading = false;
  toolkitSearch = "";
  toolkitFilter: "all" | "connected" = "all";
  visibleToolkits = 100;
  connectionStatusEl: HTMLElement | null = null;
  toolkitError = "";
  remoteToolkits: ComposioToolkitStatus[] = [];
  remoteQuery = "";
  remoteLoading = false;
  searchTimer: number | null = null;
  searchRequestId = 0;
  repaintConnections: (() => void) | null = null;
  connectedToolkits: ComposioToolkitStatus[] = [];
  connectedLoaded = false;
  connectedLoading = false;
  connectedError = "";
  accounts: ComposioConnectedAccount[] = [];
  connectionScope = "";
  accountsScope = "";
  accountsRequest?: { scope: string; promise: Promise<void> };
  readonly accountSelections = new Map<string, string>();
  readonly expandedToolkits = new Set<string>();
  private unsubscribeToolkits: (() => void) | null = null;
  private unsubscribeTools: (() => void) | null = null;
  catalog = new Map<string, CatalogEntry>();

  constructor(plugin: ComposioToolsPlugin) {
    this.plugin = plugin;
  }

  async mount(host: HTMLElement): Promise<void> {
    this.host = host;
    this.mounted = true;
    this.tools = this.plugin.tools;
    this.catalog = await buildCatalogIndex(this.plugin.app);
    this.connectionScope = this.plugin.client.accountScope;
    if (this.plugin.toolkitsLoaded) {
      this.toolkits = this.plugin.toolkits;
      this.toolkitsLoaded = true;
    }
    this.unsubscribeToolkits = this.plugin.onToolkitsChanged(() => {
      if (!this.mounted) return;
      if (this.connectionScope !== this.plugin.client.accountScope) {
        this.connectionScope = this.plugin.client.accountScope;
        this.accountsScope = "";
        this.accountSelections.clear();
        this.toolkits = [];
        this.toolkitsLoaded = false;
        this.connectedToolkits = [];
        this.connectedLoaded = false;
        this.connectedError = "";
        this.toolkitError = "";
        this.remoteToolkits = [];
        this.remoteQuery = "";
        this.remoteLoading = false;
        this.searchRequestId++;
        void this.render();
        return;
      }
      if (this.plugin.toolkitsLoaded) {
        this.toolkits = this.plugin.toolkits;
        this.toolkitsLoaded = true;
      }
      this.repaintConnections?.();
    });
    this.unsubscribeTools = this.plugin.onToolsChanged(() => {
      if (!this.mounted) return;
      if (this.plugin.toolsLoaded) this.tools = this.plugin.tools;
      this.repaintConnections?.();
    });
    await this.render();
    const hasKey = Boolean(this.plugin.settings.projectApiKey.trim());
    if (hasKey && (!this.plugin.toolsLoaded || this.plugin.toolsStale)) {
      void this.plugin.refreshToolsSilently();
    }
  }

  unmount(): void {
    this.mounted = false;
    if (this.searchTimer != null) {
      window.clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    this.unsubscribeToolkits?.();
    this.unsubscribeToolkits = null;
    this.unsubscribeTools?.();
    this.unsubscribeTools = null;
    this.repaintConnections = null;
    this.connectionStatusEl = null;
    this.host = null;
  }

  async render(): Promise<void> {
    const root = this.host;
    if (!root || !this.mounted) return;
    root.empty();
    root.addClass("composio-view", "composio-tools-panel");
    this.connectionStatusEl = null;
    this.repaintConnections = null;

    this.renderHeader(root);

    if (!this.plugin.settings.projectApiKey.trim()) {
      this.renderSetup(root);
      return;
    }

    this.renderConnections(root);
  }

  private renderHeader(root: HTMLElement): void {
    const header = root.createDiv({ cls: "composio-header" });
    const title = header.createDiv({ cls: "composio-title" });
    const icon = title.createSpan({ cls: "composio-title-icon" });
    setIcon(icon, VAULT_ENGINE_ICON);
    title.createSpan({ text: t("settings.section.tools") });

    const actions = header.createDiv({ cls: "composio-header-actions" });
    iconButton(actions, "refresh-cw", t("common.refresh"), () => {
      void this.refreshToolkits();
    });

    const subtitle = root.createDiv({ cls: "composio-subtitle" });
    if (!this.plugin.settings.projectApiKey.trim()) {
      subtitle.setText(t("view.subtitleUnconfigured"));
      return;
    }
    const project =
      this.plugin.settings.projectName ||
      this.plugin.settings.projectId ||
      t("view.currentProject");
    const parts = [project, this.plugin.settings.userId];
    if (this.toolkitsLoaded) {
      parts.push(
        t("conn.summary", {
          connected: this.connectedCount(),
          total: this.toolkits.length,
        }),
      );
    }
    subtitle.setText(parts.join(" · "));
  }

  private renderSetup(root: HTMLElement): void {
    const empty = root.createDiv({ cls: "composio-empty" });
    empty.createEl("p", { text: t("view.setupBody") });
    empty.createEl("p", { text: t("view.setupHint"), cls: "composio-hint" });
    const button = empty.createEl("button", {
      text: t("view.openConnectionSettings"),
      cls: "mod-cta",
    });
    button.onclick = () => this.plugin.openSettingsSection("connection");
  }

  // Métodos delegados a connections.ts
  renderConnections = renderConnections;
  accountsFor = accountsFor;
  accountLabel = accountLabel;
  accountSelectionKey = accountSelectionKey;
  ensureAccounts = ensureAccounts;
  connectedCount = connectedCount;
  isConnected = isConnected;
  renderToolkit = renderToolkit;
  connectToolkit = connectToolkit;
  scheduleRemoteSearch = scheduleRemoteSearch;
  ensureConnectedToolkits = ensureConnectedToolkits;
  ensureToolkits = ensureToolkits;
  refreshToolkits = refreshToolkits;
}
