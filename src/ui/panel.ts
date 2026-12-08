import {
  ItemView,
  MarkdownView,
  Notice,
  SearchComponent,
  setIcon,
  TFile,
  WorkspaceLeaf,
} from "obsidian";
import type {
  ComposioConnectedAccount,
  ComposioExecutionResult,
  ComposioTool,
  ComposioToolkitStatus,
  JsonSchemaProperty,
} from "../api/composio";
import { isWriteTool } from "../blocks/helpers";
import { executionErrorMessage, isExecutionFailed } from "../blocks/types";
import { buildCatalogIndex, isSupported, isVerified, lookupEntry, type CatalogEntry } from "../lib/catalog";
import { errorMessage } from "../lib/errors";
import { blockOptions, buildBlockSnippet } from "../lib/snippet";
import { prettyJson } from "../lib/json";
import { functionalGroup, functionalGroupRank } from "../lib/tool-groups";
import { ConfirmActionModal } from "./modals";
import type ComposioToolsPlugin from "../main";

export const VIEW_TYPE = "composio-tools-view";

type FieldInput = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function iconButton(
  parent: HTMLElement,
  icon: string,
  label: string,
  onClick: () => void,
): HTMLButtonElement {
  const button = parent.createEl("button", { cls: "composio-icon-button" });
  setIcon(button, icon);
  button.setAttribute("aria-label", label);
  button.setAttribute("title", label);
  button.onclick = onClick;
  return button;
}

function formatCatalogTime(at: number): string {
  if (!at) return "";
  const date = new Date(at);
  const now = new Date();
  const time = date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  if (date.toDateString() === now.toDateString()) return `actualizado ${time}`;
  const day = date.toLocaleDateString(undefined, { day: "2-digit", month: "2-digit" });
  return `actualizado ${day} ${time}`;
}

export class ComposioView extends ItemView {
  plugin: ComposioToolsPlugin;
  private tools: ComposioTool[] = [];
  private selectedSlug: string | null = null;
  private detailOpen = false;
  private search = "";
  private listEl: HTMLElement | null = null;
  private listStatusEl: HTMLElement | null = null;
  private collapsedApps = new Set<string>();
  private expandedKinds = new Set<string>();
  private expandedFunctional = new Set<string>();
  private formValues: Record<string, FieldInput> = {};
  private resultEl: HTMLElement | null = null;
  private resultActionsEl: HTMLElement | null = null;
  private connectionEl: HTMLElement | null = null;
  private lastResult: unknown = null;
  private mode: "tools" | "connections" = "tools";
  private toolkits: ComposioToolkitStatus[] = [];
  private toolkitsLoaded = false;
  private toolkitsLoading = false;
  private toolkitSearch = "";
  private toolkitFilter: "all" | "connected" = "all";
  private visibleToolkits = 100;
  private connectionStatusEl: HTMLElement | null = null;
  private toolkitError = "";
  private remoteToolkits: ComposioToolkitStatus[] = [];
  private remoteQuery = "";
  private remoteLoading = false;
  private searchTimer: number | null = null;
  private searchRequestId = 0;
  private repaintConnections: (() => void) | null = null;
  private connectedToolkits: ComposioToolkitStatus[] = [];
  private connectedLoaded = false;
  private connectedLoading = false;
  private connectedError = "";
  private accounts: ComposioConnectedAccount[] = [];
  private connectionScope = "";
  private accountsScope = "";
  private accountsRequest?: { scope: string; promise: Promise<void> };
  private readonly accountSelections = new Map<string, string>();
  private unsubscribeToolkits: (() => void) | null = null;
  private unsubscribeTools: (() => void) | null = null;
  private catalog = new Map<string, CatalogEntry>();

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

  private async render(): Promise<void> {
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

  private renderHeader(root: HTMLElement): void {
    const header = root.createDiv({ cls: "composio-header" });
    const title = header.createDiv({ cls: "composio-title" });
    const icon = title.createSpan({ cls: "composio-title-icon" });
    setIcon(icon, "puzzle");
    title.createSpan({ text: "Composio" });

    const actions = header.createDiv({ cls: "composio-header-actions" });
    iconButton(actions, "refresh-cw", "Refrescar", () => {
      if (this.mode === "connections") void this.refreshToolkits();
      else void this.refresh();
    });
    iconButton(actions, "settings", "Ajustes del plugin", () => {
      this.plugin.openSettings();
    });

    const subtitle = root.createDiv({ cls: "composio-subtitle" });
    if (!this.plugin.settings.projectApiKey.trim()) {
      subtitle.setText("Sin configurar");
      return;
    }
    const project =
      this.plugin.settings.projectName ||
      this.plugin.settings.projectId ||
      "Proyecto actual";
    const parts = [project, this.plugin.settings.userId];
    parts.push(
      this.plugin.toolsLoaded ? `${this.tools.length} herramientas` : "herramientas sin cargar",
    );
    subtitle.setText(parts.join(" · "));
  }

  private renderSetup(root: HTMLElement): void {
    const empty = root.createDiv({ cls: "composio-empty" });
    empty.createEl("p", {
      text: "Añade tu Project API key para cargar las herramientas y ejecutar acciones.",
    });
    empty.createEl("p", {
      text: "La encontrarás en Composio → Project Settings → API keys.",
      cls: "composio-hint",
    });
    const button = empty.createEl("button", { text: "Abrir ajustes", cls: "mod-cta" });
    button.onclick = () => this.plugin.openSettings();
  }

  private renderTabs(root: HTMLElement): void {
    const tabs = root.createDiv({ cls: "composio-tabs" });

    const toolsTab = tabs.createEl("button", {
      cls: "composio-tab" + (this.mode === "tools" ? " is-active" : ""),
    });
    toolsTab.createSpan({ text: "Herramientas" });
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
    connectionsTab.createSpan({ text: "Conexiones" });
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

  private renderTools(root: HTMLElement): void {
    if (!this.tools.length && !this.plugin.toolsLoaded) {
      const empty = root.createDiv({ cls: "composio-empty" });
      empty.createEl("p", {
        text: "Todo listo. Carga el catálogo de herramientas para empezar.",
      });
      const button = empty.createEl("button", { text: "Cargar herramientas", cls: "mod-cta" });
      button.onclick = () => void this.refresh();
      return;
    }

    const searchWrap = root.createDiv({ cls: "composio-search-wrap" });
    const search = new SearchComponent(searchWrap);
    search.setPlaceholder("Buscar herramienta o app…");
    search.setValue(this.search);
    search.onChange((value) => {
      this.search = value;
      this.paintTools();
    });
    this.listStatusEl = searchWrap.createDiv({ cls: "composio-list-status" });

    this.listEl = root.createDiv({ cls: "composio-tool-list" });
    this.paintTools();
  }

  private paintTools(): void {
    if (!this.listEl) return;
    this.listEl.empty();

    const query = this.search.trim().toLowerCase();
    const filtered = query
      ? this.tools.filter((tool) => {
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
        })
      : this.tools;

    if (filtered.length === 0) {
      this.listEl.createDiv({
        cls: "composio-empty-inline",
        text: query ? `Sin resultados para «${this.search.trim()}».` : "Sin herramientas.",
      });
      if (this.listStatusEl) this.listStatusEl.empty();
      return;
    }

    type AppGroup = { slug: string; name: string; total: number; tools: ComposioTool[] };
    const apps = new Map<string, AppGroup>();
    for (const tool of filtered) {
      const slug = tool.toolkit?.slug ?? "otros";
      const raw = tool.toolkit?.slug ?? "";
      const pretty = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "Otros";
      const name = tool.toolkit?.name || pretty;
      const entry = apps.get(slug) ?? { slug, name, total: 0, tools: [] };
      entry.total += 1;
      entry.tools.push(tool);
      apps.set(slug, entry);
    }
    const ordered = [...apps.values()].sort(
      (a, b) => this.appRank(a.slug) - this.appRank(b.slug) || a.name.localeCompare(b.name),
    );

    for (const app of ordered) {
      const details = this.listEl.createEl("details", { cls: "composio-app-group" });
      details.open = query.length > 0 || !this.collapsedApps.has(app.slug);
      details.addEventListener("toggle", () => {
        if (query) return;
        if (details.open) this.collapsedApps.delete(app.slug);
        else this.collapsedApps.add(app.slug);
      });

      const summary = details.createEl("summary", { cls: "composio-app-summary" });
      const logo = app.tools[0]?.toolkit?.logo;
      if (logo) {
        const img = summary.createEl("img", { cls: "composio-app-logo" });
        img.src = logo;
        img.alt = "";
        img.referrerPolicy = "no-referrer";
        img.onerror = () => img.remove();
      }
      summary.createSpan({ text: app.name, cls: "composio-app-name" });
      const toolkit = this.toolkits.find((item) => item.slug === app.slug);
      if (toolkit && this.isConnected(toolkit)) {
        summary.createSpan({ cls: "composio-badge is-green", text: "Conectada" });
      }
      summary.createSpan({ text: String(app.total), cls: "composio-app-count" });

      const verified = app.tools.filter((tool) => isVerified(lookupEntry(this.catalog, tool)));
      const examples = app.tools.filter((tool) => {
        const entry = lookupEntry(this.catalog, tool);
        return isSupported(entry) && !isVerified(entry);
      });
      const unsupported = app.tools.filter((tool) => !isSupported(lookupEntry(this.catalog, tool)));
      this.renderToolKind(
        details,
        app.slug,
        "read",
        "Lectura",
        verified.filter((tool) => !isWriteTool(tool)),
        query,
      );
      this.renderToolKind(
        details,
        app.slug,
        "write",
        "Escritura",
        verified.filter((tool) => isWriteTool(tool)),
        query,
      );
      this.renderToolKind(details, app.slug, "examples", "Ejemplos documentados", examples, query);
      this.renderToolKind(details, app.slug, "unsupported", "Sin verificar", unsupported, query);
      if (verified.length === 0 && examples.length === 0) {
        details.createDiv({
          cls: "composio-hint",
          text: "Este toolkit aún no tiene fichas completadas: cuando las tenga aparecerán en Lectura y Escritura.",
        });
      }
    }

    if (!this.listStatusEl) return;
    this.listStatusEl.setText(
      query ? `${filtered.length} resultados` : `${filtered.length} herramientas`,
    );
  }

  private appRank(slug: string): number {
    const toolkit = this.toolkits.find((item) => item.slug === slug);
    return toolkit && this.isConnected(toolkit) ? 0 : 1;
  }

  private renderToolKind(
    parent: HTMLElement,
    appSlug: string,
    kind: "read" | "write" | "examples" | "unsupported",
    label: string,
    tools: ComposioTool[],
    query: string,
  ): void {
    if (!tools.length) return;
    const key = `${appSlug}:${kind}`;
    const details = parent.createEl("details", { cls: "composio-tool-subgroup" });
    details.open = query.length > 0 || this.expandedKinds.has(key);
    details.addEventListener("toggle", () => {
      if (query) return;
      if (details.open) this.expandedKinds.add(key);
      else this.expandedKinds.delete(key);
    });

    const summary = details.createEl("summary", { cls: "composio-tool-subgroup-summary" });
    summary.createSpan({ text: label });
    summary.createSpan({ text: String(tools.length), cls: "composio-tool-subgroup-count" });

    const groups = new Map<string, ComposioTool[]>();
    for (const tool of tools) {
      // La familia de la ficha manda: es la clasificación del catálogo y vale
      // para cualquier toolkit. La heurística por slug queda de respaldo.
      const groupLabel = lookupEntry(this.catalog, tool)?.familia || functionalGroup(tool);
      const list = groups.get(groupLabel) ?? [];
      list.push(tool);
      groups.set(groupLabel, list);
    }
    const ordered = [...groups.entries()].sort(
      (a, b) =>
        functionalGroupRank(a[0]) - functionalGroupRank(b[0]) || a[0].localeCompare(b[0]),
    );
    for (const [groupLabel, groupTools] of ordered) {
      this.renderFunctionalGroup(details, appSlug, kind, groupLabel, groupTools, query);
    }
  }

  private renderFunctionalGroup(
    parent: HTMLElement,
    appSlug: string,
    kind: "read" | "write" | "examples" | "unsupported",
    label: string,
    tools: ComposioTool[],
    query: string,
  ): void {
    const key = `${appSlug}:${kind}:${label}`;
    const details = parent.createEl("details", { cls: "composio-function-group" });
    details.open = query.length > 0 || this.expandedFunctional.has(key);

    const summary = details.createEl("summary", { cls: "composio-function-summary" });
    summary.createSpan({ text: label });
    summary.createSpan({ text: String(tools.length), cls: "composio-function-count" });

    const body = details.createDiv({ cls: "composio-function-body" });
    const renderRows = (): void => {
      if (body.childElementCount > 0) return;
      for (const tool of tools) this.renderToolRow(body, tool);
    };
    if (details.open) renderRows();
    details.addEventListener("toggle", () => {
      if (details.open) renderRows();
      if (query) return;
      if (details.open) this.expandedFunctional.add(key);
      else this.expandedFunctional.delete(key);
    });
  }

  private renderToolRow(parent: HTMLElement, tool: ComposioTool): void {
    const item = parent.createEl("button", { cls: "composio-tool-item" });
    const text = item.createDiv({ cls: "composio-tool-text" });
    text.createDiv({ text: tool.name || tool.slug, cls: "composio-tool-name" });
    const meta = [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · ");
    text.createDiv({ text: meta, cls: "composio-tool-meta" });

    if (isWriteTool(tool)) {
      const flag = item.createSpan({ cls: "composio-tool-flag" });
      setIcon(flag, "pencil");
      flag.setAttribute("aria-label", "Acción de escritura");
      flag.setAttribute("title", "Acción de escritura");
    }
    const chevron = item.createSpan({ cls: "composio-tool-chevron" });
    setIcon(chevron, "chevron-right");

    item.onclick = () => {
      this.selectedSlug = tool.slug;
      this.detailOpen = true;
      void this.render();
    };
  }

  private renderDetail(root: HTMLElement): void {
    const tool = this.tools.find((item) => item.slug === this.selectedSlug) ?? null;
    if (!tool) {
      this.detailOpen = false;
      this.renderTools(root);
      return;
    }

    this.formValues = {};
    this.lastResult = null;

    const back = root.createEl("button", { cls: "composio-back" });
    const backIcon = back.createSpan({ cls: "composio-back-icon" });
    setIcon(backIcon, "chevron-left");
    back.createSpan({ text: "Herramientas" });
    back.onclick = () => {
      this.detailOpen = false;
      void this.render();
    };

    const detail = root.createDiv({ cls: "composio-detail" });
    const titleRow = detail.createDiv({ cls: "composio-detail-title" });
    titleRow.createEl("h3", { text: tool.name || tool.slug });
    if (isWriteTool(tool)) {
      titleRow.createSpan({ cls: "composio-badge is-yellow", text: "Escritura" });
    }

    const meta = [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · ");
    detail.createDiv({ text: meta, cls: "composio-tool-meta" });
    if (tool.description) {
      detail.createEl("p", { text: tool.description, cls: "composio-detail-desc" });
    }

    this.connectionEl = detail.createDiv({ cls: "composio-connect-banner" });
    this.paintConnectionBanner(tool);
    if (tool.toolkit && !tool.no_auth) {
      void this.ensureToolkits()
        .then(() => this.ensureAccounts())
        .then(() => {
          if (this.detailOpen && this.selectedSlug === tool.slug) {
            this.paintConnectionBanner(tool);
          }
        });
    }

    const schema = tool.input_parameters;
    const properties = schema?.properties ?? {};
    const required = new Set(Array.isArray(schema?.required) ? schema.required : []);
    const entries = Object.entries(properties);

    if (entries.length === 0) {
      detail.createEl("p", {
        text: "Esta herramienta no necesita argumentos.",
        cls: "composio-hint",
      });
    } else {
      const form = detail.createDiv({ cls: "composio-form" });
      for (const [key, property] of entries) {
        this.renderField(form, key, property, required.has(key));
      }
    }

    const actions = detail.createDiv({ cls: "composio-detail-actions" });
    const useNote = actions.createEl("button", { text: "Usar nota actual" });
    useNote.onclick = () => void this.useActiveNote();
    const execute = actions.createEl("button", { text: "Ejecutar", cls: "mod-cta" });
    execute.onclick = () => void this.execute(tool);

    const insertRow = detail.createDiv({ cls: "composio-insert" });
    const entry = lookupEntry(this.catalog, tool);
    const options = blockOptions(entry, tool);
    if (options.length) {
      insertRow.createEl("label", { text: "Insertar bloque", cls: "composio-insert-label" });
      const select = insertRow.createEl("select", {
        cls: "composio-insert-type", attr: { "aria-label": "Tipo de bloque" },
      });
      for (const type of options) {
        select.createEl("option", { text: type, value: type });
      }
      const insert = insertRow.createEl("button", { text: "Insertar" });
      insert.onclick = () => void this.insertBlock(tool, entry, select.value);
      if (!isVerified(entry)) {
        insertRow.createSpan({
          cls: "composio-hint",
          text: isSupported(entry)
            ? "Ejemplo documentado. Revisa los argumentos antes de ejecutarlo."
            : "Revisa los argumentos del bloque antes de ejecutarlo.",
        });
      }
    }

    const resultHead = detail.createDiv({ cls: "composio-result-head" });
    resultHead.createSpan({ cls: "composio-result-label", text: "Resultado" });
    this.resultActionsEl = resultHead.createDiv({ cls: "composio-result-actions" });
    const copy = this.resultActionsEl.createEl("button", {
      cls: "composio-ghost-button",
      text: "Copiar",
    });
    copy.disabled = true;
    copy.onclick = () => void this.copyResult();
    const insert = this.resultActionsEl.createEl("button", {
      cls: "composio-ghost-button",
      text: "Insertar",
    });
    insert.disabled = true;
    insert.onclick = () => this.insertResult();

    this.resultEl = detail.createEl("pre", { cls: "composio-result" });
    this.resultEl.setText("Ejecuta la herramienta para ver aquí la respuesta.");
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
      field.createDiv({ text: property.description, cls: "composio-field-desc" });
    }

    let input: FieldInput;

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
      const text = long
        ? field.createEl("textarea")
        : field.createEl("input", { type: "text" });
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
    const scope = this.plugin.client.accountScope;
    let args: Record<string, unknown>;
    let account: ComposioConnectedAccount | undefined;
    try {
      args = this.collectArgs(tool);
      account = await this.selectedAccount(tool);
      if (scope !== this.plugin.client.accountScope || this.selectedSlug !== tool.slug) return;
    } catch (error) {
      new Notice(errorMessage(error));
      return;
    }

    const write = isWriteTool(tool);
    if (write && !this.plugin.settings.allowWriteActions) {
      this.setResultError(
        "Las acciones de escritura están desactivadas. Actívalas en Ajustes → Panel y bloques.",
      );
      new Notice("Composio: las acciones de escritura están desactivadas en Ajustes.");
      return;
    }

    const run = async (): Promise<void> => {
      this.setResultText("Ejecutando…");
      try {
        if (scope !== this.plugin.client.accountScope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
        if (write && !this.plugin.settings.allowWriteActions) throw new Error("Las acciones de escritura están desactivadas.");
        const result: ComposioExecutionResult = await this.plugin.client.execute(
          tool.slug,
          args,
          account?.id,
        );
        if (isExecutionFailed(result)) throw new Error(executionErrorMessage(result));
        this.lastResult = result;
        this.setResultText(prettyJson(result));
        this.enableResultActions(true);
        new Notice("Composio: herramienta ejecutada.");
      } catch (error) {
        this.lastResult = null;
        this.enableResultActions(false);
        this.setResultError(errorMessage(error));
        new Notice(`Composio: ${errorMessage(error)}`);
      }
    };

    if (write) {
      new ConfirmActionModal(
        this.app, tool.name || tool.slug, args, () => void run(),
        account && this.accountLabel(account),
      ).open();
    } else {
      await run();
    }
  }

  private setResultText(text: string): void {
    if (!this.resultEl) return;
    this.resultEl.removeClass("is-error");
    this.resultEl.setText(text);
  }

  private setResultError(text: string): void {
    if (!this.resultEl) return;
    this.resultEl.addClass("is-error");
    this.resultEl.setText(text);
  }

  private enableResultActions(enabled: boolean): void {
    if (!this.resultActionsEl) return;
    for (const button of Array.from(this.resultActionsEl.querySelectorAll("button"))) {
      button.disabled = !enabled;
    }
  }

  private async copyResult(): Promise<void> {
    if (this.lastResult === null) return;
    try {
      await navigator.clipboard.writeText(prettyJson(this.lastResult));
      new Notice("Composio: resultado copiado.");
    } catch {
      new Notice("Composio: no se pudo copiar el resultado.");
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
    const text = "```json\n" + prettyJson(this.lastResult) + "\n```\n";
    view.editor.replaceSelection(text);
    new Notice("Composio: resultado insertado en la nota.");
  }

  private async insertBlock(
    tool: ComposioTool,
    entry: CatalogEntry | undefined,
    type: string,
  ): Promise<void> {
    const workspace = this.app.workspace;
    const view = workspace.getActiveViewOfType(MarkdownView) ?? workspace.getMostRecentLeaf()?.view;
    if (!(view instanceof MarkdownView) || !view.file || view.getMode() !== "source") {
      new Notice("Abre una nota para insertar el bloque.");
      return;
    }
    if (!blockOptions(entry, tool).includes(type)) return;
    const scope = this.plugin.client.accountScope;
    const target = view.file;
    let fichaText: string | undefined;
    try {
      const file = entry && this.app.vault.getAbstractFileByPath(entry.path);
      if (file instanceof TFile) fichaText = await this.app.vault.read(file);
    } catch {
      fichaText = undefined;
    }
    let account: ComposioConnectedAccount | undefined;
    try {
      account = await this.selectedAccount(tool, true);
    } catch (error) {
      new Notice(errorMessage(error));
      return;
    }
    if (view.file !== target || scope !== this.plugin.client.accountScope) {
      new Notice("La nota o la conexión cambió. Vuelve a insertar el bloque.");
      return;
    }
    const snippet = buildBlockSnippet(tool, type, entry, fichaText, account?.id);
    const editor = view.editor;
    const from = editor.getCursor("from");
    const to = editor.getCursor("to");
    const before = from.ch > 0 ? "\n" : "";
    const after = to.ch < editor.getLine(to.line).length ? "\n" : "";
    editor.transaction({
      changes: [{ from, to, text: before + snippet + after }],
    });
    new Notice(`Composio: bloque ${type} insertado.`);
  }

  private paintConnectionBanner(tool: ComposioTool): void {
    const banner = this.connectionEl;
    if (!banner) return;
    banner.empty();
    banner.removeClass("is-visible");

    const slug = tool.toolkit?.slug;
    if (!slug || tool.no_auth) return;
    const toolkit = this.toolkits.find((item) => item.slug === slug);
    if (toolkit?.is_no_auth) return;

    const accounts = this.accountsFor(slug);
    const name = toolkit?.name || tool.toolkit?.name || slug;
    banner.addClass("is-visible");

    // Conectada no significa cerrada: Composio admite varias cuentas por app
    // (dos buzones de Gmail, por ejemplo) y el botón debe seguir ofreciéndolo.
    if (accounts.length > 0 || (toolkit && this.isConnected(toolkit))) {
      if (accounts.length > 1) {
        const key = this.accountSelectionKey(slug);
        const picker = banner.createEl("select", {
          attr: { "aria-label": "Cuenta para ejecutar en " + name },
        });
        picker.createEl("option", { value: "", text: "Elige la cuenta" });
        for (const account of accounts) {
          const label = this.accountLabel(account);
          const duplicate = accounts.some((item) => item.id !== account.id && this.accountLabel(item) === label);
          picker.createEl("option", { value: account.id, text: duplicate ? `${label} · ${account.id}` : label });
        }
        picker.value = this.accountSelections.get(key) ?? "";
        picker.onchange = () => this.accountSelections.set(key, picker.value);
      } else {
        const accountText = accounts.length
          ? `Cuenta: ${this.accountLabel(accounts[0])}`
          : this.accountsRequest?.scope === this.plugin.client.accountScope
            ? `${name}: cargando cuenta…`
            : `${name}: no se encontró una cuenta activa para este User ID.`;
        banner.createSpan({
          text: accountText,
          cls: "composio-connect-text",
        });
      }
      if (!toolkit) return;
      const add = banner.createEl("button", { text: "Añadir cuenta" });
      add.setAttribute("title", "Conectar otra cuenta en la misma app");
      add.onclick = () => void this.connectFromDetail(toolkit, banner, tool);
      return;
    }

    if (!toolkit) return;
    banner.createSpan({
      text: `${name} no está conectada.`,
      cls: "composio-connect-text",
    });
    const connect = banner.createEl("button", { text: "Conectar", cls: "mod-cta" });
    connect.onclick = () => {
      void this.connectFromDetail(toolkit, banner, tool);
    };
  }

  private async connectFromDetail(
    toolkit: ComposioToolkitStatus,
    banner: HTMLElement,
    tool: ComposioTool,
  ): Promise<void> {
    banner.empty();
    banner.createSpan({ text: "Abriendo autorización…", cls: "composio-hint" });
    try {
      const accountId = await this.plugin.startToolkitConnection(toolkit.slug);
      banner.empty();
      banner.createSpan({ text: "Esperando autorización…", cls: "composio-hint" });
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        await this.plugin.includeToolkit(toolkit.slug);
        await this.plugin.refreshTools(true);
      }
      await this.ensureToolkits(true);
      await this.ensureConnectedToolkits(true);
      await this.ensureAccounts(true);
      if (this.detailOpen && this.selectedSlug === tool.slug) {
        this.paintConnectionBanner(tool);
      }
      if (result === "ACTIVE") {
        new Notice(`Composio: ${toolkit.name || toolkit.slug} conectada.`);
      } else {
        new Notice(`Composio: la conexión terminó en estado ${result}.`);
      }
    } catch (error) {
      if (this.detailOpen && this.selectedSlug === tool.slug) {
        this.paintConnectionBanner(tool);
      }
      new Notice(`Composio: ${errorMessage(error)}`);
    }
  }

  private renderConnections(root: HTMLElement): void {
    if (!this.toolkitsLoaded && this.plugin.toolkitsLoaded) {
      this.toolkits = this.plugin.toolkits;
      this.toolkitsLoaded = true;
    }
    const connected = this.connectedCount();
    const summary = root.createDiv({ cls: "composio-summary" });
    if (this.toolkitsLoaded) {
      const updated = formatCatalogTime(this.plugin.toolkitsUpdatedAt);
      summary.setText(
        `${connected} conectadas · ${this.toolkits.length} apps disponibles${updated ? ` · ${updated}` : ""}`,
      );
    } else {
      summary.setText("Consultando apps y conexiones…");
    }

    const subtabs = root.createDiv({ cls: "composio-subtabs" });
    const allTab = subtabs.createEl("button", {
      cls: "composio-subtab" + (this.toolkitFilter === "all" ? " is-active" : ""),
      text: this.toolkitsLoaded ? `Todas ${this.toolkits.length}` : "Todas",
    });
    allTab.onclick = () => {
      if (this.toolkitFilter === "all") return;
      this.toolkitFilter = "all";
      void this.render();
    };
    const connectedTab = subtabs.createEl("button", {
      cls: "composio-subtab" + (this.toolkitFilter === "connected" ? " is-active" : ""),
      text: this.connectedLoaded || this.toolkitsLoaded ? `Conectadas ${connected}` : "Conectadas",
    });
    connectedTab.onclick = () => {
      if (this.toolkitFilter === "connected") return;
      this.toolkitFilter = "connected";
      void this.render();
    };

    const searchWrap = root.createDiv({ cls: "composio-search-wrap" });
    const search = new SearchComponent(searchWrap);
    search.setPlaceholder("Buscar app…");
    search.setValue(this.toolkitSearch);
    search.onChange((value) => {
      this.toolkitSearch = value;
      this.visibleToolkits = 100;
      paint();
      this.scheduleRemoteSearch();
    });
    this.connectionStatusEl = searchWrap.createDiv({ cls: "composio-list-status" });

    const list = root.createDiv({ cls: "composio-connections" });

    const paint = (): void => {
      this.repaintConnections = paint;
      list.empty();
      if (this.toolkitError) {
        list.createDiv({ text: this.toolkitError, cls: "composio-block-error" });
        const retry = list.createEl("button", { text: "Reintentar" });
        retry.onclick = () => void this.refreshToolkits();
        return;
      }
      if (this.toolkitFilter === "connected" && !this.connectedLoaded) {
        if (this.connectedError) {
          list.createDiv({ text: this.connectedError, cls: "composio-block-error" });
          const retry = list.createEl("button", { text: "Reintentar" });
          retry.onclick = () => void this.ensureConnectedToolkits(true);
        } else {
          list.createDiv({ text: "Consultando apps conectadas…", cls: "composio-hint" });
        }
        return;
      }
      if (this.toolkitFilter === "all" && !this.toolkitsLoaded) {
        list.createDiv({ text: "Cargando apps…", cls: "composio-hint" });
        return;
      }

      const query = this.toolkitSearch.trim().toLowerCase();
      const remoteQuery = this.toolkitSearch.trim();
      const base =
        this.toolkitFilter === "connected" ? this.connectedToolkits : this.toolkits;
      const local = base.filter((toolkit) => {
        if (!query) return true;
        return `${toolkit.name} ${toolkit.slug}`.toLowerCase().includes(query);
      });
      // Coincidencias del servidor (nombre, slug o descripción) que el filtro
      // local no mostró todavía, aunque ya estuvieran precargadas.
      const shownSlugs = new Set(local.map((toolkit) => toolkit.slug));
      const remoteExtra =
        this.toolkitFilter === "all" &&
        remoteQuery.length >= 2 &&
        this.remoteQuery === remoteQuery
          ? this.remoteToolkits.filter((toolkit) => !shownSlugs.has(toolkit.slug))
          : [];
      const filtered = [...local, ...remoteExtra];
      if (filtered.length === 0) {
        if (this.remoteLoading) {
          list.createDiv({ text: "Buscando en el catálogo completo…", cls: "composio-hint" });
          return;
        }
        if (this.toolkitFilter === "connected" && !query) {
          list.createDiv({
            text: "Todavía no hay apps conectadas.",
            cls: "composio-empty-inline",
          });
          const browse = list.createEl("button", { text: "Ver todas las apps" });
          browse.onclick = () => {
            this.toolkitFilter = "all";
            void this.render();
          };
        } else {
          list.createDiv({ text: "Sin resultados.", cls: "composio-empty-inline" });
        }
        return;
      }

      const rank = (toolkit: ComposioToolkitStatus): number => {
        if (this.isConnected(toolkit)) return 0;
        if (toolkit.is_no_auth) return 2;
        return 1;
      };
      const sorted = [...filtered].sort(
        (a, b) => rank(a) - rank(b) || (a.name || a.slug).localeCompare(b.name || b.slug),
      );
      const visible = sorted.slice(0, this.visibleToolkits);
      for (const toolkit of visible) {
        this.renderToolkit(list, toolkit, paint);
      }
      if (!this.connectionStatusEl) return;
      this.connectionStatusEl.empty();
      if (sorted.length > visible.length) {
        this.connectionStatusEl.createSpan({
          text: `Mostrando ${visible.length} de ${sorted.length}`,
        });
        const more = this.connectionStatusEl.createEl("button", {
          cls: "composio-ghost-button",
          text: "Mostrar más",
        });
        more.onclick = () => {
          this.visibleToolkits += 100;
          paint();
        };
      } else if (sorted.length > 20 && !remoteQuery) {
        this.connectionStatusEl.setText(`${sorted.length} apps`);
      }
      if (remoteQuery.length >= 2) {
        const remoteLabel = this.remoteLoading
          ? "buscando en el catálogo completo…"
          : remoteExtra.length > 0
            ? `${remoteExtra.length} del catálogo completo`
            : "";
        if (remoteLabel) {
          this.connectionStatusEl.createSpan({ text: remoteLabel, cls: "composio-hint" });
        }
      }
    };

    paint();

    if (this.toolkitFilter === "connected" && !this.connectedLoaded && !this.connectedLoading) {
      void this.ensureConnectedToolkits();
    } else if (!this.toolkitsLoaded && !this.toolkitsLoading) {
      void this.ensureToolkits().then(() => {
        if (this.mode === "connections") void this.render();
      });
    }
    if (this.accountsScope !== this.plugin.client.accountScope && !this.accountsRequest) {
      void this.ensureAccounts().then(() => this.repaintConnections?.());
    }
  }

  private accountsFor(slug: string): ComposioConnectedAccount[] {
    if (this.accountsScope !== this.plugin.client.accountScope) return [];
    return this.accounts.filter((account) => account.toolkit?.slug === slug);
  }

  private accountLabel(account: ComposioConnectedAccount): string {
    return (
      account.alias ||
      account.state?.val?.displayName ||
      account.data?.displayName ||
      account.data?.email ||
      account.id
    );
  }

  private accountSelectionKey(slug: string): string {
    return JSON.stringify([this.plugin.client.accountScope, slug]);
  }

  private async selectedAccount(tool: ComposioTool, forInsertion = false): Promise<ComposioConnectedAccount | undefined> {
    const slug = tool.toolkit?.slug ?? lookupEntry(this.catalog, tool)?.toolkit;
    if (!slug || tool.no_auth || this.toolkits.some((item) => item.slug === slug && item.is_no_auth)) return;
    await this.ensureAccounts();
    const accounts = this.accountsFor(slug);
    if (!accounts.length && forInsertion) return;
    if (this.accountsScope !== this.plugin.client.accountScope) {
      throw new Error("No se pudieron consultar las cuentas. Refresca Conexiones y vuelve a intentarlo.");
    }
    if (!accounts.length) throw new Error("Conecta una cuenta para ejecutar esta herramienta.");
    if (accounts.length === 1) return accounts[0];
    const selection = this.accountSelections.get(this.accountSelectionKey(slug));
    const account = accounts.find((item) => item.id === selection);
    if (!account) {
      this.paintConnectionBanner(tool);
      throw new Error("Elige la cuenta que quieres usar.");
    }
    return account;
  }

  private async ensureAccounts(force = false): Promise<void> {
    const scope = this.plugin.client.accountScope;
    if (!force && this.accountsScope === scope) return;
    if (!force && this.accountsRequest?.scope === scope) return this.accountsRequest.promise;
    const promise = this.plugin.listConnectedAccounts().then((accounts) => {
      if (this.plugin.client.accountScope !== scope || this.accountsRequest?.promise !== promise) return;
      this.accounts = accounts;
      this.accountsScope = scope;
    }).catch(() => {
      if (this.accountsRequest?.promise === promise) this.accountsScope = "";
    }).finally(() => {
      if (this.accountsRequest?.promise === promise) this.accountsRequest = undefined;
    });
    this.accountsRequest = { scope, promise };
    await promise;
  }

  private connectedCount(): number {
    return this.connectedLoaded
      ? this.connectedToolkits.length
      : this.toolkits.filter((toolkit) => this.isConnected(toolkit)).length;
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
    const placeholder = (): HTMLDivElement => {
      const box = createDiv();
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
    const accounts = this.accountsFor(toolkit.slug);
    if (accounts.length > 0) {
      info.createDiv({
        text: accounts.map((account) => this.accountLabel(account)).join(" · "),
        cls: "composio-toolkit-accounts",
      });
    }

    const action = row.createDiv({ cls: "composio-toolkit-action" });
    if (toolkit.is_no_auth) {
      action.createSpan({ text: "Sin conexión", cls: "composio-badge is-gray" });
      return;
    }
    if (this.isConnected(toolkit) || accounts.length > 0) {
      action.createSpan({
        text: accounts.length > 1 ? `${accounts.length} cuentas` : "Conectada",
        cls: "composio-badge is-green",
      });
      const add = action.createEl("button", { text: "Añadir cuenta" });
      add.setAttribute("title", "Conectar otra cuenta en la misma app");
      add.onclick = () => {
        void this.connectToolkit(toolkit, action, repaint);
      };
      return;
    }
    const connect = action.createEl("button", { text: "Conectar" });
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
    action.createSpan({ text: "Abriendo…", cls: "composio-hint" });
    try {
      const accountId = await this.plugin.startToolkitConnection(toolkit.slug);
      action.empty();
      action.createSpan({ text: "Esperando autorización…", cls: "composio-hint" });
      const result = await this.plugin.waitForConnection(accountId);
      if (result === "ACTIVE") {
        await this.plugin.includeToolkit(toolkit.slug);
        await this.plugin.refreshTools(true);
        new Notice(`Composio: ${toolkit.name || toolkit.slug} conectada.`);
        await this.ensureToolkits(true);
        await this.ensureConnectedToolkits(true);
        await this.ensureAccounts(true);
        await this.render();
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
      action.createSpan({ text: message, cls: "composio-block-error" });
    }
  }

  private scheduleRemoteSearch(): void {
    if (this.searchTimer !== null) window.clearTimeout(this.searchTimer);
    const query = this.toolkitSearch.trim();
    const requestId = ++this.searchRequestId;
    if (query.length < 2 || this.toolkitFilter === "connected") {
      this.remoteToolkits = [];
      this.remoteQuery = "";
      this.remoteLoading = false;
      return;
    }
    this.remoteLoading = true;
    this.searchTimer = window.setTimeout(() => {
      void this.plugin
        .searchToolkits(query)
        .then((items) => {
          if (requestId !== this.searchRequestId) return;
          this.remoteToolkits = items;
          this.remoteQuery = query;
        })
        .catch(() => {
          if (requestId !== this.searchRequestId) return;
          this.remoteToolkits = [];
          this.remoteQuery = "";
        })
        .finally(() => {
          if (requestId !== this.searchRequestId) return;
          this.remoteLoading = false;
          this.repaintConnections?.();
        });
    }, 400);
  }

  private async ensureConnectedToolkits(force = false): Promise<void> {
    if (this.connectedLoading) return;
    if (this.connectedLoaded && !force) return;
    this.connectedLoading = true;
    const scope = this.connectionScope;
    if (force) this.connectedError = "";
    try {
      const toolkits = await this.plugin.listConnectedToolkits();
      if (scope === this.connectionScope) {
        this.connectedToolkits = toolkits;
        this.connectedLoaded = true;
      }
    } catch (error) {
      if (scope === this.connectionScope) this.connectedError = errorMessage(error);
    } finally {
      this.connectedLoading = false;
    }
    if (scope !== this.connectionScope) {
      if (this.mode === "connections" && this.toolkitFilter === "connected") await this.ensureConnectedToolkits();
      return;
    }
    if (this.mode === "connections" && this.toolkitFilter === "connected") {
      this.repaintConnections?.();
    }
  }

  private async ensureToolkits(force = false): Promise<void> {
    if (this.toolkitsLoading) return;
    if (this.toolkitsLoaded && !force) return;
    this.toolkitsLoading = true;
    const scope = this.connectionScope;
    if (force) this.toolkitError = "";
    try {
      const toolkits = await this.plugin.loadToolkits(force);
      if (scope === this.connectionScope) {
        this.toolkits = toolkits;
        this.toolkitsLoaded = true;
      }
    } catch (error) {
      if (scope === this.connectionScope) this.toolkitError = errorMessage(error);
    } finally {
      this.toolkitsLoading = false;
    }
    if (scope !== this.connectionScope) await this.ensureToolkits();
  }

  private async refreshToolkits(): Promise<void> {
    this.plugin.invalidateToolkits();
    this.toolkitsLoaded = false;
    this.toolkitError = "";
    this.remoteToolkits = [];
    this.remoteQuery = "";
    this.connectedLoaded = false;
    this.connectedToolkits = [];
    this.connectedError = "";
    this.accountsScope = "";
    await this.ensureToolkits(true);
    await this.ensureAccounts(true);
    if (this.toolkitFilter === "connected") await this.ensureConnectedToolkits(true);
    await this.render();
  }

  private async refresh(): Promise<void> {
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
      new Notice(`Composio: ${errorMessage(error)}`);
    }
  }
}
