import {
  getLanguage,
  Notice,
  Plugin,
  WorkspaceLeaf,
} from "obsidian";
import { ComposioClient } from "./integrations/others/composio/client";
import type {
  ComposioConnectedAccount,
  ComposioExecutionResult,
  ComposioTool,
  ComposioToolkitStatus,
} from "./integrations/others/composio/client";
import type { VaultEngineSettings } from "./core/plugin-settings";
import { createFrame } from "./modules/documents/frames/base/factory";
import { setLanguageProvider, t } from "./core/i18n";
import { OnboardingModal } from "./ui/onboarding";
import { RecommendedPluginsModal } from "./ui/recommended-plugins";
import { openExecutionLogModal } from "./ui/execution-log-modal";
import { ExecutionLog } from "./integrations/others/composio/execution/execution-log";
import {
  CONNECTION_POLL_INTERVAL_MS,
  CONNECTION_WAIT_TIMEOUT_MS,
  MEMORY_CACHE_TTL_MS,
} from "./core/runtime/time/limits";
import { isComposioLink, openInBrowser } from "./core/runtime/open-external";
import { getAppSecretStore, type SecretStore } from "./core/security/keys/secrets";
import { sleep } from "./core/runtime/time/timing";
import {
  clearCaches,
  getCacheInfo,
  invalidateToolkits,
  invalidateTools,
  loadToolkitsCache,
  loadToolsCache,
  persistToolkits,
  persistTools,
} from "./host/catalog-cache";
import { loadToolkits, refreshTools, refreshToolsSilently } from "./host/catalog-refresh";
import { allowImageHost, mountExternalImage } from "./host/external-images";
import { renderInline } from "./modules/documents/inline-render";
import { disconnectAllLocal } from "./host/disconnect-all";
import { loadSettings, saveSettings, setProjectApiKey } from "./host/settings-io";
import { ensureLeafHeader } from "./core/runtime/leaf-header";
import {
  DETAILS_VIEW_TYPE,
  LEGACY_DETAILS_VIEW_TYPE,
  isWorkflowGraphPath,
  isWorkflowSourceExtension,
  registerWorkflowTriggers,
  registerLogicalWorkflowCommands,
  registerWorkflowCommands,
  registerWorkflowEditor,
  shouldShowDetails,
  WORKFLOW_EDITOR_VIEW,
  WorkflowCard,
  WorkflowController,
  WorkflowFileView,
  WorkflowDetailsView,
  type NodeEditor,
  type NodeSelection,
} from "./modules/workflows";
import {
  WORKPAGE_VIEW_TYPE,
  WorkpageView,
  workpageFileExtensions,
} from "./modules/workpages/view";
import { removeEditingToolbarMenu, syncEditingToolbar } from "./integrations/obsidian/editing-toolbar";
import { syncProjectVaultIcons } from "./integrations/obsidian/iconic";
import type { ProjectVaultSnapshot } from "./modules/vault-system";
import { migrateLegacyPluginData } from "./host/migrate-legacy-plugin-data";
import { registerPluginCommands } from "./host/register-plugin-commands";
import { registerUiChrome } from "./host/register-ui-chrome";
import { registerVaultSystemHost } from "./host/register-vault-system";
import {
  LEGACY_PANEL_VIEW_TYPE,
  PANEL_VIEW_TYPE,
} from "./core/plugin-identity";
import { VaultEngineSettingTab } from "./ui/settings/tab";

export default class VaultEnginePlugin extends Plugin {
  settings: VaultEngineSettings;
  client: ComposioClient;
  executionLog = new ExecutionLog();
  /** Snapshot Vault System si la raíz abierta es un Project Vault. */
  projectVault: ProjectVaultSnapshot | null = null;
  workflows: WorkflowController;
  tools: ComposioTool[] = [];
  toolsLoaded = false;
  toolsAt = 0;
  private toolListeners = new Set<() => void>();
  toolkits: ComposioToolkitStatus[] = [];
  toolkitsLoaded = false;
  toolkitsAt = 0;
  private toolkitListeners = new Set<() => void>();
  private blockCache = new Map<
    string,
    { result: ComposioExecutionResult; at: number }
  >();
  private blockValues = new Map<string, string>();
  /** Workflow que se enseñó en el panel Details al abrirlo. */
  private detailsPath?: string;
  private lastDetailsWorkflow?: string;
  private detailsOpening?: Promise<WorkspaceLeaf | undefined>;
  private readonly detailsDrafts = new Map<string, NodeEditor>();
  /** Workflows cuya pestaña Details cerró el usuario en esta sesión. */
  private readonly detailsDismissed = new Set<string>();

  // Implementaciones en `src/plugin/`: funciones con `this: VaultEnginePlugin`.
  loadSettings = loadSettings;
  saveSettings = saveSettings;
  setProjectApiKey = setProjectApiKey;
  renderInline = renderInline;
  allowImageHost = allowImageHost;
  mountExternalImage = mountExternalImage;
  loadToolsCache = loadToolsCache;
  persistTools = persistTools;
  invalidateTools = invalidateTools;
  loadToolkitsCache = loadToolkitsCache;
  persistToolkits = persistToolkits;
  invalidateToolkits = invalidateToolkits;
  refreshTools = refreshTools;
  refreshToolsSilently = refreshToolsSilently;
  loadToolkits = loadToolkits;
  getCacheInfo = getCacheInfo;
  clearCaches = clearCaches;
  disconnectAllLocal = disconnectAllLocal;

  async onload(): Promise<void> {
    setLanguageProvider(getLanguage);
    await migrateLegacyPluginData(this);
    await this.loadSettings();
    this.client = new ComposioClient(
      () => this.settings,
      () => this.saveSettings(),
    );
    this.client.executionLog = this.executionLog;
    this.workflows = new WorkflowController(this);
    await this.loadToolkitsCache();
    await this.loadToolsCache();

    // P127: el panel de tools vive en Ajustes; se detachan leaves huérfanas.
    this.app.workspace.onLayoutReady(() => this.detachLegacyToolLeaves());
    // P247: el panel Details cambió de id; las pestañas guardadas con el anterior pasan al nuevo.
    this.app.workspace.onLayoutReady(() => { void this.migrateLegacyDetailsLeaves(); });
    this.registerView(DETAILS_VIEW_TYPE, (leaf) => new WorkflowDetailsView(leaf, this, this.detailsDrafts));
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => {
      void this.autoShowDetails();
    }));
    // Si el usuario cierra la pestaña, no se vuelve a abrir sola para ese workflow.
    this.registerEvent(this.app.workspace.on("layout-change", () => {
      if (this.detailsPath && !this.hasDetails()) {
        this.detailsDismissed.add(this.detailsPath);
      }
    }));
    registerWorkflowEditor(this);
    this.registerView(WORKPAGE_VIEW_TYPE, (leaf) => new WorkpageView(leaf, this));
    this.registerExtensions(workpageFileExtensions(), WORKPAGE_VIEW_TYPE);
    // P194: pestañas restauradas antes de registrar la vista recuperan el título.
    this.app.workspace.onLayoutReady(() => {
      const refreshHeaders = () => {
        for (const leaf of this.app.workspace.getLeavesOfType(WORKPAGE_VIEW_TYPE)) {
          void ensureLeafHeader(leaf);
        }
      };
      refreshHeaders();
      window.setTimeout(refreshHeaders, 500);
      window.setTimeout(refreshHeaders, 1500);
    });
    this.addSettingTab(new VaultEngineSettingTab(this.app, this));

    this.registerMarkdownCodeBlockProcessor("composio", (source, el, ctx) => {
      const child = createFrame(el, this, ctx, source);
      ctx.addChild(child);
    });
    // Legado `composio-workflow` + nuevo `ve-workflow`.
    this.registerMarkdownCodeBlockProcessor("composio-workflow", (source, el, ctx) => {
      ctx.addChild(new WorkflowCard(el, this, ctx, source));
    });
    this.registerMarkdownCodeBlockProcessor("ve-workflow", (source, el, ctx) => {
      ctx.addChild(new WorkflowCard(el, this, ctx, source));
    });
    registerWorkflowCommands(this);
    registerWorkflowTriggers(this);
    registerLogicalWorkflowCommands(this);
    registerVaultSystemHost(this);
    registerPluginCommands(this);
    registerUiChrome(this);

    this.app.workspace.onLayoutReady(() => {
      if (this.settings.integrations["editing-toolbar"] === true) {
        void syncEditingToolbar(this.app);
      }
      if (this.projectVault) {
        syncProjectVaultIcons(this.app, this.settings);
      }
      const hasKey = Boolean(this.settings.projectApiKey.trim());
      const showOnboarding =
        !hasKey && !this.settings.onboardingDone && !this.settings.onboardingSkipped;
      if (showOnboarding) {
        this.openOnboarding();
        return;
      }
      if (!this.settings.pluginsPrompted) {
        this.promptRecommendedPlugins();
      }
      if (!hasKey) {
        new Notice(t("main.configureKey"), 6000);
      }
    });
  }

  onunload(): void {
    void removeEditingToolbarMenu(this.app);
  }

  /** API pública para lanzar un evento custom desde otro plugin o script. */
  triggerEvent(name: string, params: Record<string, unknown> = {}) {
    return this.workflows.triggerEvent(name, params);
  }

  /** Abre Ajustes → Herramientas (antes abría el panel del sidebar). */
  openToolsSettings(): void {
    this.openSettingsSection("tools");
  }

  /**
   * Detach de leaves del panel lateral pre-P127 (`vault-engine-view` /
   * `composio-tools-view`). Se mantiene: workspaces antiguos pueden arrastrar
   * esas pestañas en workspace.json indefinidamente.
   */
  private async migrateLegacyDetailsLeaves(): Promise<void> {
    const legacy = this.app.workspace.getLeavesOfType(LEGACY_DETAILS_VIEW_TYPE);
    if (!legacy.length) return;
    const [first, ...rest] = legacy;
    for (const leaf of rest) leaf.detach();
    await first.setViewState({ type: DETAILS_VIEW_TYPE, active: false });
  }

  private detachLegacyToolLeaves(): void {
    for (const type of [PANEL_VIEW_TYPE, LEGACY_PANEL_VIEW_TYPE]) {
      for (const leaf of this.app.workspace.getLeavesOfType(type)) {
        leaf.detach();
      }
    }
  }

  async showWorkflowDetails(path?: string, nodeId?: string): Promise<void> {
    const file = this.app.workspace.getActiveFile();
    const target = path ?? (file && isWorkflowSourceExtension(file.extension) ? file.path : undefined);
    const leaf = await this.quietDetailsLeaf();
    if (!leaf) return;
    const view = await this.detailsView(leaf);
    if (target) {
      this.detailsPath = target;
      this.detailsDismissed.delete(target);
      if (nodeId) this.selectWorkflowNode(target, nodeId);
    }
    if (view) await view.setTarget(target, nodeId);
    await this.app.workspace.revealLeaf(leaf);
  }

  /**
   * Vista del panel Details de esa hoja. Obsidian restaura las vistas del lateral
   * de forma diferida: hasta que se carga, `leaf.view` no es la del panel Details.
   */
  private async detailsView(leaf: WorkspaceLeaf): Promise<WorkflowDetailsView | undefined> {
    if (!(leaf.view instanceof WorkflowDetailsView)) {
      await leaf.setViewState({ type: DETAILS_VIEW_TYPE, active: false });
    }
    return leaf.view instanceof WorkflowDetailsView ? leaf.view : undefined;
  }

  private hasDetails(): boolean {
    return this.app.workspace.getLeavesOfType(DETAILS_VIEW_TYPE).length > 0;
  }

  /**
   * Pestaña del panel Details en el sidebar derecho, sin activarla. Reutiliza la
   * que ya existe y nunca reemplaza la pestaña del panel de Composio.
   */
  private async quietDetailsLeaf(): Promise<WorkspaceLeaf | undefined> {
    const existing: WorkspaceLeaf | undefined =
      this.app.workspace.getLeavesOfType(DETAILS_VIEW_TYPE)[0];
    if (existing) {
      await this.detailsView(existing);
      return existing;
    }
    if (this.detailsOpening) return this.detailsOpening;
    const opening = async () => {
      const right = this.app.workspace.getRightLeaf(false);
      const free = right?.view.getViewType() === "empty" ? right : undefined;
      const leaf = free ?? this.app.workspace.getRightLeaf(true) ?? undefined;
      if (!leaf) return;
      await leaf.setViewState({ type: DETAILS_VIEW_TYPE, active: false });
      return leaf;
    };
    this.detailsOpening = opening();
    try { return await this.detailsOpening; }
    finally { this.detailsOpening = undefined; }
  }

  /** Enseña el workflow en el panel Details sin quitar el foco al editor. */
  private async showDetails(path: string): Promise<void> {
    const leaf = await this.quietDetailsLeaf();
    if (!leaf) return;
    if (this.app.workspace.getActiveFile()?.path !== path) return;
    this.detailsPath = path;
    this.detailsDismissed.delete(path);
    const view = await this.detailsView(leaf);
    if (view) await view.setTarget(path);
    if (this.detailsPath !== path) return;
    const split = this.app.workspace.rightSplit;
    if (split?.collapsed) split.expand();
    // Enseña la pestaña sin mover el foco del teclado fuera del editor.
    this.app.workspace.setActiveLeaf(leaf, { focus: false });
  }

  /** Abre un workflow: enseña su pestaña, sin abrir ventanas ni pestañas de más. */
  private async autoShowDetails(): Promise<void> {
    const file = this.app.workspace.getActiveFile();
    // Fuera de un workflow no hay nada que inspeccionar: el panel se retira.
    if (file && !isWorkflowGraphPath(file.path)) {
      this.hideDetails();
      return;
    }
    if (file && file.path !== this.lastDetailsWorkflow) {
      this.lastDetailsWorkflow = file.path;
      this.detailsDismissed.clear();
    }
    const open = this.hasDetails();
    if (!open && !this.detailsOpening && file?.path === this.detailsPath) {
      this.workflowDetailsClosed(this.detailsPath);
    }
    const show = shouldShowDetails({
      enabled: this.settings.detailsOnOpen !== false,
      path: file?.path,
      current: this.detailsPath,
      open,
      dismissed: this.detailsDismissed,
    });
    if (show && file) await this.showDetails(file.path);
  }

  /** Retira la pestaña Details; no cuenta como cierre del usuario. */
  private hideDetails(): void {
    const leaf = this.app.workspace.getLeavesOfType(DETAILS_VIEW_TYPE)[0];
    if (!leaf) return;
    this.detailsPath = undefined;
    leaf.detach();
  }

  workflowDetailsClosed(path?: string): void {
    if (path && this.detailsPath === path) this.detailsDismissed.add(path);
  }

  /** Elige el nodo en el workflow abierto, desde la lista del panel Details. */
  selectWorkflowNode(path: string, nodeId: string): boolean {
    return this.workflowEditor(path)?.selectNode(nodeId) ?? false;
  }

  workflowEditor(path: string): WorkflowFileView | undefined {
    const recent = this.app.workspace.getMostRecentLeaf()?.view;
    if (recent instanceof WorkflowFileView && recent.file?.path === path) return recent;
    const editors = this.app.workspace.getLeavesOfType(WORKFLOW_EDITOR_VIEW)
      .map((item) => item.view)
      .filter((view): view is WorkflowFileView => view instanceof WorkflowFileView && view.file?.path === path);
    return editors.find((view) => view.detailsSession()) ?? editors[0];
  }

  /** Nodo elegido en el panel Details, para restaurarlo al reabrir el editor. */
  detailsSelection(path: string): string | undefined {
    if (this.detailsPath !== path) return undefined;
    const leaf = this.app.workspace.getLeavesOfType(DETAILS_VIEW_TYPE)[0];
    return leaf?.view instanceof WorkflowDetailsView ? leaf.view.selectedNode() : undefined;
  }

  /** Nodo elegido en el editor: el panel Details cambia a ese nodo, o al workflow. */
  async followWorkflowSelection(selection: NodeSelection): Promise<void> {
    await this.refreshWorkflowDetails(selection.path, selection.nodeId ?? null);
  }

  async refreshWorkflowDetails(path: string, nodeId?: string | null): Promise<void> {
    if (this.detailsPath !== path) return;
    const leaf = this.app.workspace.getLeavesOfType(DETAILS_VIEW_TYPE)[0];
    if (!leaf) return;
    const view = await this.detailsView(leaf);
    if (view && this.detailsPath === path) await view.setTarget(path, nodeId);
  }

  get toolsUpdatedAt(): number {
    return this.toolsAt;
  }

  get toolsStale(): boolean {
    return this.toolsLoaded && Date.now() - this.toolsAt > MEMORY_CACHE_TTL_MS;
  }

  onToolsChanged(listener: () => void): () => void {
    this.toolListeners.add(listener);
    return () => this.toolListeners.delete(listener);
  }

  notifyToolsChanged(): void {
    for (const listener of this.toolListeners) listener();
  }

  get toolkitsUpdatedAt(): number {
    return this.toolkitsAt;
  }

  /** Apps conectadas según el servidor, sin depender del catálogo cacheado. */
  async listConnectedToolkits(): Promise<ComposioToolkitStatus[]> {
    return this.client.listToolkits(undefined, true);
  }

  /** Cuentas conectadas: un toolkit puede tener varias cuentas a la vez. */
  async listConnectedAccounts(): Promise<ComposioConnectedAccount[]> {
    return this.client.listConnectedAccounts();
  }

  onToolkitsChanged(listener: () => void): () => void {
    this.toolkitListeners.add(listener);
    return () => this.toolkitListeners.delete(listener);
  }

  notifyToolkitsChanged(): void {
    for (const listener of this.toolkitListeners) listener();
  }

  /** Búsqueda en el catálogo completo, más allá de las apps ya cargadas. */
  async searchToolkits(query: string): Promise<ComposioToolkitStatus[]> {
    return this.client.listToolkits(query);
  }

  async startToolkitConnection(toolkit: string): Promise<string> {
    const scope = this.client.accountScope;
    const link = await this.client.connectToolkit(toolkit);
    if (scope !== this.client.accountScope) throw new Error(t("block.connectionChanged"));
    if (!isComposioLink(link.redirect_url)) {
      throw new Error(t("main.badConnectLink"));
    }
    openInBrowser(link.redirect_url);
    return link.connected_account_id;
  }

  /** Añade el toolkit conectado a la lista de Ajustes para que sus tools se carguen. */
  async includeToolkit(toolkit: string): Promise<void> {
    const slug = toolkit.trim().toLowerCase();
    if (!slug) return;
    const list = this.settings.toolkits
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean);
    if (list.includes(slug)) return;
    list.push(slug);
    this.settings.toolkits = list.join(",");
    this.invalidateTools();
    await this.saveSettings();
  }

  async waitForConnection(
    accountId: string,
    timeoutMs = CONNECTION_WAIT_TIMEOUT_MS,
  ): Promise<string> {
    const scope = this.client.accountScope;
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      await sleep(CONNECTION_POLL_INTERVAL_MS);
      if (this.client.accountScope !== scope) throw new Error(t("block.connectionChanged"));
      try {
        const account = await this.client.getConnectedAccount(accountId);
        if (this.client.accountScope !== scope) continue;
        if (account.status === "ACTIVE") {
          this.clearBlockCache();
          return "ACTIVE";
        }
        if (["FAILED", "EXPIRED", "INACTIVE", "REVOKED"].includes(account.status ?? "")) {
          return account.status ?? "UNKNOWN";
        }
      } catch {
        // Sigue esperando mientras la cuenta se crea.
      }
    }
    return "PENDING";
  }

  openSettings(): void {
    this.openSettingsSection();
  }

  /**
   * Abre la pestaña de Ajustes del plugin y navega a una sección. Acepta rutas
   * anidadas con `/` (`integrations/composio`, `general/vaults`, …).
   */
  openSettingsSection(section?: string): void {
    // Legado P186: estas páginas ahora cuelgan de Integraciones → Composio.
    const aliases: Record<string, string> = {
      status: "integrations/composio/status",
      connection: "integrations/composio/connection",
      catalog: "integrations/composio/catalog",
      tools: "integrations/composio/tools",
      // Legado P234: Avanzado y Obsidian se fundieron en Conexión y General.
      advanced: "integrations/composio/connection",
      "obsidian-core": "general",
      "integrations/obsidian-core": "general",
    };
    const resolved = section ? (aliases[section] ?? section) : section;
    const path = resolved ? resolved.split("/").filter(Boolean) : [];
    if (path.length) {
      this.settings.settingsSection = path[0];
      void this.saveSettings();
    }
    const setting = (this.app as unknown as {
      setting?: {
        open(): void;
        openTabById(id: string): void;
        openPagePath?: (tabId: string, path: string[]) => void;
        getNavigableSettingItems?: () => HTMLElement[];
      };
    }).setting;
    if (!setting) {
      new Notice(t("main.openSettingsManually"));
      return;
    }
    setting.open();
    setting.openTabById(this.manifest.id);
    if (!path.length) return;

    const sectionLabel = (id: string): string => {
      switch (id) {
        case "status":
        case "composio-status":
          return t("settings.section.status");
        case "connection":
        case "composio-connection":
          return t("settings.section.connection");
        case "catalog":
        case "composio-catalog":
          return t("settings.section.catalog");
        case "security":
          return t("settings.section.security");
        case "integrations":
          return t("settings.section.integrations");
        case "tools":
        case "composio-tools":
          return t("settings.section.tools");
        case "general":
          return t("settings.section.general");
        case "vaults":
          return t("settings.vaults.title");
        case "composio":
          return t("settings.integrations.composio");
        case "plugins":
          return t("settings.integrations.plugins");
        default: {
          const _exhaustive: never = id as never;
          return String(_exhaustive);
        }
      }
    };

    window.setTimeout(() => {
      try {
        setting.openPagePath?.(this.manifest.id, path);
      } catch {
        /* API interna variable entre builds */
      }
      const label = sectionLabel(path[path.length - 1]);
      const target = (setting.getNavigableSettingItems?.() ?? []).find((el) => {
        const name = el.querySelector(".setting-item-name")?.textContent?.trim() ?? "";
        return name === label;
      });
      if (!target) return;
      target.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
      target.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
      target.click();
    }, 50);
  }

  openOnboarding(): void {
    new OnboardingModal(this).open();
  }

  /** Abre el consentimiento de plugins recomendados; con `force` desde el comando. */
  promptRecommendedPlugins(force = false): void {
    if (!force && this.settings.pluginsPrompted) return;
    new RecommendedPluginsModal(this).open();
  }

  openExecutionLog(): void {
    openExecutionLogModal(this);
  }

  clearExecutionLog(): void {
    this.executionLog.clear();
  }

  /** Almacén de secretos; en tests se puede sustituir. */
  secretStore(): SecretStore | null {
    return getAppSecretStore(this.app);
  }

  blockCacheKey(toolSlug: string, args: Record<string, unknown>, account?: string): string {
    return JSON.stringify([this.client.accountScope, toolSlug, account ?? "", args]);
  }

  getCachedBlock(
    key: string,
    ttlSeconds?: number,
  ): { result: ComposioExecutionResult; at: number } | null {
    const entry = this.blockCache.get(key);
    if (!entry) return null;
    const ttl = ttlSeconds ?? this.settings.blockCacheTtl;
    if (ttl > 0 && Date.now() - entry.at > ttl * 1000) return null;
    return entry;
  }

  setCachedBlock(key: string, result: ComposioExecutionResult): void {
    this.blockCache.set(key, { result, at: Date.now() });
  }

  clearBlockCache(): void {
    this.blockCache.clear();
    this.blockValues.clear();
    this.workflows?.refreshContext();
  }

  getBlockValue(key: string): string | undefined {
    return this.blockValues.get(key);
  }

  setBlockValue(key: string, value: string): void {
    this.blockValues.set(key, value);
  }
}
