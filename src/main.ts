import { getLanguage, MarkdownView, Notice, Plugin, WorkspaceLeaf } from "obsidian";
import { ComposioClient } from "./core/composio/client";
import type {
  ComposioConnectedAccount,
  ComposioExecutionResult,
  ComposioSettings,
  ComposioTool,
  ComposioToolkitStatus,
} from "./core/composio/client";
import { createComposioFrame } from "./modules/documents/frames/base/factory";
import { setLanguageProvider, t } from "./core/i18n";
import { createInlineEditorExtension } from "./modules/documents/frames/inline-editor";
import { ConnectModal } from "./ui/modals";
import { OnboardingModal } from "./ui/onboarding";
import { RecommendedPluginsModal } from "./ui/recommended-plugins";
import { ExecutionLogModal } from "./ui/execution-log-modal";
import { ExecutionLog } from "./core/composio/execution/execution-log";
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
import { allowImageHost, mountExternalImage } from "./host/external-images";
import { registerInlinePostProcessor, renderInline } from "./modules/documents/inline-render";
import { disconnectAllLocal } from "./host/disconnect-all";
import { loadSettings, saveSettings, setProjectApiKey } from "./host/settings-io";
import { registerWorkflowCommands } from "./modules/workspaces/workflows/canvas/commands";
import { WorkflowController } from "./modules/workspaces/workflows/engine/controller";
import { WorkflowCard } from "./modules/workspaces/workflows/ui/card/card";
import { INSPECTOR_VIEW_TYPE, WorkflowInspectorView } from "./modules/workspaces/workflows/ui/inspector/inspector";
import {
  isWorkflowSourceExtension,
  workflowFileExtensions,
} from "./modules/workspaces/workflows/canvas/format";
import {
  WORKPAGE_VIEW_TYPE,
  WorkpageView,
  workpageFileExtensions,
} from "./modules/workspaces/workpages/view";
import { registerWorkspaceCommands } from "./modules/workspaces/packages/ui/commands";
import { registerWorkspaceExplorer } from "./modules/workspaces/packages/ui/explorer";
import { promptInsertFrame } from "./modules/documents/insertion/insert-frame-picker";
import { FRAME_COMMANDS } from "./modules/documents/insertion/frame-commands";
import { removeEditingToolbarMenu, syncEditingToolbar } from "./integrations/editing-toolbar";
import { promptCustomEvent } from "./modules/workspaces/workflows/ui/custom-event";
import { ComposioView, VIEW_TYPE } from "./ui/view/tab";
import { ComposioSettingTab } from "./ui/settings/tab";

export default class ComposioToolsPlugin extends Plugin {
  settings: ComposioSettings;
  client: ComposioClient;
  executionLog = new ExecutionLog();
  workflows: WorkflowController;
  tools: ComposioTool[] = [];
  toolsLoaded = false;
  toolsAt = 0;
  private toolsRefreshing = false;
  private toolListeners = new Set<() => void>();
  toolkits: ComposioToolkitStatus[] = [];
  toolkitsLoaded = false;
  toolkitsAt = 0;
  private toolkitsRequest?: { scope: string; promise: Promise<ComposioToolkitStatus[]> };
  private toolkitListeners = new Set<() => void>();
  private blockCache = new Map<
    string,
    { result: ComposioExecutionResult; at: number }
  >();
  private blockValues = new Map<string, string>();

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
  getCacheInfo = getCacheInfo;
  clearCaches = clearCaches;
  disconnectAllLocal = disconnectAllLocal;

  async onload(): Promise<void> {
    setLanguageProvider(getLanguage);
    await this.loadSettings();
    this.client = new ComposioClient(
      () => this.settings,
      () => this.saveSettings(),
    );
    this.client.executionLog = this.executionLog;
    this.workflows = new WorkflowController(this);
    await this.loadToolkitsCache();
    await this.loadToolsCache();

    this.registerView(VIEW_TYPE, (leaf) => new ComposioView(leaf, this));
    this.registerView(INSPECTOR_VIEW_TYPE, (leaf) => new WorkflowInspectorView(leaf, this));
    // Misma estructura JSON que Canvas: la vista nativa pinta nodos/aristas.
    // Una vista propia (sin textarea) puede sustituir esto más adelante.
    this.registerExtensions(workflowFileExtensions(), "canvas");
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

    this.registerEditorExtension(createInlineEditorExtension(this));
    registerInlinePostProcessor(this);

    this.addRibbonIcon("puzzle", "Composio Tools", () => {
      void this.activateView();
    });

    const status = this.addStatusBarItem();
    status.setText("Composio");
    status.addClass("mod-clickable");
    status.onClickEvent(() => {
      void this.activateView();
    });

    this.addCommand({
      id: "open-view",
      name: t("cmd.openView"),
      callback: () => {
        void this.activateView();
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

  async activateView(): Promise<void> {
    let leaf: WorkspaceLeaf | undefined = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      const right = this.app.workspace.getRightLeaf(false);
      if (!right) return;
      leaf = right;
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
  }

  async inspectWorkflow(path?: string, nodeId?: string): Promise<void> {
    const file = this.app.workspace.getActiveFile();
    const target = path ?? (file && isWorkflowSourceExtension(file.extension) ? file.path : undefined);
    let leaf: WorkspaceLeaf | undefined = this.app.workspace.getLeavesOfType(INSPECTOR_VIEW_TYPE)[0];
    if (!leaf) {
      const right = this.app.workspace.getRightLeaf(false);
      if (!right) return;
      leaf = right;
      await leaf.setViewState({ type: INSPECTOR_VIEW_TYPE, active: true });
    }
    const view = leaf.view;
    if (view instanceof WorkflowInspectorView) await view.setTarget(target, nodeId);
    await this.app.workspace.revealLeaf(leaf);
  }

  async refreshTools(force = false): Promise<ComposioTool[]> {
    if (force) this.settings.sessionId = "";
    this.tools = await this.client.listTools();
    this.toolsLoaded = true;
    this.toolsAt = Date.now();
    await this.persistTools();
    this.notifyToolsChanged();
    await this.saveSettings();
    new Notice(t("main.toolsAvailable", { count: this.tools.length }));
    return this.tools;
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

  /** Revalida las herramientas sin avisar ni bloquear la vista. */
  async refreshToolsSilently(): Promise<void> {
    if (this.toolsRefreshing) return;
    this.toolsRefreshing = true;
    try {
      this.tools = await this.client.listTools();
      this.toolsLoaded = true;
      this.toolsAt = Date.now();
      await this.persistTools();
      this.notifyToolsChanged();
    } catch {
      // La copia cacheada sigue sirviendo para mostrar.
    } finally {
      this.toolsRefreshing = false;
    }
  }

  notifyToolsChanged(): void {
    for (const listener of this.toolListeners) listener();
  }

  /**
   * Catálogo de apps: memoria y fichero en la carpeta del plugin. Devuelve al
   * instante la última copia y, si está vieja, la revalida en segundo plano.
   */
  async loadToolkits(force = false): Promise<ComposioToolkitStatus[]> {
    if (!force && this.toolkitsLoaded) {
      if (Date.now() - this.toolkitsAt > MEMORY_CACHE_TTL_MS) {
        this.revalidateToolkits();
      }
      return this.toolkits;
    }
    return this.fetchToolkits();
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

  private fetchToolkits(): Promise<ComposioToolkitStatus[]> {
    const scope = this.client.accountScope;
    if (this.toolkitsRequest?.scope === scope) return this.toolkitsRequest.promise;
    const promise = this.client
      .listToolkits()
      .then(async (items) => {
        if (scope !== this.client.accountScope) throw new Error(t("block.connectionChanged"));
        this.toolkits = items;
        this.toolkitsLoaded = true;
        this.toolkitsAt = Date.now();
        await this.persistToolkits();
        return items;
      })
      .finally(() => {
        if (this.toolkitsRequest?.promise === promise) this.toolkitsRequest = undefined;
      });
    this.toolkitsRequest = { scope, promise };
    return promise;
  }

  notifyToolkitsChanged(): void {
    for (const listener of this.toolkitListeners) listener();
  }

  private revalidateToolkits(): void {
    if (this.toolkitsRequest?.scope === this.client.accountScope) return;
    void this.fetchToolkits()
      .then(() => {
        this.notifyToolkitsChanged();
      })
      .catch(() => {
        // La copia cacheada sigue sirviendo para mostrar.
      });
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
    const setting = (this.app as unknown as {
      setting?: { open(): void; openTabById(id: string): void };
    }).setting;
    if (setting) {
      setting.open();
      setting.openTabById(this.manifest.id);
    } else {
      new Notice(t("main.openSettingsManually"));
    }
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
