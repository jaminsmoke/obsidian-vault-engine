import {
  addIcon,
  getLanguage,
  MarkdownView,
  Notice,
  parseYaml,
  Plugin,
  TextFileView,
  WorkspaceLeaf,
} from "obsidian";
import { ComposioClient } from "./integrations/others/composio/client";
import type {
  ComposioConnectedAccount,
  ComposioExecutionResult,
  ComposioSettings,
  ComposioTool,
  ComposioToolkitStatus,
} from "./integrations/others/composio/client";
import { createComposioFrame } from "./modules/documents/frames/base/factory";
import { setLanguageProvider, t } from "./core/i18n";
import { createInlineEditorExtension } from "./modules/documents/frames/inline-editor";
import { ConnectModal } from "./ui/modals";
import { OnboardingModal } from "./ui/onboarding";
import { RecommendedPluginsModal } from "./ui/recommended-plugins";
import { ExecutionLogModal } from "./ui/execution-log-modal";
import { ExecutionLog } from "./integrations/others/composio/execution/execution-log";
import { isInsertTarget } from "./modules/documents/insertion/insert-target";
import { errorMessage } from "./core/runtime/errors";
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
import { registerInlinePostProcessor, renderInline } from "./modules/documents/inline-render";
import { disconnectAllLocal } from "./host/disconnect-all";
import { loadSettings, saveSettings, setProjectApiKey } from "./host/settings-io";
import { registerWorkflowCommands } from "./modules/workspaces/workflows/canvas/commands";
import { registerWorkflowEditor, WORKFLOW_EDITOR_VIEW, WorkflowFileView } from "./modules/workspaces/workflows/editor/view";
import { WorkflowController } from "./modules/workspaces/workflows/engine/controller";
import { WorkflowCard } from "./modules/workspaces/workflows/ui/card/card";
import { INSPECTOR_VIEW_TYPE, WorkflowInspectorView } from "./modules/workspaces/workflows/ui/inspector/inspector";
import type { NodeEditor } from "./modules/workspaces/workflows/ui/inspector/node-editor";
import { isWorkflowGraphPath, shouldShowInspector } from "./modules/workspaces/workflows/ui/inspector/open-policy";
import { getCanvasSurface } from "./modules/workspaces/workflows/canvas/native";
import {
  selectWorkflowNode as selectWorkflowNodeInCanvas,
  watchCanvasSelection,
  type NodeSelection,
} from "./modules/workspaces/workflows/canvas/selection";
import { isWorkflowSourceExtension } from "./modules/workspaces/workflows/document/format";
import {
  WORKPAGE_VIEW_TYPE,
  WorkpageView,
  workpageFileExtensions,
} from "./modules/workspaces/workpages/view";
import { registerWorkspaceCommands } from "./modules/workspaces/packages/ui/commands";
import { registerWorkspaceExplorer } from "./modules/workspaces/packages/ui/explorer";
import { promptInsertFrame } from "./modules/documents/insertion/insert-frame-picker";
import { FRAME_COMMANDS } from "./modules/documents/insertion/frame-commands";
import { removeEditingToolbarMenu, syncEditingToolbar } from "./integrations/obsidian/editing-toolbar";
import { syncProjectVaultIcons } from "./integrations/obsidian/iconic";
import { promptCustomEvent } from "./modules/workspaces/workflows/ui/custom-event";
import {
  applyProjectVaultHygiene,
  discoverProjectVaultFromAppAsync,
  openInitProjectVaultModal,
  PROJECT_VAULT_PROTOCOL_NAME,
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
  registerProjectVaultInitOffer,
  type ProjectVaultSnapshot,
} from "./modules/vault-system";
import { migrateLegacyPluginData } from "./host/migrate-legacy-plugin-data";
import {
  LEGACY_PANEL_VIEW_TYPE,
  PANEL_VIEW_TYPE,
  VAULT_ENGINE_ICON,
  VAULT_ENGINE_ICON_SVG,
} from "./core/plugin-identity";
import { ComposioSettingTab } from "./ui/settings/tab";

export default class ComposioToolsPlugin extends Plugin {
  settings: ComposioSettings;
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
  /** Workflow que se enseñó en el inspector al abrirlo. */
  private inspectorPath?: string;
  private lastInspectedWorkflow?: string;
  private inspectorOpening?: Promise<WorkspaceLeaf | undefined>;
  private readonly inspectorDrafts = new Map<string, NodeEditor>();
  /** Workflows cuya pestaña del inspector cerró el usuario en esta sesión. */
  private readonly inspectorDismissed = new Set<string>();
  /** Canvas cuya selección se está siguiendo, para restaurarlo al salir. */
  private canvasWatch?: { leaf: WorkspaceLeaf; off: () => void };

  // Implementaciones en `src/plugin/`: funciones con `this: ComposioToolsPlugin`.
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
    this.registerView(INSPECTOR_VIEW_TYPE, (leaf) => new WorkflowInspectorView(leaf, this, this.inspectorDrafts));
    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => {
      void this.autoShowInspector(leaf);
    }));
    // Si el usuario cierra la pestaña, no se vuelve a abrir sola para ese workflow.
    this.registerEvent(this.app.workspace.on("layout-change", () => {
      if (this.inspectorPath && !this.hasInspector()) {
        this.inspectorDismissed.add(this.inspectorPath);
      }
    }));
    registerWorkflowEditor(this);
    this.registerView(WORKPAGE_VIEW_TYPE, (leaf) => new WorkpageView(leaf, this));
    this.registerExtensions(workpageFileExtensions(), WORKPAGE_VIEW_TYPE);
    this.addSettingTab(new ComposioSettingTab(this.app, this));

    this.registerMarkdownCodeBlockProcessor("composio", (source, el, ctx) => {
      const child = createComposioFrame(el, this, ctx, source);
      ctx.addChild(child);
    });
    this.registerMarkdownCodeBlockProcessor("composio-workflow", (source, el, ctx) => {
      ctx.addChild(new WorkflowCard(el, this, ctx, source));
    });
    registerWorkflowCommands(this);
    registerWorkspaceCommands(this);
    registerWorkspaceExplorer(this);
    registerProjectVaultExplorer(this);
    registerProjectVaultInitOffer(this);

    void discoverProjectVaultFromAppAsync(this.app).then((snapshot) => {
      this.projectVault = snapshot;
      refreshProjectVaultExplorer();
      if (!snapshot) return;
      applyProjectVaultHygiene(this.app);
      syncProjectVaultIcons(this.app, this.settings);
      this.registerEvent(
        this.app.metadataCache.on("resolved", () => {
          if (this.projectVault) applyProjectVaultHygiene(this.app, { syncFilters: false });
        }),
      );
    });

    this.registerEditorExtension(createInlineEditorExtension(this));
    registerInlinePostProcessor(this);

    addIcon(VAULT_ENGINE_ICON, VAULT_ENGINE_ICON_SVG);
    this.addRibbonIcon(VAULT_ENGINE_ICON, "Vault Engine", () => {
      this.openToolsSettings();
    });

    const status = this.addStatusBarItem();
    status.setText("Vault Engine");
    status.addClass("mod-clickable");
    status.onClickEvent(() => {
      this.openToolsSettings();
    });

    this.addCommand({
      id: "open-view",
      name: t("cmd.openView"),
      callback: () => {
        this.openToolsSettings();
      },
    });

    this.addCommand({
      id: "init-project-vault",
      name: t("cmd.initProjectVault"),
      callback: () => {
        if (
          this.projectVault ||
          this.app.vault.getAbstractFileByPath(PROJECT_VAULT_PROTOCOL_NAME)
        ) {
          new Notice(t("vs.init.already"));
          return;
        }
        openInitProjectVaultModal(this);
      },
    });

    const canInsertFrame = (): boolean => {
      const view = this.app.workspace.getActiveViewOfType(MarkdownView);
      return !!view?.file &&
        isInsertTarget({
          viewType: view.getViewType(),
          fileExtension: view.file.extension,
          mode: view.getMode(),
        });
    };
    const addFrameCommand = (id: string, name: string, type?: string): void => {
      this.addCommand({
        id,
        name,
        checkCallback: (checking) => {
          if (!canInsertFrame()) return false;
          if (!checking) void promptInsertFrame(this, type);
          return true;
        },
      });
    };
    addFrameCommand("insert-frame", t("cmd.insertFrame"));
    for (const command of FRAME_COMMANDS) {
      addFrameCommand(
        `insert-frame-${command.type}`,
        t("cmd.insertFrameType", { type: t(command.nameKey) }),
        command.type,
      );
    }

    this.addCommand({
      id: "trigger-event",
      name: t("cmd.triggerEvent"),
      callback: () => {
        void promptCustomEvent(this);
      },
    });

    this.addCommand({
      id: "refresh-tools",
      name: t("cmd.refreshTools"),
      callback: () => {
        void this.refreshTools(true).catch((error) => {
          new Notice(t("common.composioNotice", { message: errorMessage(error) }));
        });
      },
    });

    this.addCommand({
      id: "connect-toolkit",
      name: t("modal.connect.title"),
      callback: () => new ConnectModal(this.app, this).open(),
    });

    this.addCommand({
      id: "open-settings",
      name: t("cmd.openSettings"),
      callback: () => this.openSettings(),
    });

    this.addCommand({
      id: "open-onboarding",
      name: t("cmd.openOnboarding"),
      callback: () => this.openOnboarding(),
    });

    this.addCommand({
      id: "review-integrations",
      name: t("integrations.command"),
      callback: () => this.promptRecommendedPlugins(true),
    });

    this.addCommand({
      id: "open-execution-log",
      name: t("cmd.openExecutionLog"),
      callback: () => this.openExecutionLog(),
    });

    this.addCommand({
      id: "inspect-workflow",
      name: t("cmd.inspectWorkflow"),
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || !isWorkflowSourceExtension(file.extension)) return false;
        if (!checking) void this.inspectWorkflow(file.path);
        return true;
      },
    });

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
    this.canvasWatch?.off();
    this.canvasWatch = undefined;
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

  /** @deprecated Usar {@link openToolsSettings}. */
  async activateView(): Promise<void> {
    this.openToolsSettings();
  }

  /** Quita leaves del antiguo panel lateral (workspace.json legado). */
  private detachLegacyToolLeaves(): void {
    for (const type of [PANEL_VIEW_TYPE, LEGACY_PANEL_VIEW_TYPE]) {
      for (const leaf of this.app.workspace.getLeavesOfType(type)) {
        leaf.detach();
      }
    }
  }

  async inspectWorkflow(path?: string, nodeId?: string): Promise<void> {
    const file = this.app.workspace.getActiveFile();
    const target = path ?? (file && isWorkflowSourceExtension(file.extension) ? file.path : undefined);
    const leaf = await this.quietInspectorLeaf();
    if (!leaf) return;
    const view = await this.inspectorView(leaf);
    if (target) {
      this.inspectorPath = target;
      this.inspectorDismissed.delete(target);
      if (nodeId) this.selectWorkflowNode(target, nodeId);
    }
    if (view) await view.setTarget(target, nodeId);
    await this.app.workspace.revealLeaf(leaf);
  }

  /**
   * Vista del inspector de esa hoja. Obsidian restaura las vistas del lateral
   * de forma diferida: hasta que se carga, `leaf.view` no es la del inspector.
   */
  private async inspectorView(leaf: WorkspaceLeaf): Promise<WorkflowInspectorView | undefined> {
    if (!(leaf.view instanceof WorkflowInspectorView)) {
      await leaf.setViewState({ type: INSPECTOR_VIEW_TYPE, active: false });
    }
    return leaf.view instanceof WorkflowInspectorView ? leaf.view : undefined;
  }

  private hasInspector(): boolean {
    return this.app.workspace.getLeavesOfType(INSPECTOR_VIEW_TYPE).length > 0;
  }

  /**
   * Pestaña del inspector en el sidebar derecho, sin activarla. Reutiliza la
   * que ya existe y nunca reemplaza la pestaña del panel de Composio.
   */
  private async quietInspectorLeaf(): Promise<WorkspaceLeaf | undefined> {
    const existing: WorkspaceLeaf | undefined =
      this.app.workspace.getLeavesOfType(INSPECTOR_VIEW_TYPE)[0];
    if (existing) {
      await this.inspectorView(existing);
      return existing;
    }
    if (this.inspectorOpening) return this.inspectorOpening;
    const opening = async () => {
      const right = this.app.workspace.getRightLeaf(false);
      const free = right?.view.getViewType() === "empty" ? right : undefined;
      const leaf = free ?? this.app.workspace.getRightLeaf(true) ?? undefined;
      if (!leaf) return;
      await leaf.setViewState({ type: INSPECTOR_VIEW_TYPE, active: false });
      return leaf;
    };
    this.inspectorOpening = opening();
    try { return await this.inspectorOpening; }
    finally { this.inspectorOpening = undefined; }
  }

  /** Enseña el workflow en el inspector sin quitar el foco al Canvas. */
  private async showInspector(path: string): Promise<void> {
    const leaf = await this.quietInspectorLeaf();
    if (!leaf) return;
    if (this.app.workspace.getActiveFile()?.path !== path) return;
    this.inspectorPath = path;
    this.inspectorDismissed.delete(path);
    const view = await this.inspectorView(leaf);
    if (view) await view.setTarget(path);
    if (this.inspectorPath !== path) return;
    const split = this.app.workspace.rightSplit;
    if (split?.collapsed) split.expand();
    // Enseña la pestaña sin mover el foco del teclado fuera del Canvas.
    this.app.workspace.setActiveLeaf(leaf, { focus: false });
  }

  /** Abre un workflow: enseña su pestaña, sin abrir ventanas ni pestañas de más. */
  private async autoShowInspector(leaf?: WorkspaceLeaf | null): Promise<void> {
    void this.watchCanvas(leaf);
    const file = this.app.workspace.getActiveFile();
    // Fuera de un workflow no hay nada que inspeccionar: el panel se retira.
    if (file && !isWorkflowGraphPath(file.path)) {
      this.hideInspector();
      return;
    }
    if (file && file.path !== this.lastInspectedWorkflow) {
      this.lastInspectedWorkflow = file.path;
      this.inspectorDismissed.clear();
    }
    const open = this.hasInspector();
    if (!open && !this.inspectorOpening && file?.path === this.inspectorPath) {
      this.workflowInspectorClosed(this.inspectorPath);
    }
    const show = shouldShowInspector({
      enabled: this.settings.inspectorOnOpen !== false,
      path: file?.path,
      current: this.inspectorPath,
      open,
      dismissed: this.inspectorDismissed,
    });
    if (show && file) await this.showInspector(file.path);
  }

  /** Sigue la selección del Canvas activo y la lleva al inspector abierto. */
  private async watchCanvas(active?: WorkspaceLeaf | null): Promise<void> {
    if (!active) {
      this.stopCanvasWatch();
      return;
    }
    if (this.canvasWatch?.leaf === active) return;
    // Obsidian puede restaurar el Canvas como vista diferida; sin cargarla no
    // hay `view.canvas` del que leer la selección.
    if (active.isDeferred) await active.loadIfDeferred();
    const surface = getCanvasSurface(active.view);
    if (!surface || !isWorkflowGraphPath(surface.path)) {
      this.stopCanvasWatch();
      return;
    }
    this.stopCanvasWatch();
    const yaml = { parse: (source: string) => parseYaml(source) as unknown, stringify: () => "" };
    const off = watchCanvasSelection(surface, yaml, (selection) => {
      void this.followWorkflowSelection(selection);
    });
    this.canvasWatch = off ? { leaf: active, off } : undefined;
  }

  private stopCanvasWatch(): void {
    this.canvasWatch?.off();
    this.canvasWatch = undefined;
  }

  /** Retira la pestaña del inspector; no cuenta como cierre del usuario. */
  private hideInspector(): void {
    const leaf = this.app.workspace.getLeavesOfType(INSPECTOR_VIEW_TYPE)[0];
    if (!leaf) return;
    this.inspectorPath = undefined;
    leaf.detach();
  }

  workflowInspectorClosed(path?: string): void {
    if (path && this.inspectorPath === path) this.inspectorDismissed.add(path);
  }

  /** Elige el nodo en el workflow abierto, desde la lista del inspector. */
  selectWorkflowNode(path: string, nodeId: string): boolean {
    const editor = this.workflowEditor(path);
    if (editor) return editor.selectNode(nodeId);
    const leaf = this.app.workspace.getLeavesOfType("canvas")
      .find((item) => item.view instanceof TextFileView && item.view.file?.path === path);
    const surface = getCanvasSurface(leaf?.view);
    if (!surface) return false;
    const yaml = { parse: (source: string) => parseYaml(source) as unknown, stringify: () => "" };
    return selectWorkflowNodeInCanvas(surface, nodeId, yaml);
  }

  workflowEditor(path: string): WorkflowFileView | undefined {
    const recent = this.app.workspace.getMostRecentLeaf()?.view;
    if (recent instanceof WorkflowFileView && recent.file?.path === path) return recent;
    const editors = this.app.workspace.getLeavesOfType(WORKFLOW_EDITOR_VIEW)
      .map((item) => item.view)
      .filter((view): view is WorkflowFileView => view instanceof WorkflowFileView && view.file?.path === path);
    return editors.find((view) => view.inspectorSession()) ?? editors[0];
  }

  /** Nodo elegido en el inspector, para restaurarlo al reabrir el editor. */
  inspectorSelection(path: string): string | undefined {
    if (this.inspectorPath !== path) return undefined;
    const leaf = this.app.workspace.getLeavesOfType(INSPECTOR_VIEW_TYPE)[0];
    return leaf?.view instanceof WorkflowInspectorView ? leaf.view.selectedNode() : undefined;
  }

  /** Nodo elegido en el Canvas: el inspector cambia a ese nodo, o al workflow. */
  async followWorkflowSelection(selection: NodeSelection): Promise<void> {
    await this.refreshWorkflowInspector(selection.path, selection.nodeId ?? null);
  }

  async refreshWorkflowInspector(path: string, nodeId?: string | null): Promise<void> {
    if (this.inspectorPath !== path) return;
    const leaf = this.app.workspace.getLeavesOfType(INSPECTOR_VIEW_TYPE)[0];
    if (!leaf) return;
    const view = await this.inspectorView(leaf);
    if (view && this.inspectorPath === path) await view.setTarget(path, nodeId);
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
   * Abre la pestaña de Ajustes del plugin y, si se indica, navega a una sección
   * (`status` | `connection` | `catalog` | … | `tools`).
   */
  openSettingsSection(section?: string): void {
    if (section) {
      this.settings.settingsSection = section;
      void this.saveSettings();
    }
    const setting = (this.app as unknown as {
      setting?: {
        open(): void;
        openTabById(id: string): void;
        openPagePath?: (path: string[]) => void;
        getNavigableSettingItems?: () => HTMLElement[];
      };
    }).setting;
    if (!setting) {
      new Notice(t("main.openSettingsManually"));
      return;
    }
    setting.open();
    setting.openTabById(this.manifest.id);
    if (!section) return;

    const sectionLabel = (id: string): string => {
      switch (id) {
        case "status":
          return t("settings.section.status");
        case "connection":
          return t("settings.section.connection");
        case "catalog":
          return t("settings.section.catalog");
        case "security":
          return t("settings.section.security");
        case "workspaces":
          return t("settings.section.workspaces");
        case "integrations":
          return t("settings.section.integrations");
        case "advanced":
          return t("settings.section.advanced");
        case "tools":
          return t("settings.section.tools");
        default: {
          const _exhaustive: never = id as never;
          return String(_exhaustive);
        }
      }
    };

    window.setTimeout(() => {
      try {
        setting.openPagePath?.([section]);
      } catch {
        /* API interna variable entre builds */
      }
      const label = sectionLabel(section);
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
    new ExecutionLogModal(this).open();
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
