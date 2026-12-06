import {
  App,
  ItemView,
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  MarkdownView,
  Modal,
  Notice,
  Plugin,
  PluginSettingTab,
  Setting,
  TFile,
  TextComponent,
  WorkspaceLeaf,
  parseYaml,
} from "obsidian";
import {
  ComposioClient,
  ComposioError,
  ComposioExecutionResult,
  ComposioProject,
  ComposioSettings,
  ComposioTool,
  ComposioToolkitStatus,
  JsonSchemaProperty,
} from "./composio";
import { decryptSecret, encryptSecret, isEncryptionAvailable } from "./secure";

const VIEW_TYPE = "composio-tools-view";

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

  onunload(): void {
    this.app.workspace.detachLeavesOfType(VIEW_TYPE);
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

export class ComposioView extends ItemView {
  plugin: ComposioToolsPlugin;
  private tools: ComposioTool[] = [];
  private selectedSlug: string | null = null;
  private search = "";
  private listEl: HTMLElement | null = null;
  private detailEl: HTMLElement | null = null;
  private formValues: Record<
    string,
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  > = {};
  private resultEl: HTMLElement | null = null;
  private lastResult: unknown = null;
  private mode: "tools" | "connections" = "tools";
  private toolkits: ComposioToolkitStatus[] = [];
  private toolkitsLoaded = false;
  private toolkitsLoading = false;
  private toolkitSearch = "";
  private toolkitError = "";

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
    await this.render();
    if (
      !this.tools.length &&
      !this.plugin.toolsLoaded &&
      this.plugin.settings.projectApiKey.trim()
    ) {
      await this.refresh();
    }
  }

  private async render(): Promise<void> {
    const root = this.contentEl;
    root.empty();
    root.addClass("composio-view");

    const header = root.createDiv({ cls: "composio-header" });
    header.createEl("h4", { text: "Composio" });
    const actions = header.createDiv({ cls: "composio-header-actions" });
    const refresh = actions.createEl("button", { text: "Refrescar" });
    refresh.onclick = () => {
      if (this.mode === "connections") void this.refreshToolkits();
      else void this.refresh();
    };
    const settings = actions.createEl("button", { text: "Ajustes" });
    settings.onclick = () => this.plugin.openSettings();

    const tabs = root.createDiv({ cls: "composio-tabs" });
    const toolsTab = tabs.createEl("button", {
      text: "Herramientas",
      cls: "composio-tab" + (this.mode === "tools" ? " is-active" : ""),
    });
    toolsTab.onclick = () => {
      if (this.mode === "tools") return;
      this.mode = "tools";
      void this.render();
    };
    const connectionsTab = tabs.createEl("button", {
      text: "Conexiones",
      cls: "composio-tab" + (this.mode === "connections" ? " is-active" : ""),
    });
    connectionsTab.onclick = () => {
      if (this.mode === "connections") return;
      this.mode = "connections";
      void this.render();
    };

    if (!this.plugin.settings.projectApiKey.trim()) {
      const empty = root.createDiv({ cls: "composio-empty" });
      empty.createEl("p", {
        text: "Falta la Project API key. Añádela en Ajustes para crear una sesión y cargar tus herramientas.",
      });
      empty.createEl("p", {
        text: "La Organization API key es opcional y solo sirve para listar proyectos.",
        cls: "composio-hint",
      });
      const button = empty.createEl("button", { text: "Abrir ajustes" });
      button.onclick = () => this.plugin.openSettings();
      return;
    }

    if (this.mode === "connections") {
      this.renderConnections(root);
      return;
    }

    if (!this.tools.length && !this.plugin.toolsLoaded) {
      const empty = root.createDiv({ cls: "composio-empty" });
      empty.createEl("p", { text: "Configuración lista. Carga tus herramientas de Composio." });
      const button = empty.createEl("button", { text: "Cargar herramientas" });
      button.onclick = () => {
        void this.refresh();
      };
      return;
    }

    const status = root.createDiv({ cls: "composio-status" });
    const project = this.plugin.settings.projectName || this.plugin.settings.projectId || "proyecto actual";
    status.setText(
      `${project} · ${this.plugin.settings.userId} · ${this.tools.length} herramientas`,
    );
    if (!this.plugin.settings.toolkits.trim()) {
      root.createEl("div", {
        text: "Consejo: limita Toolkits permitidos en Ajustes para cargar solo las apps que uses.",
        cls: "composio-hint",
      });
    }

    const search = root.createEl("input", {
      cls: "composio-search",
      type: "text",
      placeholder: "Buscar herramienta por nombre, toolkit o descripción…",
    });
    search.value = this.search;
    search.oninput = () => {
      this.search = search.value;
      this.renderList();
    };

    const main = root.createDiv({ cls: "composio-main" });
    this.listEl = main.createDiv({ cls: "composio-list" });
    this.detailEl = main.createDiv({ cls: "composio-detail" });

    if (!this.selectedSlug && this.tools.length > 0) {
      this.selectedSlug = this.tools[0].slug;
    }
    this.renderList();
    this.renderDetail();
  }

  private renderList(): void {
    if (!this.listEl) return;
    this.listEl.empty();
    const query = this.search.trim().toLowerCase();
    const filtered = this.tools.filter((tool) => {
      if (!query) return true;
      const text = [
        tool.slug,
        tool.name,
        tool.description,
        tool.toolkit?.slug,
        tool.toolkit?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return text.includes(query);
    });

    if (filtered.length === 0) {
      this.listEl.createEl("div", { text: "Sin resultados.", cls: "composio-hint" });
      return;
    }

    const visible = filtered.slice(0, 250);
    for (const tool of visible) {
      const item = this.listEl.createEl("button", {
        cls: "composio-tool-item" + (tool.slug === this.selectedSlug ? " is-selected" : ""),
      });
      item.createEl("div", { text: tool.name || tool.slug, cls: "composio-tool-name" });
      const meta = tool.toolkit?.name ? `${tool.toolkit.name} · ${tool.slug}` : tool.slug;
      item.createEl("div", {
        text: meta + (tool.no_auth ? " · sin conexión" : ""),
        cls: "composio-tool-meta",
      });
      item.onclick = () => {
        this.selectedSlug = tool.slug;
        this.renderList();
        this.renderDetail();
      };
    }

    if (filtered.length > visible.length) {
      this.listEl.createEl("div", {
        text: `Mostrando ${visible.length} de ${filtered.length}. Afina la búsqueda.`,
        cls: "composio-hint",
      });
    }
  }

  private renderDetail(): void {
    if (!this.detailEl) return;
    this.detailEl.empty();
    this.formValues = {};
    this.resultEl = null;
    this.lastResult = null;

    const tool = this.tools.find((item) => item.slug === this.selectedSlug);
    if (!tool) {
      this.detailEl.createEl("p", { text: "Elige una herramienta de la lista.", cls: "composio-hint" });
      return;
    }

    this.detailEl.createEl("h3", { text: tool.name || tool.slug });
    const meta = [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · ");
    this.detailEl.createEl("div", { text: meta, cls: "composio-tool-meta" });
    if (tool.description) {
      this.detailEl.createEl("p", { text: tool.description, cls: "composio-detail-desc" });
    }

    const schema = tool.input_parameters;
    const properties = schema?.properties ?? {};
    const required = new Set(Array.isArray(schema?.required) ? schema.required : []);
    const entries = Object.entries(properties);

    if (entries.length === 0) {
      this.detailEl.createEl("p", { text: "Esta herramienta no necesita argumentos.", cls: "composio-hint" });
    } else {
      const form = this.detailEl.createDiv({ cls: "composio-form" });
      for (const [key, property] of entries) {
        this.renderField(form, key, property, required.has(key));
      }
    }

    const actions = this.detailEl.createDiv({ cls: "composio-actions" });
    const useNote = actions.createEl("button", { text: "Usar nota actual" });
    useNote.onclick = () => {
      void this.useActiveNote();
    };
    const execute = actions.createEl("button", { text: "Ejecutar", cls: "mod-cta" });
    execute.onclick = () => {
      void this.execute(tool);
    };
    const insert = actions.createEl("button", { text: "Insertar resultado" });
    insert.onclick = () => this.insertResult();

    this.resultEl = this.detailEl.createEl("pre", { cls: "composio-result" });
    this.resultEl.setText("El resultado aparecerá aquí.");
  }

  private renderField(
    parent: HTMLElement,
    key: string,
    property: JsonSchemaProperty,
    required: boolean,
  ): void {
    const field = parent.createDiv({ cls: "composio-field" });
    field.createEl("label", { text: key + (required ? " *" : "") });
    if (property.description) {
      field.createEl("div", { text: property.description, cls: "composio-field-desc" });
    }

    let input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

    if (Array.isArray(property.enum) && property.enum.length > 0) {
      const select = field.createEl("select");
      select.createEl("option", { text: "—", value: "" });
      for (const value of property.enum) {
        select.createEl("option", { text: String(value), value: String(value) });
      }
      if (typeof property.default === "string") select.value = property.default;
      input = select;
    } else if (property.type === "boolean") {
      const checkbox = field.createEl("input", { type: "checkbox" });
      if (property.default === true) checkbox.checked = true;
      input = checkbox;
    } else if (property.type === "number" || property.type === "integer") {
      const number = field.createEl("input", { type: "number" });
      if (typeof property.default === "number") number.value = String(property.default);
      input = number;
    } else if (property.type === "object" || property.type === "array") {
      const textarea = field.createEl("textarea");
      textarea.rows = 3;
      textarea.placeholder = "JSON";
      if (property.default !== undefined) {
        textarea.value = JSON.stringify(property.default, null, 2);
      }
      input = textarea;
    } else {
      const long = /content|body|text|message|markdown|note|description|prompt/i.test(key);
      const text = long ? field.createEl("textarea") : field.createEl("input", { type: "text" });
      if (long) (text as HTMLTextAreaElement).rows = 4;
      if (typeof property.default === "string") text.value = property.default;
      input = text;
    }

    this.formValues[key] = input;
  }

  private collectArgs(tool: ComposioTool): Record<string, unknown> {
    const schema = tool.input_parameters;
    const properties = schema?.properties ?? {};
    const required = new Set(Array.isArray(schema?.required) ? schema.required : []);
    const args: Record<string, unknown> = {};

    for (const [key, property] of Object.entries(properties)) {
      const input = this.formValues[key];
      if (!input) continue;
      let raw: string | boolean;
      if (input instanceof HTMLInputElement && input.type === "checkbox") {
        raw = input.checked;
      } else {
        raw = input.value;
      }

      if (typeof raw === "string" && raw.trim() === "") {
        if (required.has(key)) throw new Error(`Falta el campo obligatorio: ${key}`);
        continue;
      }

      if (property.type === "number" || property.type === "integer") {
        const number = Number(raw);
        if (Number.isNaN(number)) throw new Error(`${key} debe ser un número.`);
        args[key] = number;
      } else if (property.type === "boolean") {
        args[key] = Boolean(raw);
      } else if (property.type === "object" || property.type === "array") {
        try {
          args[key] = JSON.parse(String(raw));
        } catch {
          throw new Error(`${key} no es JSON válido.`);
        }
      } else {
        args[key] = raw;
      }
    }

    return args;
  }

  private async useActiveNote(): Promise<void> {
    const file = this.app.workspace.getActiveFile();
    if (!file) {
      new Notice("Abre una nota antes de usar esta acción.");
      return;
    }
    const text = await this.app.vault.read(file);
    let filled = 0;
    for (const [key, input] of Object.entries(this.formValues)) {
      if (!/content|body|text|message|markdown|note|description|prompt/i.test(key)) continue;
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
        input.value = text;
        filled += 1;
      }
    }
    new Notice(
      filled > 0
        ? `Nota insertada en ${filled} campo(s).`
        : "Esta herramienta no tiene campos de contenido.",
    );
  }

  private async execute(tool: ComposioTool): Promise<void> {
    let args: Record<string, unknown>;
    try {
      args = this.collectArgs(tool);
    } catch (error) {
      new Notice(errorMessage(error));
      return;
    }

    if (this.resultEl) this.resultEl.setText("Ejecutando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args);
      this.lastResult = result;
      if (this.resultEl) this.resultEl.setText(JSON.stringify(result, null, 2));
      new Notice("Composio: herramienta ejecutada.");
    } catch (error) {
      const message = errorMessage(error);
      if (this.resultEl) this.resultEl.setText(message);
      new Notice(`Composio: ${message}`);
    }
  }

  private insertResult(): void {
    if (this.lastResult === null) {
      new Notice("Ejecuta una herramienta primero.");
      return;
    }
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view) {
      new Notice("Abre una nota para insertar el resultado.");
      return;
    }
    const text = "```json\n" + JSON.stringify(this.lastResult, null, 2) + "\n```\n";
    view.editor.replaceSelection(text);
    new Notice("Resultado insertado en la nota.");
  }

  private renderConnections(root: HTMLElement): void {
    const connected = this.toolkits.filter((toolkit) => this.isConnected(toolkit)).length;
    const status = root.createDiv({ cls: "composio-status" });
    status.setText(
      this.toolkitsLoaded
        ? `${connected} ${connected === 1 ? "conectada" : "conectadas"} de ${this.toolkits.length} · ${this.plugin.settings.userId}`
        : "Consultando conexiones…",
    );

    if (this.plugin.settings.toolkits.trim()) {
      root.createEl("div", {
        text: `Solo se listan los toolkits permitidos en Ajustes: ${this.plugin.settings.toolkits}.`,
        cls: "composio-hint",
      });
    }

    const search = root.createEl("input", {
      cls: "composio-search",
      type: "text",
      placeholder: "Buscar app por nombre o slug…",
    });
    search.value = this.toolkitSearch;

    const list = root.createDiv({ cls: "composio-connections" });

    const paint = () => {
      list.empty();
      if (this.toolkitError) {
        list.createEl("div", { text: this.toolkitError, cls: "composio-block-error" });
        return;
      }
      if (!this.toolkitsLoaded) {
        list.createEl("div", { text: "Cargando apps…", cls: "composio-hint" });
        return;
      }
      const query = this.toolkitSearch.trim().toLowerCase();
      const filtered = this.toolkits.filter((toolkit) => {
        if (!query) return true;
        return `${toolkit.name} ${toolkit.slug}`.toLowerCase().includes(query);
      });
      if (filtered.length === 0) {
        list.createEl("div", { text: "Sin resultados.", cls: "composio-hint" });
        return;
      }
      for (const toolkit of filtered.slice(0, 200)) {
        this.renderToolkit(list, toolkit, paint);
      }
      if (filtered.length > 200) {
        list.createEl("div", {
          text: `Mostrando 200 de ${filtered.length}. Afina la búsqueda.`,
          cls: "composio-hint",
        });
      }
    };

    search.oninput = () => {
      this.toolkitSearch = search.value;
      paint();
    };
    paint();

    if (!this.toolkitsLoaded && !this.toolkitsLoading) {
      void this.loadToolkits().then(paint);
    }
  }

  private isConnected(toolkit: ComposioToolkitStatus): boolean {
    const account = toolkit.connection?.connected_account ?? toolkit.connected_account ?? null;
    if (!account) return false;
    if (account.status) return account.status === "ACTIVE";
    return toolkit.connection?.is_active ?? true;
  }

  private renderToolkit(
    parent: HTMLElement,
    toolkit: ComposioToolkitStatus,
    repaint: () => void,
  ): void {
    const row = parent.createDiv({ cls: "composio-toolkit" });
    const logo = toolkit.meta?.logo;
    const initial = (toolkit.name || toolkit.slug).slice(0, 1).toUpperCase();
    const placeholder = () => {
      const box = document.createElement("div");
      box.className = "composio-toolkit-logo is-placeholder";
      box.setText(initial);
      return box;
    };
    if (logo) {
      const img = row.createEl("img", { cls: "composio-toolkit-logo" });
      img.src = logo;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => img.replaceWith(placeholder());
    } else {
      row.appendChild(placeholder());
    }

    const info = row.createDiv({ cls: "composio-toolkit-info" });
    info.createDiv({ text: toolkit.name || toolkit.slug, cls: "composio-toolkit-name" });
    const meta = [toolkit.slug];
    if (toolkit.is_no_auth) meta.push("sin conexión");
    info.createDiv({ text: meta.join(" · "), cls: "composio-tool-meta" });

    if (toolkit.is_no_auth) return;

    const action = row.createDiv({ cls: "composio-toolkit-action" });
    if (this.isConnected(toolkit)) {
      action.createEl("span", { text: "Conectada", cls: "composio-badge is-green" });
      return;
    }
    const connect = action.createEl("button", { text: "Conectar", cls: "mod-cta" });
    connect.onclick = () => {
      void this.connectToolkit(toolkit, action, repaint);
    };
  }

  private async connectToolkit(
    toolkit: ComposioToolkitStatus,
    action: HTMLElement,
    repaint: () => void,
  ): Promise<void> {
    action.empty();
    action.createEl("span", { text: "Abriendo…", cls: "composio-hint" });
    try {
      const accountId = await this.plugin.startToolkitConnection(toolkit.slug);
      action.empty();
      action.createEl("span", { text: "Esperando autorización…", cls: "composio-hint" });
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        new Notice(`Composio: ${toolkit.name || toolkit.slug} conectada.`);
        await this.loadToolkits();
        repaint();
        return;
      }
      new Notice(
        result === "PENDING"
          ? "Composio: no se confirmó la conexión. Revisa el navegador o el dashboard."
          : `Composio: la conexión terminó en estado ${result}.`,
      );
      action.empty();
      const retry = action.createEl("button", { text: "Reintentar" });
      retry.onclick = () => {
        void this.connectToolkit(toolkit, action, repaint);
      };
    } catch (error) {
      const message = errorMessage(error);
      new Notice(`Composio: ${message}`);
      action.empty();
      action.createEl("span", { text: message, cls: "composio-block-error" });
    }
  }

  private async loadToolkits(): Promise<void> {
    if (this.toolkitsLoading) return;
    this.toolkitsLoading = true;
    this.toolkitError = "";
    try {
      this.toolkits = await this.plugin.client.listToolkits();
      this.toolkitsLoaded = true;
    } catch (error) {
      this.toolkitError = errorMessage(error);
    } finally {
      this.toolkitsLoading = false;
    }
  }

  private async refreshToolkits(): Promise<void> {
    this.toolkitsLoaded = false;
    this.toolkitError = "";
    await this.loadToolkits();
    await this.render();
  }

  private async refresh(): Promise<void> {
    try {
      this.tools = await this.plugin.refreshTools(true);
      this.selectedSlug = this.tools[0]?.slug ?? null;
      await this.render();
    } catch (error) {
      new Notice(`Composio: ${errorMessage(error)}`);
    }
  }
}

class ConnectModal extends Modal {
  plugin: ComposioToolsPlugin;
  private toolkit = "gmail";
  private statusEl: HTMLElement | null = null;

  constructor(app: App, plugin: ComposioToolsPlugin) {
    super(app);
    this.plugin = plugin;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: "Conectar una app con Composio" });
    contentEl.createEl("p", {
      text: "Escribe el slug del toolkit (por ejemplo gmail, github, slack o notion). Se abrirá el Connect Link de Composio.",
    });

    new Setting(contentEl)
      .setName("Toolkit")
      .addText((text) =>
        text.setValue(this.toolkit).onChange((value) => {
          this.toolkit = value.trim();
        }),
      );

    new Setting(contentEl).addButton((button) =>
      button
        .setButtonText("Conectar")
        .setCta()
        .onClick(() => {
          void this.connect();
        }),
    );

    this.statusEl = contentEl.createEl("p", { cls: "composio-hint" });
  }

  private async connect(): Promise<void> {
    if (!this.toolkit) {
      new Notice("Escribe un toolkit.");
      return;
    }
    if (this.statusEl) this.statusEl.setText("Creando Connect Link…");
    try {
      const accountId = await this.plugin.startToolkitConnection(this.toolkit);
      if (this.statusEl) {
        this.statusEl.setText("Completa la conexión en el navegador. Esperando confirmación…");
      }
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        new Notice("Composio: cuenta conectada.");
        this.close();
        return;
      }
      new Notice(
        result === "PENDING"
          ? "Composio: no se confirmó la conexión. Revisa el navegador o el dashboard."
          : `Composio: la conexión terminó en estado ${result}.`,
      );
    } catch (error) {
      const message = errorMessage(error);
      if (this.statusEl) this.statusEl.setText(message);
      new Notice(`Composio: ${message}`);
    }
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

class ComposioSettingTab extends PluginSettingTab {
  plugin: ComposioToolsPlugin;
  private projects: ComposioProject[] = [];

  constructor(app: App, plugin: ComposioToolsPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Composio Tools" });
    containerEl.createEl("p", {
      text: "Conecta Obsidian con tus apps a través de Composio. La Organization API key es opcional; la Project API key es la que ejecuta las herramientas.",
    });
    containerEl.createEl("p", {
      text: isEncryptionAvailable()
        ? "Las API keys se guardan cifradas con el almacén seguro del sistema."
        : "Aviso: el almacén seguro no está disponible; las API keys no se guardarán.",
      cls: "setting-item-description",
    });

    new Setting(containerEl)
      .setName("URL base")
      .setDesc("Normalmente https://backend.composio.dev/api/v3.1")
      .addText((text) =>
        text.setValue(this.plugin.settings.baseUrl).onChange(async (value) => {
          this.plugin.settings.baseUrl = value.trim().replace(/\/+$/, "");
          await this.plugin.saveSettings();
        }),
      );

    let orgDraft = "";
    let orgText: TextComponent | null = null;
    new Setting(containerEl)
      .setName("Organization API key (opcional)")
      .setDesc("Sirve para listar los proyectos de tu organización. Se guarda cifrada.")
      .addText((text) => {
        orgText = text;
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.setPlaceholder(
          this.plugin.settings.orgApiKey ? "Guardada y cifrada" : "x-org-api-key",
        );
        text.onChange((value) => {
          orgDraft = value;
        });
      })
      .addButton((button) =>
        button.setButtonText("Guardar").onClick(async () => {
          if (await this.plugin.setOrgApiKey(orgDraft)) {
            orgDraft = "";
            orgText?.setValue("");
            new Notice("Composio: Organization API key guardada y cifrada.");
          }
        }),
      );

    new Setting(containerEl)
      .setName("Proyectos")
      .setDesc("Descubre los proyectos de la organización y elige uno.")
      .addButton((button) =>
        button.setButtonText("Descubrir").onClick(async () => {
          await this.discoverProjects();
        }),
      );

    if (this.projects.length > 0) {
      new Setting(containerEl)
        .setName("Proyecto")
        .setDesc("Se guarda para etiquetar la sesión. La Project API key se pega abajo.")
        .addDropdown((dropdown) => {
          dropdown.addOption("", "— elige un proyecto —");
          for (const project of this.projects) dropdown.addOption(project.id, project.name);
          dropdown.setValue(this.plugin.settings.projectId);
          dropdown.onChange(async (value) => {
            const project = this.projects.find((item) => item.id === value);
            this.plugin.settings.projectId = value;
            this.plugin.settings.projectName = project?.name ?? "";
            this.plugin.settings.sessionId = "";
            await this.plugin.saveSettings();
          });
        });
    }

    let projectDraft = "";
    let projectText: TextComponent | null = null;
    new Setting(containerEl)
      .setName("Project API key")
      .setDesc("Cópiala en Composio → Settings → Project Settings → API Keys. Se guarda cifrada.")
      .addText((text) => {
        projectText = text;
        text.inputEl.type = "password";
        text.inputEl.autocomplete = "off";
        text.setPlaceholder(
          this.plugin.settings.projectApiKey ? "Guardada y cifrada" : "ak_...",
        );
        text.onChange((value) => {
          projectDraft = value;
        });
      })
      .addButton((button) =>
        button.setButtonText("Guardar").onClick(async () => {
          if (await this.plugin.setProjectApiKey(projectDraft)) {
            projectDraft = "";
            projectText?.setValue("");
            new Notice("Composio: Project API key guardada y cifrada.");
          }
        }),
      );

    new Setting(containerEl)
      .setName("User ID")
      .setDesc("Identificador tuyo dentro del proyecto. Separa tus cuentas conectadas; no es un login.")
      .addText((text) =>
        text.setValue(this.plugin.settings.userId).onChange(async (value) => {
          this.plugin.settings.userId = value.trim() || "obsidian-user";
          this.plugin.settings.sessionId = "";
          await this.plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName("Toolkits permitidos")
      .setDesc("Lista separada por comas (gmail, github, slack…). Vacío = todos los toolkits.")
      .addText((text) =>
        text.setValue(this.plugin.settings.toolkits).onChange(async (value) => {
          this.plugin.settings.toolkits = value.trim();
          this.plugin.settings.sessionId = "";
          await this.plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName("Permitir acciones de escritura")
      .setDesc("Los bloques button podrán ejecutar tools de creación, edición o borrado, siempre con confirmación.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.allowWriteActions).onChange(async (value) => {
          this.plugin.settings.allowWriteActions = value;
          await this.plugin.saveSettings();
        }),
      );

    new Setting(containerEl)
      .setName("TTL de valores de bloque")
      .setDesc("Segundos que un bloque value reutiliza el dato antes de refrescarlo. 0 = siempre.")
      .addText((text) =>
        text
          .setValue(String(this.plugin.settings.blockCacheTtl))
          .onChange(async (value) => {
            const parsed = Number(value);
            if (!Number.isNaN(parsed) && parsed >= 0) {
              this.plugin.settings.blockCacheTtl = parsed;
              await this.plugin.saveSettings();
            }
          }),
      );

    new Setting(containerEl)
      .setName("Caché de bloques")
      .setDesc("Borra los valores y resultados guardados en memoria.")
      .addButton((button) =>
        button.setButtonText("Limpiar caché").onClick(() => {
          this.plugin.clearBlockCache();
          new Notice("Composio: caché de bloques limpiada.");
        }),
      );

    new Setting(containerEl)
      .setName("Conexión")
      .setDesc("Crea una sesión y comprueba que la Project API key funciona.")
      .addButton((button) =>
        button.setButtonText("Probar conexión").onClick(async () => {
          await this.testConnection();
        }),
      );

    new Setting(containerEl)
      .setName("Sesión")
      .setDesc("Borra el session_id guardado para forzar una sesión nueva.")
      .addButton((button) =>
        button.setButtonText("Borrar sesión").onClick(async () => {
          this.plugin.settings.sessionId = "";
          await this.plugin.saveSettings();
          new Notice("Composio: sesión borrada.");
        }),
      );

    containerEl.createEl("p", {
      text: "Si solo tienes una Project API key, puedes dejar la Organization API key vacía: el plugin usará directamente esa key.",
      cls: "setting-item-description",
    });
  }

  private async discoverProjects(): Promise<void> {
    try {
      this.projects = await this.plugin.client.listProjects();
      new Notice(`Composio: ${this.projects.length} proyectos encontrados.`);
      this.display();
    } catch (error) {
      new Notice(`Composio: ${errorMessage(error)}`);
    }
  }

  private async testConnection(): Promise<void> {
    try {
      const count = await this.plugin.client.validateProjectKey();
      new Notice(`Composio: conexión correcta. ${count} herramientas.`);
    } catch (error) {
      new Notice(`Composio: ${errorMessage(error)}`);
    }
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getByPath(value: unknown, path?: string): unknown {
  if (!path) return value;
  const parts = path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .map((part) => part.trim())
    .filter(Boolean);
  let current: unknown = value;
  for (const part of parts) {
    if (current === null || current === undefined) return undefined;
    if (Array.isArray(current)) {
      const index = Number(part);
      if (Number.isNaN(index)) return undefined;
      current = current[index];
    } else if (typeof current === "object") {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

function asText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

function safeHref(value: unknown): string | null {
  const text = asText(value).trim();
  return /^https?:\/\//i.test(text) ? text : null;
}

function renderTemplate(template: string, data: unknown): string {
  return template.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_match, key: string) => {
    const value = getByPath(data, key.trim());
    return value === undefined ? "" : asText(value);
  });
}

function isExecutionFailed(result: ComposioExecutionResult): boolean {
  const type = result.result_type ?? result.resultType;
  return type === "failed" || Boolean(result.error);
}

class ComposioBlock extends MarkdownRenderChild {
  private plugin: ComposioToolsPlugin;
  private ctx: MarkdownPostProcessorContext;
  private config: ComposioBlockConfig;
  private intervalId: number | null = null;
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
    try {
      const parsed = parseYaml(source);
      this.config = isRecord(parsed) ? (parsed as ComposioBlockConfig) : {};
    } catch {
      this.config = {};
    }
  }

  onload(): void {
    void this.render();
  }

  onunload(): void {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private async render(): Promise<void> {
    const root = this.containerEl;
    root.empty();
    root.addClass("composio-block");

    if (!this.config.tool && this.config.type !== "actions") {
      root.createEl("div", {
        text: "Bloque composio sin `tool`.",
        cls: "composio-block-error",
      });
      return;
    }

    const header = root.createDiv({ cls: "composio-block-header" });
    header.createEl("span", {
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
      root.createEl("div", {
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
      this.intervalId = window.setInterval(callback, seconds * 1000);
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

  private isWriteTool(tool: ComposioTool): boolean {
    const tags = (tool.tags ?? []).map((tag) => tag.toLowerCase());
    const readOnly = tags.some((tag) => tag.includes("readonly"));
    const write = tags.some((tag) =>
      /(create|update|delete|destructive|write)/.test(tag),
    );
    return write || (!readOnly && tags.length === 0);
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
    if (this.isWriteTool(tool)) {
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
    if (this.isWriteTool(tool)) {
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
    if (this.isWriteTool(tool)) {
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
      row.createEl("span", {
        text: prop.label || prop.path || "",
        cls: "composio-field-name",
      });
      const valueEl = row.createEl("span", { cls: "composio-field-value" });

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

      if (format === "number") {
        const number = Number(raw);
        valueEl.setText(
          Number.isNaN(number)
            ? display
            : `${prefix}${new Intl.NumberFormat("es-ES", {
                maximumFractionDigits: prop.decimals ?? 2,
              }).format(number)}${suffix}`,
        );
      } else if (format === "date") {
        const date = new Date(String(raw));
        valueEl.setText(
          Number.isNaN(date.getTime())
            ? display
            : `${prefix}${date.toLocaleDateString("es-ES")}${suffix}`,
        );
      } else if (format === "boolean") {
        valueEl.setText(`${prefix}${raw ? "Sí" : "No"}${suffix}`);
      } else if (format === "badge") {
        const badge = valueEl.createEl("span", { text: display, cls: "composio-badge" });
        const color = prop.map?.[String(raw)];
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
        valueEl.setText(display);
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
          li.createEl("span", { text: title });
        }
        if (this.config.subtitle) {
          li.createEl("div", {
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
          let text = asText(value);
          if (column.format === "date" && value) {
            const date = new Date(String(value));
            if (!Number.isNaN(date.getTime())) text = date.toLocaleDateString("es-ES");
          } else if (column.format === "number") {
            const number = Number(value);
            if (!Number.isNaN(number)) {
              text = new Intl.NumberFormat("es-ES").format(number);
            }
          } else if (column.format === "short") {
            text = text.slice(0, 7);
          } else if (column.format === "line") {
            text = text.split("\n")[0];
          }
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
    const badge = this.valueEl.createEl("span", {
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
      root.createEl("div", {
        text: this.config.description,
        cls: "composio-block-desc",
      });
    }

    const actions = root.createDiv({ cls: "composio-block-actions" });
    const resultEl = root.createEl("pre", { cls: "composio-block-result" });
    resultEl.setText("");
    const writeDisabled = await this.renderAction(actions, this.config, resultEl);
    if (writeDisabled) {
      root.createEl("div", {
        text: "Acciones de escritura desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
    }
  }

  private async renderActions(root: HTMLElement): Promise<void> {
    const configs = Array.isArray(this.config.buttons) ? this.config.buttons : [];
    if (configs.length === 0) {
      root.createEl("div", {
        text: "El bloque `actions` necesita una lista `buttons`.",
        cls: "composio-block-error",
      });
      return;
    }
    if (this.config.description) {
      root.createEl("div", {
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
      root.createEl("div", {
        text: "Algunas acciones de escritura están desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
    }
  }

  private async renderForm(root: HTMLElement): Promise<void> {
    if (this.config.description) {
      root.createEl("div", { text: this.config.description, cls: "composio-block-desc" });
    }

    let tool: ComposioTool;
    try {
      tool = await this.getTool();
    } catch (error) {
      root.createEl("div", { text: errorMessage(error), cls: "composio-block-error" });
      return;
    }

    const write = this.isWriteTool(tool);
    if (write && !this.plugin.settings.allowWriteActions) {
      root.createEl("div", {
        text: "Acciones de escritura desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
      return;
    }

    const fields = Array.isArray(this.config.fields) ? this.config.fields : [];
    if (fields.length === 0) {
      root.createEl("div", {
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
          select.createEl("option", { text: String(option), value: String(option) });
        }
        if (field.default !== undefined) select.value = String(field.default);
        input = select;
      } else if (type === "textarea") {
        const textarea = wrapper.createEl("textarea");
        textarea.rows = 3;
        if (field.placeholder) textarea.placeholder = field.placeholder;
        if (field.default !== undefined) textarea.value = String(field.default);
        input = textarea;
      } else if (type === "number") {
        const number = wrapper.createEl("input", { type: "number" });
        if (field.placeholder) number.placeholder = field.placeholder;
        if (field.default !== undefined) number.value = String(field.default);
        input = number;
      } else if (type === "checkbox") {
        const checkbox = wrapper.createEl("input", { type: "checkbox" });
        checkbox.checked = field.default === true;
        input = checkbox;
      } else {
        const text = wrapper.createEl("input", { type: "text" });
        if (field.placeholder) text.placeholder = field.placeholder;
        if (field.default !== undefined) text.value = String(field.default);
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
      parent.createEl("div", { text: errorMessage(error), cls: "composio-block-error" });
      return false;
    }
    const button = parent.createEl("button", {
      text: config.label || tool.name || tool.slug,
    });
    button.title = config.description ?? tool.description ?? tool.slug;
    if (config.variant === "danger") button.addClass("mod-warning");
    else button.addClass("mod-cta");

    const write = this.isWriteTool(tool);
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
    const write = this.isWriteTool(tool);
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

class ConfirmActionModal extends Modal {
  private title: string;
  private args: Record<string, unknown>;
  private onConfirm: () => void;

  constructor(
    app: App,
    title: string,
    args: Record<string, unknown>,
    onConfirm: () => void,
  ) {
    super(app);
    this.title = title;
    this.args = args;
    this.onConfirm = onConfirm;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: `Ejecutar ${this.title}?` });
    contentEl.createEl("p", {
      text: "Revisa los argumentos antes de ejecutar la acción.",
      cls: "composio-hint",
    });
    contentEl.createEl("pre", {
      text: JSON.stringify(this.args, null, 2),
      cls: "composio-block-result",
    });
    const actions = contentEl.createDiv({ cls: "composio-actions" });
    const cancel = actions.createEl("button", { text: "Cancelar" });
    cancel.onclick = () => this.close();
    const confirm = actions.createEl("button", {
      text: "Ejecutar",
      cls: "mod-cta",
    });
    confirm.onclick = () => {
      this.close();
      this.onConfirm();
    };
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

