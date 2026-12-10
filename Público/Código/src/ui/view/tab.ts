import { ItemView, setIcon, WorkspaceLeaf } from "obsidian";
import type {
  ComposioConnectedAccount,
  ComposioTool,
  ComposioToolkitStatus,
} from "../../core/composio/client";
import { t } from "../../core/i18n";
import { buildCatalogIndex, type CatalogEntry } from "../../core/composio/catalog";
import { LEGACY_PANEL_VIEW_TYPE, PANEL_VIEW_TYPE } from "../../core/plugin-identity";
import type ComposioToolsPlugin from "../../main";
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

export const VIEW_TYPE = PANEL_VIEW_TYPE;
export { LEGACY_PANEL_VIEW_TYPE };

/** Icono propio de Vault Engine (bóveda + núcleo), registrado con addIcon en main.ts. */
export const VAULT_ENGINE_ICON = "vault-engine";
export const VAULT_ENGINE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M50 88 L14 68 V32 L50 12 L86 32 V68 Z"/><path d="M50 12 V50"/><path d="M14 68 L50 50 L86 68"/><path d="M50 38 L61 44.5 V57 L50 63.5 L39 57 V44.5 Z"/><circle cx="50" cy="50" r="4" fill="currentColor" stroke="none"/></svg>`;

export class ComposioView extends ItemView {
  plugin: ComposioToolsPlugin;
  protected tools: ComposioTool[] = [];
  protected toolkits: ComposioToolkitStatus[] = [];
  protected toolkitsLoaded = false;
  protected toolkitsLoading = false;
  protected toolkitSearch = "";
  protected toolkitFilter: "all" | "connected" = "all";
  protected visibleToolkits = 100;
  protected connectionStatusEl: HTMLElement | null = null;
  protected toolkitError = "";
  protected remoteToolkits: ComposioToolkitStatus[] = [];
  protected remoteQuery = "";
  protected remoteLoading = false;
  protected searchTimer: number | null = null;
  protected searchRequestId = 0;
  protected repaintConnections: (() => void) | null = null;
  protected connectedToolkits: ComposioToolkitStatus[] = [];
  protected connectedLoaded = false;
  protected connectedLoading = false;
  protected connectedError = "";
  protected accounts: ComposioConnectedAccount[] = [];
  protected connectionScope = "";
  protected accountsScope = "";
  protected accountsRequest?: { scope: string; promise: Promise<void> };
  protected readonly accountSelections = new Map<string, string>();
  protected readonly expandedToolkits = new Set<string>();
  protected unsubscribeToolkits: (() => void) | null = null;
  protected unsubscribeTools: (() => void) | null = null;
  protected catalog = new Map<string, CatalogEntry>();

  constructor(leaf: WorkspaceLeaf, plugin: ComposioToolsPlugin) {
    super(leaf);
    this.plugin = plugin;
  }

  getViewType(): string {
    return VIEW_TYPE;
  }

  getDisplayText(): string {
    return "Vault Engine";
  }

  getIcon(): string {
    return VAULT_ENGINE_ICON;
  }

  async onOpen(): Promise<void> {
    this.tools = this.plugin.tools;
    this.catalog = await buildCatalogIndex(this.app);
    this.connectionScope = this.plugin.client.accountScope;
    if (this.plugin.toolkitsLoaded) {
      this.toolkits = this.plugin.toolkits;
      this.toolkitsLoaded = true;
    }
    this.unsubscribeToolkits = this.plugin.onToolkitsChanged(() => {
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
      if (this.plugin.toolsLoaded) this.tools = this.plugin.tools;
      this.repaintConnections?.();
    });
    await this.render();
    const hasKey = Boolean(this.plugin.settings.projectApiKey.trim());
    if (hasKey && !this.plugin.toolsLoaded) {
      void this.plugin.refreshToolsSilently();
    } else if (hasKey && this.plugin.toolsStale) {
      void this.plugin.refreshToolsSilently();
    }
  }

  async onClose(): Promise<void> {
    this.unsubscribeToolkits?.();
    this.unsubscribeToolkits = null;
    this.unsubscribeTools?.();
    this.unsubscribeTools = null;
  }

  protected async render(): Promise<void> {
    const root = this.contentEl;
    root.empty();
    root.addClass("composio-view");
    this.connectionStatusEl = null;
    this.repaintConnections = null;

    this.renderHeader(root);

    if (!this.plugin.settings.projectApiKey.trim()) {
      this.renderSetup(root);
      return;
    }

    this.renderConnections(root);
  }

  protected renderHeader(root: HTMLElement): void {
    const header = root.createDiv({ cls: "composio-header" });
    const title = header.createDiv({ cls: "composio-title" });
    const icon = title.createSpan({ cls: "composio-title-icon" });
    setIcon(icon, VAULT_ENGINE_ICON);
    title.createSpan({ text: "Composio" });

    const actions = header.createDiv({ cls: "composio-header-actions" });
    iconButton(actions, "refresh-cw", t("common.refresh"), () => {
      void this.refreshToolkits();
    });
    iconButton(actions, "settings", t("view.openPluginSettings"), () => {
      this.plugin.openSettings();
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

  protected renderSetup(root: HTMLElement): void {
    const empty = root.createDiv({ cls: "composio-empty" });
    empty.createEl("p", { text: t("view.setupBody") });
    empty.createEl("p", { text: t("view.setupHint"), cls: "composio-hint" });
    const button = empty.createEl("button", {
      text: t("view.openSettings"),
      cls: "mod-cta",
    });
    button.onclick = () => this.plugin.openSettings();
  }

  // Métodos delegados a connections.ts
  protected renderConnections = renderConnections;
  protected accountsFor = accountsFor;
  protected accountLabel = accountLabel;
  protected accountSelectionKey = accountSelectionKey;
  protected ensureAccounts = ensureAccounts;
  protected connectedCount = connectedCount;
  protected isConnected = isConnected;
  protected renderToolkit = renderToolkit;
  protected connectToolkit = connectToolkit;
  protected scheduleRemoteSearch = scheduleRemoteSearch;
  protected ensureConnectedToolkits = ensureConnectedToolkits;
  protected ensureToolkits = ensureToolkits;
  protected refreshToolkits = refreshToolkits;
}
