import { Notice, Plugin, WorkspaceLeaf } from "obsidian";
import { ComposioClient } from "./api/composio";
import type {
  ComposioConnectedAccount,
  ComposioExecutionResult,
  ComposioSettings,
  ComposioTool,
  ComposioToolkitStatus,
} from "./api/composio";
import { createComposioBlock } from "./blocks/factory";
import { createInlineEditorExtension } from "./blocks/inline-editor";
import {
  formatScalar,
  getByPath,
  isWriteTool,
  parseInlineArgs,
  safeHref,
} from "./blocks/helpers";
import { ConnectModal } from "./ui/modals";
import { errorMessage } from "./lib/errors";
import { gzipText, gunzipText } from "./lib/gzip";
import { isComposioLink, openInBrowser } from "./lib/open-external";
import { decryptSecret, encryptSecret } from "./lib/secure";
import {
  getAppSecretStore,
  hasLegacyOrgKey,
  resolveSecretOnLoad,
  writeSecret,
  type SecretStore,
} from "./lib/secrets";
import {
  canLoadExternalImage,
  imageHostFromUrl,
  isTrustedNotePath,
  parseImageHosts,
} from "./lib/safe-mode";
import { TOOL_CACHE_SHAPE, compactTool } from "./lib/tool-cache";
import { executionErrorMessage, isExecutionFailed } from "./blocks/types";
import { registerWorkflowCommands } from "./workflows/canvas/commands";
import { WorkflowController } from "./workflows/engine/controller";
import { WorkflowCard } from "./workflows/ui/card";
import { INSPECTOR_VIEW_TYPE, WorkflowInspectorView } from "./workflows/ui/inspector";
import {
  isWorkflowSourceExtension,
  workflowFileExtensions,
} from "./workflows/canvas/format";
import {
  WORKPAGE_VIEW_TYPE,
  WorkpageView,
  workpageFileExtensions,
} from "./workflows/workpage/view";
import { registerWorkspaceCommands } from "./workflows/workspace/commands";
import { registerWorkspaceExplorer } from "./workflows/workspace/explorer";
import { ComposioView, VIEW_TYPE } from "./ui/panel";
import { ComposioSettingTab } from "./ui/settings";

const DEFAULT_SETTINGS: ComposioSettings = {
  baseUrl: "https://backend.composio.dev/api/v3.1",
  orgApiKey: "",
  projectApiKey: "",
  orgApiKeyEncrypted: "",
  projectApiKeyEncrypted: "",
  orgApiKeySecretId: "",
  projectApiKeySecretId: "",
  keyRevision: 0,
  projectId: "",
  projectName: "",
  userId: "obsidian-user",
  toolkits: "",
  sessionId: "",
  executionSessionId: "",
  executionPolicyHash: "",
  sessionVersion: 1,
  allowWriteActions: false,
  blockCacheTtl: 60,
  modoSeguro: false,
  carpetasConfiables: [],
  permitirConfirmFalse: false,
  dominiosImagenPermitidos: [],
  workspacesEnabled: true,
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default class ComposioToolsPlugin extends Plugin {
  settings: ComposioSettings;
  client: ComposioClient;
  workflows: WorkflowController;
  tools: ComposioTool[] = [];
  toolsLoaded = false;
  private toolsAt = 0;
  private toolsRefreshing = false;
  private toolListeners = new Set<() => void>();
  toolkits: ComposioToolkitStatus[] = [];
  toolkitsLoaded = false;
  private toolkitsAt = 0;
  private toolkitsRequest?: { scope: string; promise: Promise<ComposioToolkitStatus[]> };
  private toolkitListeners = new Set<() => void>();
  private static readonly TOOLKITS_TTL_MS = 10 * 60 * 1000;
  private static readonly TOOLKITS_DISK_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  private static readonly TOOLS_TTL_MS = 10 * 60 * 1000;
  private static readonly TOOLS_DISK_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  private blockCache = new Map<
    string,
    { result: ComposioExecutionResult; at: number }
  >();
  private blockValues = new Map<string, string>();

  async onload(): Promise<void> {
    await this.loadSettings();
    this.client = new ComposioClient(
      () => this.settings,
      () => this.saveSettings(),
    );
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
      const child = createComposioBlock(el, this, ctx, source);
      ctx.addChild(child);
    });
    this.registerMarkdownCodeBlockProcessor("composio-workflow", (source, el, ctx) => {
      ctx.addChild(new WorkflowCard(el, this, ctx, source));
    });
    registerWorkflowCommands(this);
    registerWorkspaceCommands(this);
    registerWorkspaceExplorer(this);

    this.registerEditorExtension(createInlineEditorExtension(this));

    this.registerMarkdownPostProcessor((element, ctx) => {
      const processInline = (): void => {
        for (const code of Array.from(element.querySelectorAll("code"))) {
          if (code.closest("pre")) continue;
          const source = code.textContent?.trim() ?? "";
          if (!source.startsWith("composio:")) continue;
          // `composio:` a secas se menciona en la documentación; solo se pinta con opciones.
          if (!/^composio:\s*\S+=/.test(source)) continue;
          const span = createSpan({ cls: "composio-inline", text: "…" });
          code.replaceWith(span);
          void this.renderInline(span, source, ctx.sourcePath);
        }
      };
      processInline();
      window.setTimeout(processInline, 50);
    });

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
      id: "open-panel",
      name: "Abrir panel de Composio",
      callback: () => {
        void this.activateView();
      },
    });

    this.addCommand({
      id: "refresh-tools",
      name: "Refrescar herramientas de Composio",
      callback: () => {
        void this.refreshTools(true).catch((error) => {
          new Notice(`Composio: ${errorMessage(error)}`);
        });
      },
    });

    this.addCommand({
      id: "connect-toolkit",
      name: "Conectar una app con Composio",
      callback: () => new ConnectModal(this.app, this).open(),
    });

    this.addCommand({
      id: "open-settings",
      name: "Abrir ajustes de Composio",
      callback: () => this.openSettings(),
    });

    this.addCommand({
      id: "inspect-workflow",
      name: "Inspeccionar el workflow del Canvas activo",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || !isWorkflowSourceExtension(file.extension)) return false;
        if (!checking) void this.inspectWorkflow(file.path);
        return true;
      },
    });

    this.app.workspace.onLayoutReady(() => {
      if (!this.settings.projectApiKey) {
        new Notice("Composio Tools: configura tu Project API key en Ajustes.", 6000);
      }
    });

  }

  private parseInlineConfig(source: string): Record<string, string> {
    const config: Record<string, string> = {};
    for (const token of source.replace(/^composio:\s*/, "").split(/\s+/)) {
      const at = token.indexOf("=");
      if (at <= 0) continue;
      config[token.slice(0, at)] = token.slice(at + 1);
    }
    return config;
  }

  /** Variante `composio:` en código inline; solo lecturas, con `args.*` literales. */
  async renderInline(
    el: HTMLElement,
    source: string,
    sourcePath = "",
  ): Promise<void> {
    const config = this.parseInlineConfig(source);
    if (!config.tool) {
      el.setText("Falta tool= en el bloque inline.");
      el.addClass("composio-inline-error");
      return;
    }
    if (!isTrustedNotePath(sourcePath, this.settings)) {
      el.empty();
      el.removeClass("composio-inline-error");
      const gate = el.createSpan({ cls: "composio-safe-gate composio-inline-safe-gate" });
      gate.createSpan({ text: "Modo seguro · " });
      const button = gate.createEl("button", { text: "Cargar", cls: "mod-cta" });
      button.onclick = () => {
        void this.renderInlineLoaded(el, config);
      };
      return;
    }
    await this.renderInlineLoaded(el, config);
  }

  private async renderInlineLoaded(
    el: HTMLElement,
    config: Record<string, string>,
  ): Promise<void> {
    try {
      let tool = this.tools.find((item) => item.slug === config.tool);
      if (!tool) {
        tool = await this.client.getTool(config.tool);
        this.tools.push(tool);
      }
      if (isWriteTool(tool)) {
        throw new Error("El código inline solo admite tools de lectura.");
      }
      const args = parseInlineArgs(config);
      const cacheKey = this.blockCacheKey(tool.slug, args, config.account);
      const cached = this.getCachedBlock(cacheKey);
      const result = cached?.result ?? (await this.client.execute(tool.slug, args, config.account));
      if (!cached) this.setCachedBlock(cacheKey, result);
      if (isExecutionFailed(result)) {
        throw new Error(executionErrorMessage(result));
      }

      const data = result.data ?? result;
      if (config.format === "image") {
        const src = safeHref(getByPath(data, config.path));
        if (!src) throw new Error("La ruta no contiene una URL de imagen.");
        el.empty();
        this.mountExternalImage(el, src, tool.name || tool.slug, "composio-inline-image", {
          width: config.width,
          height: config.height,
        });
        return;
      }

      const raw = config.path ? getByPath(data, config.path) : data;
      el.empty();
      el.removeClass("composio-inline-error");
      el.setText(
        formatScalar(raw, {
          format: config.format,
          prefix: config.prefix,
          suffix: config.suffix,
          decimals: config.decimals ? Number(config.decimals) : undefined,
        }),
      );
    } catch (error) {
      el.empty();
      el.setText(errorMessage(error));
      el.addClass("composio-inline-error");
    }
  }

  /** Añade un host a la lista blanca de imágenes externas. */
  async allowImageHost(host: string): Promise<void> {
    const parsed = parseImageHosts(host);
    if (parsed.length === 0) return;
    const next = [...this.settings.dominiosImagenPermitidos];
    for (const item of parsed) {
      if (!next.some((existing) => existing.toLowerCase() === item)) next.push(item);
    }
    this.settings.dominiosImagenPermitidos = next;
    await this.saveSettings();
  }

  /**
   * Monta una imagen externa o un marcador si el modo seguro no permite el host.
   */
  mountExternalImage(
    parent: HTMLElement,
    src: string,
    alt: string,
    cssClass: string,
    size?: { width?: string; height?: string },
  ): void {
    if (canLoadExternalImage(src, this.settings)) {
      const img = parent.createEl("img", { cls: cssClass });
      img.src = src;
      img.alt = alt;
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      const props: Record<string, string> = {};
      const width = Number(size?.width);
      const height = Number(size?.height);
      if (Number.isFinite(width) && width > 0) props.width = `${width}px`;
      if (Number.isFinite(height) && height > 0) props.height = `${height}px`;
      if (Object.keys(props).length > 0) props.maxHeight = "none";
      if (Object.keys(props).length > 0) img.setCssProps(props);
      return;
    }
    const host = imageHostFromUrl(src) ?? "desconocido";
    const gate = parent.createDiv({ cls: "composio-safe-gate" });
    gate.createDiv({
      text: `Imagen de «${host}» bloqueada por el modo seguro.`,
      cls: "composio-safe-gate-text",
    });
    const button = gate.createEl("button", {
      text: `Permitir ${host}`,
      cls: "mod-cta",
    });
    button.onclick = () => {
      void (async () => {
        await this.allowImageHost(host);
        parent.empty();
        this.mountExternalImage(parent, src, alt, cssClass, size);
      })();
    };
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
    new Notice(`Composio: ${this.tools.length} herramientas disponibles.`);
    return this.tools;
  }

  get toolsUpdatedAt(): number {
    return this.toolsAt;
  }

  get toolsStale(): boolean {
    return this.toolsLoaded && Date.now() - this.toolsAt > ComposioToolsPlugin.TOOLS_TTL_MS;
  }

  onToolsChanged(listener: () => void): () => void {
    this.toolListeners.add(listener);
    return () => this.toolListeners.delete(listener);
  }

  /** Revalida las herramientas sin avisar ni bloquear el panel. */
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

  private notifyToolsChanged(): void {
    for (const listener of this.toolListeners) listener();
  }

  private toolsFingerprint(): string {
    return `${this.settings.projectId}|${this.settings.userId}|${this.settings.toolkits}`;
  }

  private toolsCachePath(): string | null {
    return this.manifest.dir ? `${this.manifest.dir}/tools-cache.json.gz` : null;
  }

  private legacyToolsCachePath(): string | null {
    return this.manifest.dir ? `${this.manifest.dir}/tools-cache.json` : null;
  }

  private async readToolsCache(): Promise<string | null> {
    const path = this.toolsCachePath();
    if (path) {
      try {
        const data = await this.app.vault.adapter.readBinary(path);
        const text = gunzipText(data);
        if (text) return text;
      } catch {
        // Sin copia comprimida: se prueba el JSON antiguo.
      }
    }
    const legacy = this.legacyToolsCachePath();
    if (!legacy) return null;
    try {
      return await this.app.vault.adapter.read(legacy);
    } catch {
      return null;
    }
  }

  private async loadToolsCache(): Promise<void> {
    try {
      const raw = await this.readToolsCache();
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        shape?: number;
        at?: number;
        key?: string;
        items?: ComposioTool[];
      };
      const at = parsed.at ?? 0;
      if (
        parsed.shape === TOOL_CACHE_SHAPE &&
        Date.now() - at < ComposioToolsPlugin.TOOLS_DISK_TTL_MS &&
        parsed.key === this.toolsFingerprint() &&
        Array.isArray(parsed.items) &&
        parsed.items.length > 0
      ) {
        this.tools = parsed.items;
        this.toolsLoaded = true;
        this.toolsAt = at;
        this.notifyToolsChanged();
      }
    } catch {
      // Sin caché en disco: se cargará del servidor.
    }
  }

  private async persistTools(): Promise<void> {
    const path = this.toolsCachePath();
    if (!path) return;
    const json = JSON.stringify({
      shape: TOOL_CACHE_SHAPE,
      at: this.toolsAt,
      key: this.toolsFingerprint(),
      items: this.tools.map(compactTool),
    });
    const compressed = gzipText(json);
    try {
      if (compressed) {
        await this.app.vault.adapter.writeBinary(path, compressed);
        const legacy = this.legacyToolsCachePath();
        if (legacy) await this.app.vault.adapter.remove(legacy).catch(() => {});
      } else {
        const legacy = this.legacyToolsCachePath();
        if (legacy) await this.app.vault.adapter.write(legacy, json);
      }
    } catch {
      // La caché en disco es opcional.
    }
  }

  invalidateTools(): void {
    this.toolsLoaded = false;
    this.toolsAt = 0;
    const paths = [this.toolsCachePath(), this.legacyToolsCachePath()];
    for (const path of paths) {
      if (path) void this.app.vault.adapter.remove(path).catch(() => {});
    }
  }

  async getCacheInfo(): Promise<{
    toolkitsBytes: number;
    toolsBytes: number;
    toolkitsAt: number;
    toolsAt: number;
  }> {
    const sizeOf = async (path: string | null): Promise<number> => {
      if (!path) return 0;
      try {
        const stat = await this.app.vault.adapter.stat(path);
        return stat?.size ?? 0;
      } catch {
        return 0;
      }
    };
    const compressedTools = await sizeOf(this.toolsCachePath());
    return {
      toolkitsBytes: await sizeOf(this.toolkitsCachePath()),
      toolsBytes: compressedTools || (await sizeOf(this.legacyToolsCachePath())),
      toolkitsAt: this.toolkitsAt,
      toolsAt: this.toolsAt,
    };
  }

  /** Borra las copias en disco; la sesión del panel sigue en memoria. */
  async clearCaches(): Promise<void> {
    this.toolkitsAt = 0;
    this.toolsAt = 0;
    const paths = [
      this.toolkitsCachePath(),
      this.toolsCachePath(),
      this.legacyToolsCachePath(),
    ].filter((path): path is string => Boolean(path));
    await Promise.all(paths.map((path) => this.app.vault.adapter.remove(path).catch(() => {})));
  }

  /**
   * Catálogo de apps: memoria y fichero en la carpeta del plugin. Devuelve al
   * instante la última copia y, si está vieja, la revalida en segundo plano.
   */
  async loadToolkits(force = false): Promise<ComposioToolkitStatus[]> {
    if (!force && this.toolkitsLoaded) {
      if (Date.now() - this.toolkitsAt > ComposioToolsPlugin.TOOLKITS_TTL_MS) {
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
        if (scope !== this.client.accountScope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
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

  private notifyToolkitsChanged(): void {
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

  private toolkitsCachePath(): string | null {
    return this.manifest.dir ? `${this.manifest.dir}/toolkits-cache.json` : null;
  }

  private async loadToolkitsCache(): Promise<void> {
    const path = this.toolkitsCachePath();
    if (!path) return;
    try {
      const raw = await this.app.vault.adapter.read(path);
      const parsed = JSON.parse(raw) as {
        at?: number;
        sessionId?: string;
        items?: ComposioToolkitStatus[];
      };
      const at = parsed.at ?? 0;
      const fresh = Date.now() - at < ComposioToolsPlugin.TOOLKITS_DISK_TTL_MS;
      if (
        fresh &&
        parsed.sessionId &&
        parsed.sessionId === this.settings.sessionId &&
        Array.isArray(parsed.items) &&
        parsed.items.length > 0
      ) {
        this.toolkits = parsed.items;
        this.toolkitsLoaded = true;
        this.toolkitsAt = at;
        this.notifyToolkitsChanged();
      }
    } catch {
      // Sin caché en disco: se cargará del servidor.
    }
  }

  private async persistToolkits(): Promise<void> {
    const path = this.toolkitsCachePath();
    if (!path) return;
    try {
      await this.app.vault.adapter.write(
        path,
        JSON.stringify({
          at: this.toolkitsAt,
          sessionId: this.settings.sessionId,
          items: this.toolkits,
        }),
      );
    } catch {
      // La caché en disco es opcional.
    }
  }

  invalidateToolkits(): void {
    this.toolkitsLoaded = false;
    this.toolkitsAt = 0;
    const path = this.toolkitsCachePath();
    if (path) void this.app.vault.adapter.remove(path).catch(() => {});
    this.notifyToolkitsChanged();
  }

  async startToolkitConnection(toolkit: string): Promise<string> {
    const scope = this.client.accountScope;
    const link = await this.client.connectToolkit(toolkit);
    if (scope !== this.client.accountScope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
    if (!isComposioLink(link.redirect_url)) {
      throw new Error(
        "El enlace de conexión no es una dirección https de Composio; no se ha abierto por seguridad.",
      );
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

  async waitForConnection(accountId: string, timeoutMs = 90000): Promise<string> {
    const scope = this.client.accountScope;
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      await sleep(2000);
      if (this.client.accountScope !== scope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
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
      new Notice("Abre Ajustes → Plugins de la comunidad → Composio Tools.");
    }
  }

  /** Almacén de secretos; en tests se puede sustituir. */
  secretStore(): SecretStore | null {
    return getAppSecretStore(this.app);
  }

  async loadSettings(): Promise<void> {
    const data = (await this.loadData()) as Partial<ComposioSettings> | null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data ?? {});
    // Las sesiones anteriores se crearon con un allowlist de toolkits; se
    // renuevan una vez para que Conexiones muestre todas las apps.
    this.settings.sessionVersion =
      typeof data?.sessionVersion === "number" ? data.sessionVersion : 1;
    this.settings.keyRevision =
      typeof data?.keyRevision === "number" ? data.keyRevision : 0;
    // Modo seguro: activo en vaults nuevos; al migrar se deja desactivado.
    if (data == null) this.settings.modoSeguro = true;
    else if (typeof data.modoSeguro !== "boolean") this.settings.modoSeguro = false;
    if (!Array.isArray(this.settings.carpetasConfiables)) {
      this.settings.carpetasConfiables = [];
    }
    if (!Array.isArray(this.settings.dominiosImagenPermitidos)) {
      this.settings.dominiosImagenPermitidos = [];
    }
    if (typeof this.settings.permitirConfirmFalse !== "boolean") {
      this.settings.permitirConfirmFalse = false;
    }
    if (typeof this.settings.workspacesEnabled !== "boolean") {
      this.settings.workspacesEnabled = true;
    }
    this.settings.projectApiKey = "";
    this.settings.orgApiKey = "";

    const store = this.secretStore();
    let dirty = false;

    const project = resolveSecretOnLoad(
      "project",
      {
        encrypted: data?.projectApiKeyEncrypted?.trim() ?? "",
        secretId: data?.projectApiKeySecretId?.trim() ?? "",
        plaintext: data?.projectApiKey?.trim() ?? "",
      },
      store,
      decryptSecret,
    );
    this.settings.projectApiKey = project.value;
    this.settings.projectApiKeySecretId = project.secretId;
    if (project.clearEncrypted) this.settings.projectApiKeyEncrypted = "";
    if (project.dirty) dirty = true;
    if (project.warning) new Notice(`Composio: ${project.warning}`);

    // 0.5.12: la Organization API key se elimina; limpiar data.json y SecretStorage.
    if (
      hasLegacyOrgKey(data) ||
      hasLegacyOrgKey(this.settings)
    ) {
      writeSecret("org", "", store);
      this.settings.orgApiKey = "";
      this.settings.orgApiKeyEncrypted = "";
      this.settings.orgApiKeySecretId = "";
      dirty = true;
    }

    if (dirty) await this.saveSettings();
  }

  async saveSettings(): Promise<void> {
    const persisted = {
      ...this.settings,
      projectApiKey: "",
      orgApiKey: "",
    };
    await this.saveData(persisted);
  }

  async setProjectApiKey(value: string): Promise<boolean> {
    const trimmed = value.trim();
    const store = this.secretStore();
    const previous = this.settings.projectApiKey;
    if (!trimmed) {
      writeSecret("project", "", store);
      this.settings.projectApiKey = "";
      this.settings.projectApiKeySecretId = "";
      this.settings.projectApiKeyEncrypted = "";
      if (previous) this.settings.keyRevision += 1;
      this.settings.sessionId = "";
      this.clearBlockCache();
      this.invalidateToolkits();
      this.invalidateTools();
      await this.saveSettings();
      return true;
    }
    const wrote = writeSecret("project", trimmed, store);
    if (wrote.ok) {
      this.settings.projectApiKey = trimmed;
      this.settings.projectApiKeySecretId = wrote.secretId;
      this.settings.projectApiKeyEncrypted = "";
    } else {
      // Respaldo legado mientras SecretStorage no está: no perder la clave.
      const encrypted = encryptSecret(trimmed);
      if (!encrypted) {
        new Notice(`Composio: ${wrote.warning}`);
        return false;
      }
      this.settings.projectApiKey = trimmed;
      this.settings.projectApiKeySecretId = "";
      this.settings.projectApiKeyEncrypted = encrypted;
      new Notice(
        "Composio: SecretStorage no está disponible; la clave se guardó con el cifrado legado.",
      );
    }
    if (previous !== trimmed) this.settings.keyRevision += 1;
    this.settings.sessionId = "";
    this.clearBlockCache();
    this.invalidateToolkits();
    this.invalidateTools();
    await this.saveSettings();
    return true;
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
