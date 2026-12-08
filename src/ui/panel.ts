import {
  ItemView,
  Notice,
  setIcon,
  WorkspaceLeaf,
} from "obsidian";
import type {
  ComposioConnectedAccount,
  ComposioTool,
  ComposioToolkitStatus,
} from "../api/composio";
import { t } from "../i18n";
import { buildCatalogIndex, type CatalogEntry } from "../lib/catalog";
import { errorMessage } from "../lib/errors";
import type ComposioToolsPlugin from "../main";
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
  selectedAccount,
} from "./panel/connections";
import {
  collectArgs,
  connectFromDetail,
  copyResult,
  enableResultActions,
  execute,
  insertBlock,
  insertResult,
  paintConnectionBanner,
  renderDetail,
  renderField,
  setResultError,
  setResultText,
  useActiveNote,
} from "./panel/detail";
import { iconButton, type FieldInput } from "./panel/helpers";
import {
  appRank,
  paintTools,
  renderFunctionalGroup,
  renderToolKind,
  renderToolRow,
  renderTools,
} from "./panel/tools";

export const VIEW_TYPE = "composio-tools-view";

export class ComposioView extends ItemView {
  plugin: ComposioToolsPlugin;
  protected tools: ComposioTool[] = [];
  protected selectedSlug: string | null = null;
  protected detailOpen = false;
  protected search = "";
  protected listEl: HTMLElement | null = null;
  protected listStatusEl: HTMLElement | null = null;
  protected collapsedApps = new Set<string>();
  protected expandedKinds = new Set<string>();
  protected expandedFunctional = new Set<string>();
  protected formValues: Record<string, FieldInput> = {};
  protected resultEl: HTMLElement | null = null;
  protected resultActionsEl: HTMLElement | null = null;
  protected connectionEl: HTMLElement | null = null;
  protected lastResult: unknown = null;
  protected mode: "tools" | "connections" = "tools";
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
    return "Composio";
  }

  getIcon(): string {
    return "puzzle";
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
      if (this.mode === "tools" && !this.detailOpen && !this.search.trim()) void this.render();
    });
    await this.render();
    const hasKey = Boolean(this.plugin.settings.projectApiKey.trim());
    if (!this.tools.length && !this.plugin.toolsLoaded && hasKey) {
      await this.refresh();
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
    this.listEl = null;
    this.resultEl = null;
    this.resultActionsEl = null;
    this.connectionEl = null;
    this.connectionStatusEl = null;
    this.repaintConnections = null;

    this.renderHeader(root);

    if (!this.plugin.settings.projectApiKey.trim()) {
      this.renderSetup(root);
      return;
    }

    this.renderTabs(root);

    if (this.mode === "connections") {
      this.renderConnections(root);
      return;
    }
    if (this.detailOpen && this.selectedSlug) {
      this.renderDetail(root);
      return;
    }
    this.renderTools(root);
  }

  protected renderHeader(root: HTMLElement): void {
    const header = root.createDiv({ cls: "composio-header" });
    const title = header.createDiv({ cls: "composio-title" });
    const icon = title.createSpan({ cls: "composio-title-icon" });
    setIcon(icon, "puzzle");
    title.createSpan({ text: "Composio" });

    const actions = header.createDiv({ cls: "composio-header-actions" });
    iconButton(actions, "refresh-cw", t("common.refresh"), () => {
      if (this.mode === "connections") void this.refreshToolkits();
      else void this.refresh();
    });
    iconButton(actions, "settings", t("panel.openPluginSettings"), () => {
      this.plugin.openSettings();
    });

    const subtitle = root.createDiv({ cls: "composio-subtitle" });
    if (!this.plugin.settings.projectApiKey.trim()) {
      subtitle.setText(t("panel.subtitleUnconfigured"));
      return;
    }
    const project =
      this.plugin.settings.projectName ||
      this.plugin.settings.projectId ||
      t("panel.currentProject");
    const parts = [project, this.plugin.settings.userId];
    parts.push(
      this.plugin.toolsLoaded
        ? t("panel.toolsCount", { count: this.tools.length })
        : t("panel.toolsNotLoaded"),
    );
    subtitle.setText(parts.join(" · "));
  }

  protected renderSetup(root: HTMLElement): void {
    const empty = root.createDiv({ cls: "composio-empty" });
    empty.createEl("p", { text: t("panel.setupBody") });
    empty.createEl("p", { text: t("panel.setupHint"), cls: "composio-hint" });
    const button = empty.createEl("button", {
      text: t("panel.openSettings"),
      cls: "mod-cta",
    });
    button.onclick = () => this.plugin.openSettings();
  }

  protected renderTabs(root: HTMLElement): void {
    const tabs = root.createDiv({ cls: "composio-tabs" });

    const toolsTab = tabs.createEl("button", {
      cls: "composio-tab" + (this.mode === "tools" ? " is-active" : ""),
    });
    toolsTab.createSpan({ text: t("panel.tabTools") });
    if (this.tools.length > 0) {
      toolsTab.createSpan({ cls: "composio-tab-count", text: String(this.tools.length) });
    }
    toolsTab.onclick = () => {
      if (this.mode === "tools") return;
      this.mode = "tools";
      this.detailOpen = false;
      void this.render();
    };

    const connectionsTab = tabs.createEl("button", {
      cls: "composio-tab" + (this.mode === "connections" ? " is-active" : ""),
    });
    connectionsTab.createSpan({ text: t("panel.tabConnections") });
    if (this.toolkitsLoaded) {
      connectionsTab.createSpan({
        cls: "composio-tab-count",
        text: `${this.connectedCount()}/${this.toolkits.length}`,
      });
    }
    connectionsTab.onclick = () => {
      if (this.mode === "connections") return;
      this.mode = "connections";
      this.detailOpen = false;
      void this.render();
    };
  }

  protected async refresh(): Promise<void> {
    try {
      this.tools = await this.plugin.refreshTools(true);
      if (!this.tools.some((tool) => tool.slug === this.selectedSlug)) {
        this.selectedSlug = this.tools[0]?.slug ?? null;
        this.detailOpen = false;
      }
      this.toolkitsLoaded = false;
      this.remoteToolkits = [];
      this.remoteQuery = "";
      await this.render();
    } catch (error) {
      new Notice(t("common.composioNotice", { message: errorMessage(error) }));
    }
  }

  // Métodos delegados a módulos (cuerpos idénticos; `this` se preserva por asignación de campo).
  protected renderTools = renderTools;
  protected paintTools = paintTools;
  protected appRank = appRank;
  protected renderToolKind = renderToolKind;
  protected renderFunctionalGroup = renderFunctionalGroup;
  protected renderToolRow = renderToolRow;
  protected renderDetail = renderDetail;
  protected renderField = renderField;
  protected collectArgs = collectArgs;
  protected useActiveNote = useActiveNote;
  protected execute = execute;
  protected setResultText = setResultText;
  protected setResultError = setResultError;
  protected enableResultActions = enableResultActions;
  protected copyResult = copyResult;
  protected insertResult = insertResult;
  protected insertBlock = insertBlock;
  protected paintConnectionBanner = paintConnectionBanner;
  protected connectFromDetail = connectFromDetail;
  protected renderConnections = renderConnections;
  protected accountsFor = accountsFor;
  protected accountLabel = accountLabel;
  protected accountSelectionKey = accountSelectionKey;
  protected selectedAccount = selectedAccount;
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
