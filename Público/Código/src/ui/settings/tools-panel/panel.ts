import type {
  ComposioConnectedAccount,
  ComposioTool,
  ComposioToolkitStatus,
} from "../../../integrations/others/composio/client";
import { t } from "../../../core/i18n";
import { buildCatalogIndex, type CatalogEntry } from "../../../integrations/others/composio/catalog";
import type VaultEnginePlugin from "../../../main";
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
  plugin: VaultEnginePlugin;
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

  constructor(plugin: VaultEnginePlugin) {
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
    root.addClass("ve-view", "ve-tools-panel");
    this.connectionStatusEl = null;
    this.repaintConnections = null;

    if (!this.plugin.settings.projectApiKey.trim()) {
      this.renderSetup(root);
      return;
    }

    // Chrome fijo (meta + tabs + buscador); la lista scrollea aparte (P129).
    const chrome = root.createDiv({ cls: "ve-tools-chrome" });
    this.renderMetaBar(chrome);
    this.renderConnections(root, chrome);
  }

  /** Proyecto / User ID de Composio / refresh — sin título (lo pone el SettingPage). */
  private renderMetaBar(chrome: HTMLElement): void {
    const bar = chrome.createDiv({ cls: "ve-tools-meta" });
    const subtitle = bar.createDiv({ cls: "ve-subtitle" });
    const project = this.plugin.settings.projectName || this.plugin.settings.projectId;
    const parts = project ? [project] : [];
    parts.push(t("view.composioUser", { id: this.plugin.settings.userId }));
    subtitle.setAttribute("title", t("view.composioUserHelp"));
    if (this.toolkitsLoaded) {
      parts.push(
        t("conn.summary", {
          connected: this.connectedCount(),
          total: this.toolkits.length,
        }),
      );
    }
    subtitle.setText(parts.join(" · "));
    const actions = bar.createDiv({ cls: "ve-header-actions" });
    iconButton(actions, "refresh-cw", t("common.refresh"), () => {
      void this.refreshToolkits();
    });
  }

  private renderSetup(root: HTMLElement): void {
    const empty = root.createDiv({ cls: "ve-empty" });
    empty.createEl("p", { text: t("view.setupBody") });
    empty.createEl("p", { text: t("view.setupHint"), cls: "ve-hint" });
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
