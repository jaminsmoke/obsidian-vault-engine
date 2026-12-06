import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  MarkdownView,
  Notice,
  Plugin,
  TFile,
  WorkspaceLeaf,
  parseYaml,
} from "obsidian";
import {
  ComposioClient,
  ComposioError,
  ComposioExecutionResult,
  ComposioSettings,
  ComposioTool,
} from "./composio";
import {
  asText,
  formatScalar,
  getByPath,
  isRecord,
  isWriteTool,
  parseBlockConfig,
  renderTemplate,
  safeHref,
} from "./blocks";
import { decryptSecret, encryptSecret } from "./secure";
import { ComposioSettingTab } from "./settings";
import {
  ComposioView,
  ConfirmActionModal,
  ConnectModal,
  VIEW_TYPE,
} from "./view";

const DEFAULT_SETTINGS: ComposioSettings = {
  baseUrl: "https://backend.composio.dev/api/v3.1",
  orgApiKey: "",
  projectApiKey: "",
  orgApiKeyEncrypted: "",
  projectApiKeyEncrypted: "",
  projectId: "",
  projectName: "",
  userId: "obsidian-user",
  toolkits: "",
  sessionId: "",
  allowWriteActions: false,
  blockCacheTtl: 60,
};

function errorMessage(error: unknown): string {
  if (error instanceof ComposioError || error instanceof Error) return error.message;
  return String(error);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default class ComposioToolsPlugin extends Plugin {
  settings: ComposioSettings;
  client: ComposioClient;
  tools: ComposioTool[] = [];
  toolsLoaded = false;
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

    this.registerView(VIEW_TYPE, (leaf) => new ComposioView(leaf, this));
    this.addSettingTab(new ComposioSettingTab(this.app, this));

    this.registerMarkdownCodeBlockProcessor("composio", (source, el, ctx) => {
      const child = new ComposioBlock(el, this, ctx, source);
      ctx.addChild(child);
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

    this.app.workspace.onLayoutReady(() => {
      if (!this.settings.projectApiKey) {
        new Notice("Composio Tools: configura tu Project API key en Ajustes.", 6000);
      }
    });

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

  async refreshTools(force = false): Promise<ComposioTool[]> {
    if (force) this.settings.sessionId = "";
    this.tools = await this.client.listTools();
    this.toolsLoaded = true;
    await this.saveSettings();
    new Notice(`Composio: ${this.tools.length} herramientas disponibles.`);
    return this.tools;
  }

  async startToolkitConnection(toolkit: string): Promise<string> {
    const link = await this.client.connectToolkit(toolkit);
    window.open(link.redirect_url, "_blank");
    return link.connected_account_id;
  }

  async waitForConnection(accountId: string, timeoutMs = 90000): Promise<string> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      await sleep(2000);
      try {
        const account = await this.client.getConnectedAccount(accountId);
        if (account.status === "ACTIVE") return "ACTIVE";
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

  async loadSettings(): Promise<void> {
    const data = (await this.loadData()) as Partial<ComposioSettings> | null;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data ?? {});
    const projectKey = data?.projectApiKey?.trim() ?? "";
    const orgKey = data?.orgApiKey?.trim() ?? "";
    this.settings.projectApiKey = "";
    this.settings.orgApiKey = "";

    if (data?.projectApiKeyEncrypted) {
      const decrypted = decryptSecret(data.projectApiKeyEncrypted);
      if (decrypted) this.settings.projectApiKey = decrypted;
      else new Notice("Composio: no se pudo descifrar la Project API key.");
    } else if (projectKey) {
      const encrypted = encryptSecret(projectKey);
      if (encrypted) {
        this.settings.projectApiKey = projectKey;
        this.settings.projectApiKeyEncrypted = encrypted;
        await this.saveSettings();
      } else {
        this.settings.projectApiKey = projectKey;
        new Notice("Composio: no se pudo cifrar la Project API key; no se guardará en claro.");
      }
    }

    if (data?.orgApiKeyEncrypted) {
      const decrypted = decryptSecret(data.orgApiKeyEncrypted);
      if (decrypted) this.settings.orgApiKey = decrypted;
      else new Notice("Composio: no se pudo descifrar la Organization API key.");
    } else if (orgKey) {
      const encrypted = encryptSecret(orgKey);
      if (encrypted) {
        this.settings.orgApiKey = orgKey;
        this.settings.orgApiKeyEncrypted = encrypted;
        await this.saveSettings();
      } else {
        this.settings.orgApiKey = orgKey;
      }
    }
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
    if (!trimmed) {
      this.settings.projectApiKey = "";
      this.settings.projectApiKeyEncrypted = "";
      this.settings.sessionId = "";
      await this.saveSettings();
      return true;
    }
    const encrypted = encryptSecret(trimmed);
    if (!encrypted) {
      new Notice(
        "Composio: no se pudo cifrar la Project API key. Revisa el almacén seguro del sistema.",
      );
      return false;
    }
    this.settings.projectApiKey = trimmed;
    this.settings.projectApiKeyEncrypted = encrypted;
    this.settings.sessionId = "";
    await this.saveSettings();
    return true;
  }

  async setOrgApiKey(value: string): Promise<boolean> {
    const trimmed = value.trim();
    if (!trimmed) {
      this.settings.orgApiKey = "";
      this.settings.orgApiKeyEncrypted = "";
      await this.saveSettings();
      return true;
    }
    const encrypted = encryptSecret(trimmed);
    if (!encrypted) {
      new Notice(
        "Composio: no se pudo cifrar la Organization API key. Revisa el almacén seguro del sistema.",
      );
      return false;
    }
    this.settings.orgApiKey = trimmed;
    this.settings.orgApiKeyEncrypted = encrypted;
    await this.saveSettings();
    return true;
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
  }

  getBlockValue(key: string): string | undefined {
    return this.blockValues.get(key);
  }

  setBlockValue(key: string, value: string): void {
    this.blockValues.set(key, value);
  }
}

type ComposioColumn = {
  label?: string;
  path: string;
  format?: string;
  link?: boolean;
};

type ComposioFormField = {
  key: string;
  label?: string;
  type?: string;
  placeholder?: string;
  default?: unknown;
  options?: unknown[];
  required?: boolean;
};

type ComposioValueProp = {
  path?: string;
  label?: string;
  template?: string;
  format?: string;
  hrefPath?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  map?: Record<string, string>;
};

type ComposioButtonConfig = {
  id?: string;
  tool?: string;
  label?: string;
  description?: string;
  args?: Record<string, unknown>;
  confirm?: boolean;
  variant?: string;
  result?: string;
  successMessage?: string;
  insert?: string;
  insertFormat?: string;
};

type ComposioBlockConfig = ComposioButtonConfig & {
  type?: string;
  path?: string;
  template?: string;
  format?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  hrefPath?: string;
  item?: string;
  link?: string;
  subtitle?: string;
  limit?: number;
  empty?: string;
  map?: Record<string, string>;
  refresh?: string;
  ttl?: number;
  columns?: ComposioColumn[];
  fields?: ComposioFormField[];
  props?: ComposioValueProp[];
  submit?: string;
  buttons?: ComposioButtonConfig[];
};

function isExecutionFailed(result: ComposioExecutionResult): boolean {
  const type = result.result_type ?? result.resultType;
  return type === "failed" || Boolean(result.error);
}

class ComposioBlock extends MarkdownRenderChild {
  private plugin: ComposioToolsPlugin;
  private ctx: MarkdownPostProcessorContext;
  private config: ComposioBlockConfig;
  private valueEl: HTMLElement | null = null;
  private statusEl: HTMLElement | null = null;

  constructor(
    containerEl: HTMLElement,
    plugin: ComposioToolsPlugin,
    ctx: MarkdownPostProcessorContext,
    source: string,
  ) {
    super(containerEl);
    this.plugin = plugin;
    this.ctx = ctx;
    this.config = parseBlockConfig<ComposioBlockConfig>(source, parseYaml);
  }

  onload(): void {
    void this.render();
  }

  private async render(): Promise<void> {
    const root = this.containerEl;
    root.empty();
    root.addClass("composio-block");

    if (!this.config.tool && this.config.type !== "actions") {
      root.createDiv({
        text: "Bloque composio sin `tool`.",
        cls: "composio-block-error",
      });
      return;
    }

    const header = root.createDiv({ cls: "composio-block-header" });
    header.createSpan({
      text: this.config.label || this.config.tool,
      cls: "composio-block-label",
    });

    if (this.config.type === "button") {
      await this.renderButton(root);
      return;
    }
    if (this.config.type === "actions") {
      await this.renderActions(root);
      return;
    }
    if (this.config.type === "form") {
      await this.renderForm(root);
      return;
    }
    if (this.config.type === "fields") {
      const refresh = header.createEl("button", {
        text: "↻",
        cls: "composio-block-refresh",
      });
      refresh.title = "Refrescar valores";
      refresh.onclick = () => {
        void this.loadFields(true);
      };
      this.valueEl = root.createDiv({ cls: "composio-block-value" });
      this.statusEl = root.createDiv({ cls: "composio-block-status" });
      await this.loadFields(false);
      this.scheduleRefresh(() => {
        void this.loadFields(true);
      });
      return;
    }
    if (this.config.type === "list" || this.config.type === "table") {
      const refresh = header.createEl("button", {
        text: "↻",
        cls: "composio-block-refresh",
      });
      refresh.title = this.config.type === "table" ? "Refrescar tabla" : "Refrescar lista";
      refresh.onclick = () => {
        void this.loadList(true);
      };
      this.valueEl = root.createDiv({ cls: "composio-block-value" });
      this.statusEl = root.createDiv({ cls: "composio-block-status" });
      await this.loadList(false);
      this.scheduleRefresh(() => {
        void this.loadList(true);
      });
      return;
    }
    if (this.config.type !== "value") {
      root.createDiv({
        text: "Tipo de bloque no soportado. Usa `value`, `fields`, `list`, `table`, `button`, `actions` o `form`.",
        cls: "composio-block-error",
      });
      return;
    }

    const refresh = header.createEl("button", {
      text: "↻",
      cls: "composio-block-refresh",
    });
    refresh.title = "Refrescar valor";
    refresh.onclick = () => {
      void this.loadValue(true);
    };

    this.valueEl = root.createDiv({ cls: "composio-block-value" });
    this.statusEl = root.createDiv({ cls: "composio-block-status" });
    await this.loadValue(false);

    this.scheduleRefresh(() => {
      void this.loadValue(true);
    });
  }

  private scheduleRefresh(callback: () => void): void {
    const refreshMode = this.config.refresh ?? "open";
    const interval = /^interval:(\d+)$/.exec(refreshMode);
    if (interval) {
      const seconds = Math.max(30, Number(interval[1]));
      this.registerInterval(window.setInterval(callback, seconds * 1000));
    }
  }

  private async getTool(slug = this.config.tool): Promise<ComposioTool> {
    if (!slug) throw new Error("Falta `tool`.");
    const cached = this.plugin.tools.find((tool) => tool.slug === slug);
    if (cached) return cached;
    const tool = await this.plugin.client.getTool(slug);
    this.plugin.tools.push(tool);
    return tool;
  }

  private async loadValue(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    try {
      await this.loadValueInner(force);
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }

  private async loadValueInner(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    const tool = await this.getTool();
    if (isWriteTool(tool)) {
      this.valueEl.setText("Los bloques `value` solo admiten tools de lectura.");
      this.valueEl.addClass("composio-block-error");
      return;
    }

    const args = (await this.resolveValue(this.config.args ?? {})) as Record<
      string,
      unknown
    >;
    const cacheKey = `${tool.slug}:${JSON.stringify(args)}`;
    const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
    const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

    if (cached) {
      this.renderValue(tool, cached.result, cached.at);
      return;
    }

    if (this.statusEl) this.statusEl.setText("Cargando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args);
      this.plugin.setCachedBlock(cacheKey, result);
      this.renderValue(tool, result, Date.now());
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }

  private async loadList(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    try {
      await this.loadListInner(force);
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }

  private async loadListInner(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    const kind = this.config.type === "table" ? "table" : "list";
    const tool = await this.getTool();
    if (isWriteTool(tool)) {
      this.valueEl.setText(`Los bloques \`${kind}\` solo admiten tools de lectura.`);
      this.valueEl.addClass("composio-block-error");
      return;
    }

    const args = (await this.resolveValue(this.config.args ?? {})) as Record<
      string,
      unknown
    >;
    const cacheKey = `${tool.slug}:${JSON.stringify(args)}`;
    const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
    const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

    if (cached) {
      this.renderCollection(tool, cached.result, cached.at);
      return;
    }

    if (this.statusEl) this.statusEl.setText("Cargando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args);
      this.plugin.setCachedBlock(cacheKey, result);
      this.renderCollection(tool, result, Date.now());
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }

  private async loadFields(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    try {
      await this.loadFieldsInner(force);
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }

  private async loadFieldsInner(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    const tool = await this.getTool();
    if (isWriteTool(tool)) {
      this.valueEl.setText("Los bloques `fields` solo admiten tools de lectura.");
      this.valueEl.addClass("composio-block-error");
      return;
    }

    const args = (await this.resolveValue(this.config.args ?? {})) as Record<
      string,
      unknown
    >;
    const cacheKey = `${tool.slug}:${JSON.stringify(args)}`;
    const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
    const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

    if (cached) {
      this.renderFields(tool, cached.result, cached.at);
      return;
    }

    if (this.statusEl) this.statusEl.setText("Cargando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args);
      this.plugin.setCachedBlock(cacheKey, result);
      this.renderFields(tool, result, Date.now());
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }

  private renderFields(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(result.error || "La tool devolvió un error.");
      return;
    }

    const props = Array.isArray(this.config.props) ? this.config.props : [];
    if (props.length === 0) {
      this.renderError("El bloque `fields` necesita una lista `props`.");
      return;
    }

    const data = result.data ?? result;
    const list = this.valueEl.createDiv({ cls: "composio-fields" });

    for (const prop of props) {
      if (!prop?.path && !prop?.template) continue;
      const row = list.createDiv({ cls: "composio-field-row" });
      row.createSpan({
        text: prop.label || prop.path || "",
        cls: "composio-field-name",
      });
      const valueEl = row.createSpan({ cls: "composio-field-value" });

      const raw = prop.template
        ? renderTemplate(prop.template, data)
        : getByPath(data, prop.path);
      if (raw === undefined || raw === null || raw === "") {
        valueEl.setText("—");
        valueEl.addClass("is-empty");
        continue;
      }

      const prefix = prop.prefix ?? "";
      const suffix = prop.suffix ?? "";
      const text = asText(raw);
      const display = `${prefix}${text}${suffix}`;
      const format = prop.format ?? "text";

      if (format === "badge") {
        const badge = valueEl.createSpan({ text: display, cls: "composio-badge" });
        const color = prop.map?.[asText(raw)];
        if (color) badge.addClass(`is-${color}`);
      } else if (format === "link") {
        const href = safeHref(prop.hrefPath ? getByPath(data, prop.hrefPath) : raw);
        if (href) {
          const link = valueEl.createEl("a", { text: display, href });
          link.rel = "noopener";
        } else {
          valueEl.setText(display);
        }
      } else if (format === "json") {
        valueEl.createEl("pre", { text: asText(raw) });
      } else {
        valueEl.setText(
          formatScalar(raw, { format, prefix, suffix, decimals: prop.decimals }),
        );
      }
    }

    if (this.statusEl) {
      this.statusEl.setText(`Actualizado ${new Date(at).toLocaleTimeString("es-ES")}`);
    }
    if (this.config.id) this.plugin.setBlockValue(this.config.id, this.valueEl.textContent ?? "");
    this.valueEl.title = `${tool.slug} · ${props.length} campos`;
  }

  private renderListData(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(result.error || "La tool devolvió un error.");
      return;
    }

    const data = result.data ?? result;
    const raw = this.config.path ? getByPath(data, this.config.path) : data;
    if (!Array.isArray(raw)) {
      this.renderError("La tool no devolvió una lista. Revisa `path`.");
      return;
    }

    const limit = Math.min(Math.max(this.config.limit ?? 50, 1), 200);
    const items = raw.slice(0, limit);
    if (items.length === 0) {
      this.valueEl.setText(this.config.empty ?? "Sin resultados.");
    } else {
      const list = this.valueEl.createEl("ul", { cls: "composio-list-block" });
      for (const item of items) {
        const li = list.createEl("li");
        const title = this.config.item
          ? renderTemplate(this.config.item, item)
          : asText(item);
        const href = this.config.link
          ? safeHref(renderTemplate(this.config.link, item))
          : null;
        if (href) {
          const link = li.createEl("a", { text: title, href });
          link.rel = "noopener";
        } else {
          li.createSpan({ text: title });
        }
        if (this.config.subtitle) {
          li.createDiv({
            text: renderTemplate(this.config.subtitle, item),
            cls: "composio-list-sub",
          });
        }
      }
    }

    if (this.statusEl) {
      this.statusEl.setText(
        `${raw.length} elementos · ${new Date(at).toLocaleTimeString("es-ES")}`,
      );
    }
    if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
    this.valueEl.title = `${tool.slug} · ${raw.length} elementos`;
  }

  private renderCollection(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (this.config.type === "table") this.renderTableData(tool, result, at);
    else this.renderListData(tool, result, at);
  }

  private renderTableData(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(result.error || "La tool devolvió un error.");
      return;
    }

    const data = result.data ?? result;
    const raw = this.config.path ? getByPath(data, this.config.path) : data;
    if (!Array.isArray(raw)) {
      this.renderError("La tool no devolvió una lista. Revisa `path`.");
      return;
    }

    const columns = Array.isArray(this.config.columns) ? this.config.columns : [];
    if (columns.length === 0) {
      this.renderError("El bloque `table` necesita `columns`.");
      return;
    }

    const limit = Math.min(Math.max(this.config.limit ?? 50, 1), 200);
    const rows = raw.slice(0, limit);

    if (rows.length === 0) {
      this.valueEl.setText(this.config.empty ?? "Sin resultados.");
    } else {
      const table = this.valueEl.createEl("table", { cls: "composio-table" });
      const head = table.createEl("thead").createEl("tr");
      for (const column of columns) {
        head.createEl("th", { text: column.label || column.path });
      }
      const body = table.createEl("tbody");
      for (const item of rows) {
        const tr = body.createEl("tr");
        for (const column of columns) {
          const td = tr.createEl("td");
          const value = getByPath(item, column.path);
          const text = formatScalar(value, { format: column.format });
          const href =
            column.link && this.config.link
              ? safeHref(renderTemplate(this.config.link, item))
              : null;
          if (href) {
            const link = td.createEl("a", { text, href });
            link.rel = "noopener";
          } else {
            td.setText(text);
          }
        }
      }
    }

    if (this.statusEl) {
      this.statusEl.setText(
        `${raw.length} elementos · ${new Date(at).toLocaleTimeString("es-ES")}`,
      );
    }
    if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
    this.valueEl.title = `${tool.slug} · ${raw.length} elementos`;
  }

  private renderValue(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(result.error || "La tool devolvió un error.");
      return;
    }

    const data = result.data ?? result;
    let raw: unknown;
    if (this.config.template) {
      raw = renderTemplate(this.config.template, data);
    } else if (this.config.path) {
      raw = getByPath(data, this.config.path);
      if (raw === undefined) raw = getByPath(result, this.config.path);
    } else {
      raw = data;
    }

    const format = this.config.format ?? "text";
    const text = asText(raw);
    const display = `${this.config.prefix ?? ""}${text}${this.config.suffix ?? ""}`;

    if (format === "number") {
      const number = Number(raw);
      const formatted = Number.isNaN(number)
        ? display
        : new Intl.NumberFormat("es-ES", {
            maximumFractionDigits: this.config.decimals ?? 2,
          }).format(number);
      this.valueEl.setText(`${this.config.prefix ?? ""}${formatted}${this.config.suffix ?? ""}`);
    } else if (format === "date") {
      const date = raw instanceof Date ? raw : new Date(String(raw));
      const formatted = Number.isNaN(date.getTime())
        ? display
        : date.toLocaleString("es-ES");
      this.valueEl.setText(`${this.config.prefix ?? ""}${formatted}${this.config.suffix ?? ""}`);
    } else if (format === "boolean") {
      this.valueEl.setText(`${this.config.prefix ?? ""}${raw ? "Sí" : "No"}${this.config.suffix ?? ""}`);
    } else if (format === "badge") {
      this.renderBadge(display, String(raw));
    } else if (format === "link") {
      const href = safeHref(
        this.config.hrefPath ? getByPath(data, this.config.hrefPath) : raw,
      );
      if (href) {
        const link = this.valueEl.createEl("a", { text: display, href });
        link.rel = "noopener";
      } else {
        this.valueEl.setText(display);
      }
    } else if (format === "list" && Array.isArray(raw)) {
      const list = this.valueEl.createEl("ul");
      for (const item of raw.slice(0, 100)) {
        const line = this.config.item
          ? renderTemplate(this.config.item, item)
          : asText(item);
        list.createEl("li", { text: line });
      }
    } else if (format === "json") {
      this.valueEl.createEl("pre", { text: asText(raw) });
    } else {
      this.valueEl.setText(display);
    }

    if (this.statusEl) {
      this.statusEl.setText(`Actualizado ${new Date(at).toLocaleTimeString("es-ES")}`);
    }
    if (this.config.id) {
      this.plugin.setBlockValue(this.config.id, display);
    }
    this.valueEl.title = `${tool.slug} · ${JSON.stringify(data).slice(0, 500)}`;
  }

  private renderBadge(text: string, raw: string): void {
    if (!this.valueEl) return;
    const badge = this.valueEl.createSpan({
      text,
      cls: "composio-badge",
    });
    const color = this.config.map?.[raw];
    if (color) badge.addClass(`is-${color}`);
  }

  private renderError(message: string): void {
    if (this.valueEl) {
      this.valueEl.empty();
      this.valueEl.addClass("composio-block-error");
      this.valueEl.setText(message);
    }
    if (this.statusEl) this.statusEl.setText("Error");
  }

  private async renderButton(root: HTMLElement): Promise<void> {
    if (this.config.description) {
      root.createDiv({
        text: this.config.description,
        cls: "composio-block-desc",
      });
    }

    const actions = root.createDiv({ cls: "composio-block-actions" });
    const resultEl = root.createEl("pre", { cls: "composio-block-result" });
    resultEl.setText("");
    const writeDisabled = await this.renderAction(actions, this.config, resultEl);
    if (writeDisabled) {
      root.createDiv({
        text: "Acciones de escritura desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
    }
  }

  private async renderActions(root: HTMLElement): Promise<void> {
    const configs = Array.isArray(this.config.buttons) ? this.config.buttons : [];
    if (configs.length === 0) {
      root.createDiv({
        text: "El bloque `actions` necesita una lista `buttons`.",
        cls: "composio-block-error",
      });
      return;
    }
    if (this.config.description) {
      root.createDiv({
        text: this.config.description,
        cls: "composio-block-desc",
      });
    }

    const actions = root.createDiv({ cls: "composio-block-actions" });
    const resultEl = root.createEl("pre", { cls: "composio-block-result" });
    resultEl.setText("");
    let writeDisabled = false;
    for (const config of configs) {
      if (!config.tool) continue;
      writeDisabled =
        (await this.renderAction(actions, config, resultEl)) || writeDisabled;
    }
    if (writeDisabled) {
      root.createDiv({
        text: "Algunas acciones de escritura están desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
    }
  }

  private async renderForm(root: HTMLElement): Promise<void> {
    if (this.config.description) {
      root.createDiv({ text: this.config.description, cls: "composio-block-desc" });
    }

    let tool: ComposioTool;
    try {
      tool = await this.getTool();
    } catch (error) {
      root.createDiv({ text: errorMessage(error), cls: "composio-block-error" });
      return;
    }

    const write = isWriteTool(tool);
    if (write && !this.plugin.settings.allowWriteActions) {
      root.createDiv({
        text: "Acciones de escritura desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
      return;
    }

    const fields = Array.isArray(this.config.fields) ? this.config.fields : [];
    if (fields.length === 0) {
      root.createDiv({
        text: "El bloque `form` necesita una lista `fields`.",
        cls: "composio-block-error",
      });
      return;
    }

    const form = root.createDiv({ cls: "composio-block-form" });
    const inputs: Record<
      string,
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    > = {};

    for (const field of fields) {
      if (!field?.key) continue;
      const wrapper = form.createDiv({ cls: "composio-field" });
      wrapper.createEl("label", { text: field.label || field.key });
      const type = field.type ?? "text";
      let input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

      if (type === "select") {
        const select = wrapper.createEl("select");
        select.createEl("option", { text: "—", value: "" });
        for (const option of field.options ?? []) {
          select.createEl("option", { text: asText(option), value: asText(option) });
        }
        if (field.default !== undefined) select.value = asText(field.default);
        input = select;
      } else if (type === "textarea") {
        const textarea = wrapper.createEl("textarea");
        textarea.rows = 3;
        if (field.placeholder) textarea.placeholder = field.placeholder;
        if (field.default !== undefined) textarea.value = asText(field.default);
        input = textarea;
      } else if (type === "number") {
        const number = wrapper.createEl("input", { type: "number" });
        if (field.placeholder) number.placeholder = field.placeholder;
        if (field.default !== undefined) number.value = asText(field.default);
        input = number;
      } else if (type === "checkbox") {
        const checkbox = wrapper.createEl("input", { type: "checkbox" });
        checkbox.checked = field.default === true;
        input = checkbox;
      } else {
        const text = wrapper.createEl("input", { type: "text" });
        if (field.placeholder) text.placeholder = field.placeholder;
        if (field.default !== undefined) text.value = asText(field.default);
        input = text;
      }
      input.addClass("composio-form-input");
      inputs[field.key] = input;
    }

    const actions = root.createDiv({ cls: "composio-block-actions" });
    const submit = actions.createEl("button", {
      text: this.config.submit || "Ejecutar",
      cls: "mod-cta",
    });
    const resultEl = root.createEl("pre", { cls: "composio-block-result" });
    resultEl.setText("");

    submit.onclick = () => {
      void this.runForm(tool, write, fields, inputs, submit, resultEl);
    };
  }

  private collectForm(
    fields: ComposioFormField[],
    inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ): Record<string, unknown> {
    const values: Record<string, unknown> = {};
    for (const field of fields) {
      const input = inputs[field.key];
      if (!input) continue;
      if (input instanceof HTMLInputElement && input.type === "checkbox") {
        values[field.key] = input.checked;
        continue;
      }
      const raw = input.value.trim();
      if (!raw) {
        if (field.required) {
          throw new Error(`Falta el campo obligatorio: ${field.label || field.key}`);
        }
        continue;
      }
      values[field.key] = field.type === "number" ? Number(raw) : raw;
    }
    return values;
  }

  private async runForm(
    tool: ComposioTool,
    write: boolean,
    fields: ComposioFormField[],
    inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    button: HTMLButtonElement,
    resultEl: HTMLElement,
  ): Promise<void> {
    let args: Record<string, unknown>;
    try {
      const values = this.collectForm(fields, inputs);
      args = {
        ...((await this.resolveValue(this.config.args ?? {})) as Record<string, unknown>),
        ...values,
      };
    } catch (error) {
      resultEl.setText(errorMessage(error));
      resultEl.addClass("composio-block-error");
      return;
    }

    if (write) {
      new ConfirmActionModal(
        this.plugin.app,
        this.config.label || tool.name || tool.slug,
        args,
        () => {
          void this.executeAction(tool, args, this.config, button, resultEl);
        },
      ).open();
      return;
    }

    await this.executeAction(tool, args, this.config, button, resultEl);
  }

  private insertPayload(payload: string, config: ComposioButtonConfig): void {
    const text =
      config.insertFormat === "text" ? payload : "```json\n" + payload + "\n```\n";
    if (config.insert === "end") {
      const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
      if (!(file instanceof TFile)) {
        new Notice("No se encontró la nota de origen.");
        return;
      }
      void this.plugin.app.vault.append(file, "\n" + text);
      new Notice("Resultado añadido al final de la nota.");
      return;
    }
    const view = this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view) {
      new Notice("Abre una nota para insertar el resultado.");
      return;
    }
    view.editor.replaceSelection(text);
    new Notice("Resultado insertado en la nota.");
  }

  private async renderAction(
    parent: HTMLElement,
    config: ComposioButtonConfig,
    resultEl: HTMLElement,
  ): Promise<boolean> {
    let tool: ComposioTool;
    try {
      tool = await this.getTool(config.tool);
    } catch (error) {
      parent.createDiv({ text: errorMessage(error), cls: "composio-block-error" });
      return false;
    }
    const button = parent.createEl("button", {
      text: config.label || tool.name || tool.slug,
    });
    button.title = config.description ?? tool.description ?? tool.slug;
    if (config.variant === "danger") button.addClass("mod-warning");
    else button.addClass("mod-cta");

    const write = isWriteTool(tool);
    const disabled = write && !this.plugin.settings.allowWriteActions;
    if (disabled) button.disabled = true;

    button.onclick = () => {
      void this.runAction(tool, config, button, resultEl);
    };
    return disabled;
  }

  private async runAction(
    tool: ComposioTool,
    config: ComposioButtonConfig,
    button: HTMLButtonElement,
    resultEl: HTMLElement,
  ): Promise<void> {
    const args = (await this.resolveValue(config.args ?? {})) as Record<
      string,
      unknown
    >;
    const write = isWriteTool(tool);
    if (write && config.confirm !== false) {
      new ConfirmActionModal(
        this.plugin.app,
        config.label || tool.name || tool.slug,
        args,
        () => {
          void this.executeAction(tool, args, config, button, resultEl);
        },
      ).open();
      return;
    }
    await this.executeAction(tool, args, config, button, resultEl);
  }

  private async executeAction(
    tool: ComposioTool,
    args: Record<string, unknown>,
    config: ComposioButtonConfig,
    button: HTMLButtonElement,
    resultEl: HTMLElement,
  ): Promise<void> {
    button.disabled = true;
    resultEl.setText("Ejecutando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args);
      if (isExecutionFailed(result)) {
        const message = result.error || "La tool devolvió un error.";
        resultEl.setText(message);
        resultEl.addClass("composio-block-error");
        new Notice(`Composio: ${message}`);
        return;
      }
      const pretty = JSON.stringify(result.data ?? result, null, 2);
      resultEl.removeClass("composio-block-error");
      resultEl.setText(pretty);
      const mode = config.result ?? "inline";
      if (mode === "notice" || mode === "both") {
        new Notice(
          config.successMessage || `Composio: ${tool.name || tool.slug} ejecutada.`,
        );
      }
      if (config.id) this.plugin.setBlockValue(config.id, pretty);
      if (config.insert) this.insertPayload(pretty, config);
    } catch (error) {
      const message = errorMessage(error);
      resultEl.setText(message);
      resultEl.addClass("composio-block-error");
      new Notice(`Composio: ${message}`);
    } finally {
      button.disabled = false;
    }
  }

  private async resolveValue(value: unknown): Promise<unknown> {
    if (typeof value === "string") return this.resolveVariables(value);
    if (Array.isArray(value)) {
      return Promise.all(value.map((item) => this.resolveValue(item)));
    }
    if (isRecord(value)) {
      const out: Record<string, unknown> = {};
      for (const [key, item] of Object.entries(value)) {
        out[key] = await this.resolveValue(item);
      }
      return out;
    }
    return value;
  }

  private async resolveVariables(text: string): Promise<string> {
    const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
    const tfile = file instanceof TFile ? file : null;
    const content = tfile ? await this.plugin.app.vault.cachedRead(tfile) : "";
    const frontmatter = tfile
      ? ((this.plugin.app.metadataCache.getFileCache(tfile)?.frontmatter ?? {}) as Record<
          string,
          unknown
        >)
      : {};
    const activeView = this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
    const selection =
      activeView && activeView.file?.path === this.ctx.sourcePath
        ? activeView.editor.getSelection()
        : "";
    const now = new Date();

    return text.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (match, rawKey: string) => {
      const key = rawKey.trim();
      switch (key) {
        case "title":
          return tfile?.basename ?? "";
        case "file":
          return tfile?.name ?? "";
        case "path":
          return this.ctx.sourcePath;
        case "content":
          return content;
        case "body":
          return content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
        case "selection":
          return selection;
        case "date":
          return now.toLocaleDateString("es-ES");
        case "time":
          return now.toLocaleTimeString("es-ES");
        case "datetime":
          return now.toLocaleString("es-ES");
        default:
          if (key.startsWith("frontmatter.")) {
            return asText(frontmatter[key.slice(12)]);
          }
          if (key.startsWith("value:")) {
            return this.plugin.getBlockValue(key.slice(6)) ?? "";
          }
          return match;
      }
    });
  }
}
