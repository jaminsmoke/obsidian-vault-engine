import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  MarkdownView,
  Notice,
  TFile,
  parseYaml,
} from "obsidian";
import type { ComposioExecutionResult, ComposioTool } from "../api/composio";
import {
  asText,
  formatScalar,
  getByPath,
  isRecord,
  isWriteTool,
  parseBlockConfig,
  renderTemplate,
  safeHref,
} from "./helpers";
import { errorMessage } from "../lib/errors";
import { ConfirmActionModal } from "../ui/modals";
import type ComposioToolsPlugin from "../main";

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
  plain?: boolean;
  imageWidth?: number;
  imageHeight?: number;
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

export class ComposioBlock extends MarkdownRenderChild {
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
    const plain = this.config.plain === true;
    root.empty();
    root.addClass(plain ? "composio-block-plain" : "composio-block");

    if (!this.config.tool && this.config.type !== "actions") {
      root.createDiv({
        text: "Bloque composio sin `tool`.",
        cls: "composio-block-error",
      });
      return;
    }

    let header: HTMLElement | null = null;
    if (!plain) {
      header = root.createDiv({ cls: "composio-block-header" });
      header.createSpan({
        text: this.config.label || this.config.tool,
        cls: "composio-block-label",
      });
    }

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
      if (header) {
        const refresh = header.createEl("button", {
          text: "↻",
          cls: "composio-block-refresh",
        });
        refresh.title = "Refrescar valores";
        refresh.onclick = () => {
          void this.loadFields(true);
        };
      }
      this.valueEl = root.createDiv({ cls: "composio-block-value" });
      this.statusEl = plain ? null : root.createDiv({ cls: "composio-block-status" });
      await this.loadFields(false);
      this.scheduleRefresh(() => {
        void this.loadFields(true);
      });
      return;
    }
    if (this.config.type === "list" || this.config.type === "table") {
      if (header) {
        const refresh = header.createEl("button", {
          text: "↻",
          cls: "composio-block-refresh",
        });
        refresh.title = this.config.type === "table" ? "Refrescar tabla" : "Refrescar lista";
        refresh.onclick = () => {
          void this.loadList(true);
        };
      }
      this.valueEl = root.createDiv({ cls: "composio-block-value" });
      this.statusEl = plain ? null : root.createDiv({ cls: "composio-block-status" });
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

    if (header) {
      const refresh = header.createEl("button", {
        text: "↻",
        cls: "composio-block-refresh",
      });
      refresh.title = "Refrescar valor";
      refresh.onclick = () => {
        void this.loadValue(true);
      };
    }

    this.valueEl = root.createDiv({ cls: "composio-block-value" });
    this.statusEl = plain ? null : root.createDiv({ cls: "composio-block-status" });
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
    } else if (format === "image") {
      const src = safeHref(
        this.config.hrefPath ? getByPath(data, this.config.hrefPath) : raw,
      );
      if (src) {
        const img = this.valueEl.createEl("img", { cls: "composio-image" });
        img.src = src;
        img.alt = this.config.label || asText(raw);
        img.loading = "lazy";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        const width = Number(this.config.imageWidth);
        const height = Number(this.config.imageHeight);
        const props: Record<string, string> = {};
        if (Number.isFinite(width) && width > 0) props.width = `${width}px`;
        if (Number.isFinite(height) && height > 0) props.height = `${height}px`;
        if (Object.keys(props).length > 0) props.maxHeight = "none";
        img.setCssProps(props);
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
