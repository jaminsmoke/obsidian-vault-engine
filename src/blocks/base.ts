import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  MarkdownView,
  Notice,
  TFile,
  parseYaml,
} from "obsidian";
import type {
  ComposioExecutionResult,
  ComposioTool,
} from "../api/composio";
import {
  actionResultValue,
  asText,
  chartSeries,
  formOptions,
  formatScalar,
  getByPath,
  isRecord,
  isWriteTool,
  parseBlockConfig,
  renderTemplate,
  resolveCollection,
  safeHref,
  summarizeItem,
  templateKeys,
} from "./helpers";
import {
  executionErrorMessage,
  isExecutionFailed,
  type ComposioBlockConfig,
  type ComposioButtonConfig,
  type ComposioFormField,
} from "./types";
import { errorMessage } from "../lib/errors";
import { isTrustedNotePath, shouldConfirmWriteAction } from "../lib/safe-mode";
import { appendDataTable } from "./table";
import { ConfirmActionModal } from "../ui/modals";
import type ComposioToolsPlugin from "../main";

export type BlockInternals = {
  root: HTMLElement;
  header: HTMLElement | null;
  plain: boolean;
};

type DynamicFormField = {
  field: ComposioFormField;
  select: HTMLSelectElement;
  status: HTMLElement;
};

/** Lógica compartida por todas las familias de bloques; cada familia implementa `render`. */
export abstract class BaseComposioBlock extends MarkdownRenderChild {
  protected plugin: ComposioToolsPlugin;
  protected ctx: MarkdownPostProcessorContext;
  protected config: ComposioBlockConfig;
  protected valueEl: HTMLElement | null = null;
  protected statusEl: HTMLElement | null = null;
  private dynamicOptionsRequest = 0;
  private tablePage = 1;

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

  protected abstract render(): Promise<void>;

  protected setupRoot(): BlockInternals {
    const root = this.containerEl;
    const plain = this.config.plain === true;
    root.empty();
    root.addClass(plain ? "composio-block-plain" : "composio-block");

    let header: HTMLElement | null = null;
    if (!plain) {
      header = root.createDiv({ cls: "composio-block-header" });
      header.createSpan({
        text: this.config.label || this.config.tool,
        cls: "composio-block-label",
      });
    }
    return { root, header, plain };
  }

  protected createRefreshButton(header: HTMLElement | null, title: string, load: () => void): void {
    if (!header) return;
    const refresh = header.createEl("button", {
      text: "↻",
      cls: "composio-block-refresh",
    });
    refresh.title = title;
    refresh.onclick = load;
  }

  protected createValueStatus(plain: boolean): void {
    this.valueEl = this.containerEl.createDiv({ cls: "composio-block-value" });
    this.statusEl = plain ? null : this.containerEl.createDiv({ cls: "composio-block-status" });
  }

  protected scheduleRefresh(callback: () => void): void {
    const refreshMode = this.config.refresh ?? "open";
    const interval = /^interval:(\d+)$/.exec(refreshMode);
    if (interval) {
      const seconds = Math.max(30, Number(interval[1]));
      this.registerInterval(window.setInterval(callback, seconds * 1000));
    }
  }

  /** Lecturas automáticas solo en carpetas de confianza (o con modo seguro off). */
  protected autoLoadAllowed(): boolean {
    return isTrustedNotePath(this.ctx.sourcePath, this.plugin.settings);
  }

  /** Marcador «Cargar» cuando el modo seguro bloquea la autoejecución. */
  protected renderManualLoadGate(onLoad: () => void): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");
    const gate = this.valueEl.createDiv({ cls: "composio-safe-gate" });
    gate.createDiv({
      text: "Modo seguro: esta nota no está en una carpeta de confianza. Pulsa para consultar Composio.",
      cls: "composio-safe-gate-text",
    });
    const button = gate.createEl("button", { text: "Cargar", cls: "mod-cta" });
    button.onclick = () => onLoad();
    if (this.statusEl) this.statusEl.setText("Pendiente de carga manual");
  }

  protected mountBlockImage(
    parent: HTMLElement,
    src: string,
    alt: string,
    size?: { width?: number; height?: number },
  ): void {
    this.plugin.mountExternalImage(parent, src, alt, "composio-image", {
      width: size?.width != null ? String(size.width) : undefined,
      height: size?.height != null ? String(size.height) : undefined,
    });
  }
  protected async getTool(slug = this.config.tool): Promise<ComposioTool> {
    if (!slug) throw new Error("Falta `tool`.");
    const cached = this.plugin.tools.find((tool) => tool.slug === slug);
    if (cached) return cached;
    const tool = await this.plugin.client.getTool(slug);
    this.plugin.tools.push(tool);
    return tool;
  }
  protected async loadValue(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    try {
      await this.loadValueInner(force);
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }
  protected async loadValueInner(force: boolean): Promise<void> {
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
    const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
    const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
    const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

    if (cached) {
      this.renderValue(tool, cached.result, cached.at);
      return;
    }

    if (this.statusEl) this.statusEl.setText("Cargando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args, this.config.account);
      this.plugin.setCachedBlock(cacheKey, result);
      this.renderValue(tool, result, Date.now());
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }
  protected async loadList(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    try {
      await this.loadListInner(force);
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }
  protected async loadListInner(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    if (force) this.tablePage = 1;
    const kind =
      this.config.type === "table"
        ? "table"
        : this.config.type === "chart"
          ? "chart"
          : this.config.type === "timeline"
            ? "timeline"
            : "list";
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
    const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
    const pages =
      kind === "list" || kind === "table"
        ? Math.min(
            Math.max(Math.trunc(Number(this.config.pages ?? 1)) || 1, 1),
            20,
          )
        : 1;

    if (pages > 1) {
      await this.loadPagedCollection(tool, args, ttl, force);
      return;
    }

    const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
    const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

    if (cached) {
      this.renderCollection(tool, cached.result, cached.at);
      return;
    }

    if (this.statusEl) this.statusEl.setText("Cargando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args, this.config.account);
      this.plugin.setCachedBlock(cacheKey, result);
      this.renderCollection(tool, result, Date.now());
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }
  private async loadPagedCollection(
    tool: ComposioTool,
    baseArgs: Record<string, unknown>,
    ttl: number,
    force: boolean,
  ): Promise<void> {
    if (!this.valueEl) return;
    const pages = Math.min(
      Math.max(Math.trunc(Number(this.config.pages ?? 1)) || 1, 1),
      20,
    );
    const pageParam = this.config.pageParam || "page";
    const perPage = Number(baseArgs.per_page);
    const combined: unknown[] = [];
    let firstResult: ComposioExecutionResult | null = null;
    let latestAt = Date.now();
    let loadedPages = 0;

    if (this.statusEl) this.statusEl.setText("Cargando…");

    for (let page = 1; page <= pages; page += 1) {
      const args = { ...baseArgs, [pageParam]: page };
      try {
        const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
        const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);
        let result = cached?.result;
        if (!result) {
          result = await this.plugin.client.execute(tool.slug, args, this.config.account);
          this.plugin.setCachedBlock(cacheKey, result);
        }
        latestAt = cached?.at ?? Date.now();
        firstResult ??= result;

        if (isExecutionFailed(result)) {
          if (page === 1) {
            this.renderCollection(tool, result, latestAt);
            return;
          }
          break;
        }

        const data = result.data ?? result;
        const raw = this.config.path ? getByPath(data, this.config.path) : data;
        if (!Array.isArray(raw)) {
          if (page === 1) {
            throw new Error("La tool no devolvió una lista. Revisa `path`.");
          }
          break;
        }
        if (raw.length === 0) break;
        combined.push(...(raw as unknown[]));
        loadedPages += 1;
        if (!(perPage > 0) || raw.length < perPage) break;
      } catch (error) {
        if (page > 1) break;
        throw error;
      }
    }

    if (!firstResult) {
      throw new Error("La tool no devolvió una lista. Revisa `path`.");
    }
    this.renderCollection(tool, firstResult, latestAt, combined, loadedPages);
  }
  protected async loadFields(force: boolean): Promise<void> {
    if (!this.valueEl) return;
    try {
      await this.loadFieldsInner(force);
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }
  protected async loadFieldsInner(force: boolean): Promise<void> {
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
    const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
    const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
    const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

    if (cached) {
      this.renderFields(tool, cached.result, cached.at);
      return;
    }

    if (this.statusEl) this.statusEl.setText("Cargando…");
    try {
      const result = await this.plugin.client.execute(tool.slug, args, this.config.account);
      this.plugin.setCachedBlock(cacheKey, result);
      this.renderFields(tool, result, Date.now());
    } catch (error) {
      this.renderError(errorMessage(error));
    }
  }
  protected renderFields(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(executionErrorMessage(result));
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

      if (format === "image") {
        const src = safeHref(prop.hrefPath ? getByPath(data, prop.hrefPath) : raw);
        if (src) {
          this.mountBlockImage(valueEl, src, prop.label || text);
        } else {
          valueEl.setText(display);
        }
      } else if (format === "badge") {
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
  protected renderListData(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
    rawOverride?: unknown,
    pagesLoaded = 1,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(executionErrorMessage(result));
      return;
    }

    const data = result.data ?? result;
    const raw = rawOverride ?? resolveCollection(data, this.config.path)?.items;
    if (!Array.isArray(raw)) {
      this.renderError("La tool no devolvió una lista. Indica `path` o revisa la respuesta.");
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
        let title = this.config.item
          ? renderTemplate(this.config.item, item)
          : summarizeItem(item);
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
        `${raw.length} elementos${pagesLoaded > 1 ? ` · ${pagesLoaded} páginas` : ""} · ${new Date(at).toLocaleTimeString("es-ES")}`,
      );
    }
    if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
    this.valueEl.title = `${tool.slug} · ${raw.length} elementos`;
  }
  protected renderCollection(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
    rawOverride?: unknown,
    pagesLoaded = 1,
  ): void {
    if (this.config.type === "table") {
      this.renderTableData(tool, result, at, rawOverride, pagesLoaded);
    } else if (this.config.type === "chart") {
      this.renderChartData(tool, result, at);
    } else if (this.config.type === "timeline") {
      this.renderTimelineData(tool, result, at);
    } else {
      this.renderListData(tool, result, at, rawOverride, pagesLoaded);
    }
  }
  protected renderTimelineData(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(executionErrorMessage(result));
      return;
    }

    const data = result.data ?? result;
    const raw = resolveCollection(data, this.config.path)?.items;
    if (!Array.isArray(raw)) {
      this.renderError("La tool no devolvió una lista. Indica `path` o revisa la respuesta.");
      return;
    }

    const limit = Math.min(Math.max(this.config.limit ?? 50, 1), 200);
    const items = raw.slice(0, limit);
    if (items.length === 0) {
      this.valueEl.setText(this.config.empty ?? "Sin resultados.");
    } else {
      const list = this.valueEl.createEl("ul", { cls: "composio-timeline" });
      for (const item of items) {
        const li = list.createEl("li", { cls: "composio-timeline-item" });
        const dot = li.createSpan({ cls: "composio-timeline-dot" });
        dot.setAttribute("aria-hidden", "true");
        const body = li.createDiv({ cls: "composio-timeline-body" });
        let title = this.config.item
          ? renderTemplate(this.config.item, item)
          : summarizeItem(item);
        if (this.config.format === "line") {
          title = title.split(String.fromCharCode(10))[0].trimEnd();
        } else if (this.config.format === "short") {
          title = title.slice(0, 7);
        }
        const href = this.config.link
          ? safeHref(renderTemplate(this.config.link, item))
          : null;
        if (href) {
          const link = body.createEl("a", { text: title, href });
          link.rel = "noopener";
        } else {
          body.createSpan({ text: title });
        }
        const meta: string[] = [];
        if (this.config.datePath) {
          const when = getByPath(item, this.config.datePath);
          if (when !== undefined && when !== null && when !== "") {
            meta.push(formatScalar(when, { format: "relative" }));
          }
        }
        if (this.config.subtitle) {
          meta.push(renderTemplate(this.config.subtitle, item));
        }
        if (meta.length > 0) {
          body.createDiv({ text: meta.join(" · "), cls: "composio-timeline-meta" });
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
  protected renderChartData(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(executionErrorMessage(result));
      return;
    }

    const data = result.data ?? result;
    const points = chartSeries(data, {
      path: this.config.path,
      labelPath: this.config.labelPath,
      labelTemplate: this.config.item,
      valuePath: this.config.valuePath,
      limit: this.config.limit,
    });
    if (points === null) {
      this.renderError("La tool no devolvió una lista. Revisa `path`.");
      return;
    }
    if (points.length === 0) {
      this.valueEl.setText(this.config.empty ?? "Sin resultados.");
    } else if (this.config.chartType === "line") {
      const max = Math.max(...points.map((point) => point.value));
      const min = Math.min(...points.map((point) => point.value));
      const range = max - min || 1;
      const step = points.length > 1 ? 100 / (points.length - 1) : 0;
      const coords = points
        .map((point, index) => {
          const x = index * step;
          const y = 28 - ((point.value - min) / range) * 26;
          return `${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(" ");
      const svg = createSvg("svg");
      svg.setAttribute("viewBox", "0 0 100 30");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.addClass("composio-chart-line");
      const polyline = createSvg("polyline");
      polyline.setAttribute("points", coords);
      polyline.setAttribute("fill", "none");
      polyline.setAttribute("stroke", "currentColor");
      polyline.setAttribute("stroke-width", "1.5");
      svg.appendChild(polyline);
      this.valueEl.appendChild(svg);
      const labels = this.valueEl.createDiv({ cls: "composio-chart-labels" });
      labels.createSpan({ text: points[0]?.label ?? "" });
      labels.createSpan({ text: points[points.length - 1]?.label ?? "" });
    } else {
      const max = Math.max(...points.map((point) => point.value), 0);
      const chart = this.valueEl.createDiv({ cls: "composio-chart" });
      for (const point of points) {
        const pct = max > 0 ? Math.max(0, (point.value / max) * 100) : 0;
        const row = chart.createDiv({ cls: "composio-chart-row" });
        row.createSpan({ text: point.label, cls: "composio-chart-name" });
        const track = row.createSpan({ cls: "composio-chart-track" });
        track.createSpan({
          cls: "composio-chart-bar",
          attr: { style: `width:${pct.toFixed(1)}%` },
        });
        row.createSpan({
          text: formatScalar(point.value, {
            format: "number",
            decimals: this.config.decimals,
          }),
          cls: "composio-chart-num",
        });
      }
    }

    if (this.statusEl) {
      this.statusEl.setText(
        `${points.length} elementos · ${new Date(at).toLocaleTimeString("es-ES")}`,
      );
    }
    if (this.config.id) this.plugin.setBlockValue(this.config.id, String(points.length));
    this.valueEl.title = `${tool.slug} · ${points.length} elementos`;
  }
  protected renderTableData(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
    rawOverride?: unknown,
    pagesLoaded = 1,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(executionErrorMessage(result));
      return;
    }

    const data = result.data ?? result;
    const raw = rawOverride ?? resolveCollection(data, this.config.path)?.items;
    if (!Array.isArray(raw)) {
      this.renderError("La tool no devolvió una lista. Indica `path` o revisa la respuesta.");
      return;
    }

    const columns = Array.isArray(this.config.columns) ? this.config.columns : [];
    if (columns.length === 0) {
      this.renderError("El bloque `table` necesita `columns`.");
      return;
    }

    const limit = Math.min(Math.max(this.config.limit ?? 50, 1), 200);
    const available = raw.slice(0, limit);
    const defaultPageSize = Number(this.config.pages ?? 1) > 1 ? 10 : 0;
    const pageSize = Math.min(
      Math.max(Math.trunc(Number(this.config.pageSize ?? defaultPageSize)) || 0, 0),
      200,
    );
    const pageCount = pageSize > 0 ? Math.max(1, Math.ceil(available.length / pageSize)) : 1;
    const currentPage =
      pageSize > 0 ? Math.min(Math.max(this.tablePage, 1), pageCount) : 1;
    this.tablePage = currentPage;
    const rows =
      pageSize > 0
        ? available.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        : available;

    if (rows.length === 0) {
      this.valueEl.setText(this.config.empty ?? "Sin resultados.");
    } else {
      appendDataTable(this.valueEl, rows, columns, this.config.link);
    }

    if (pageSize > 0 && pageCount > 1) {
      const pager = this.valueEl.createDiv({ cls: "composio-table-pager" });
      const go = (page: number) => {
        this.tablePage = page;
        this.renderTableData(tool, result, at, rawOverride, pagesLoaded);
      };
      const prev = pager.createEl("button", {
        text: "← Anterior",
        cls: "composio-pager-button",
      });
      prev.type = "button";
      prev.disabled = currentPage <= 1;
      prev.addEventListener("click", () => go(currentPage - 1));
      pager.createSpan({
        text: `Página ${currentPage} de ${pageCount}`,
        cls: "composio-pager-status",
      });
      const next = pager.createEl("button", {
        text: "Siguiente →",
        cls: "composio-pager-button",
      });
      next.type = "button";
      next.disabled = currentPage >= pageCount;
      next.addEventListener("click", () => go(currentPage + 1));
    }

    if (this.statusEl) {
      const pageInfo = pageCount > 1 ? ` · página ${currentPage} de ${pageCount}` : "";
      const loadedInfo = pagesLoaded > 1 ? ` · ${pagesLoaded} cargadas` : "";
      this.statusEl.setText(
        `${raw.length} elementos${pageInfo}${loadedInfo} · ${new Date(at).toLocaleTimeString("es-ES")}`,
      );
    }
    if (this.config.id) this.plugin.setBlockValue(this.config.id, String(raw.length));
    this.valueEl.title = `${tool.slug} · ${raw.length} elementos`;
  }
  protected renderValue(
    tool: ComposioTool,
    result: ComposioExecutionResult,
    at: number,
  ): void {
    if (!this.valueEl) return;
    this.valueEl.empty();
    this.valueEl.removeClass("composio-block-error");

    if (isExecutionFailed(result)) {
      this.renderError(executionErrorMessage(result));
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
        const width = Number(this.config.imageWidth);
        const height = Number(this.config.imageHeight);
        this.mountBlockImage(this.valueEl, src, this.config.label || asText(raw), {
          width: Number.isFinite(width) && width > 0 ? width : undefined,
          height: Number.isFinite(height) && height > 0 ? height : undefined,
        });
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
    } else if (format === "relative" || format === "short" || format === "line") {
      this.valueEl.setText(
        formatScalar(raw, {
          format,
          prefix: this.config.prefix,
          suffix: this.config.suffix,
        }),
      );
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
  protected renderBadge(text: string, raw: string): void {
    if (!this.valueEl) return;
    const badge = this.valueEl.createSpan({
      text,
      cls: "composio-badge",
    });
    const color = this.config.map?.[raw];
    if (color) badge.addClass(`is-${color}`);
  }
  protected renderError(message: string): void {
    if (this.valueEl) {
      this.valueEl.empty();
      this.valueEl.addClass("composio-block-error");
      this.valueEl.setText(message);
    }
    if (this.statusEl) this.statusEl.setText("Error");
  }

  protected createResultArea(root: HTMLElement): HTMLElement {
    const wrap = root.createDiv({ cls: "composio-block-result-wrap" });
    const resultEl = wrap.createEl("pre", { cls: "composio-block-result" });
    resultEl.setText("");
    const copy = wrap.createEl("button", {
      text: "Copiar",
      cls: "composio-block-copy",
    });
    copy.title = "Copiar resultado";
    copy.onclick = () => {
      const text = resultEl.textContent ?? "";
      if (!text) return;
      const done = (): void => {
        new Notice("Resultado copiado.");
      };
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard
          .writeText(text)
          .then(done, () => new Notice("No se pudo copiar el resultado."));
        return;
      }
      new Notice("No se pudo copiar el resultado.");
    };
    return resultEl;
  }
  protected async renderButton(root: HTMLElement): Promise<void> {
    if (this.config.description) {
      root.createDiv({
        text: this.config.description,
        cls: "composio-block-desc",
      });
    }

    const actions = root.createDiv({ cls: "composio-block-actions" });
    const resultEl = this.createResultArea(root);
    const writeDisabled = await this.renderAction(actions, this.config, resultEl);
    if (writeDisabled) {
      root.createDiv({
        text: "Acciones de escritura desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
    }
  }
  protected async renderActions(root: HTMLElement): Promise<void> {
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
    const resultEl = this.createResultArea(root);
    let writeDisabled = false;
    for (const config of configs) {
      if (!config.tool) continue;
      writeDisabled =
        (await this.renderAction(actions, { account: this.config.account, ...config }, resultEl)) || writeDisabled;
    }
    if (writeDisabled) {
      root.createDiv({
        text: "Algunas acciones de escritura están desactivadas en Ajustes → Composio Tools.",
        cls: "composio-hint",
      });
    }
  }
  protected async renderForm(root: HTMLElement): Promise<void> {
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
    const dynamicFields: DynamicFormField[] = [];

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
        if (field.optionsFrom?.tool) {
          const status = wrapper.createSpan({
            text: "Cargando opciones…",
            cls: "composio-field-status",
          });
          dynamicFields.push({ field, select, status });
        }
        input = select;
      } else if (type === "textarea" || type === "json") {
        const textarea = wrapper.createEl("textarea");
        textarea.rows = 3;
        if (field.placeholder || type === "json") textarea.placeholder = field.placeholder || "JSON";
        if (field.default !== undefined) textarea.value = asText(field.default);
        input = textarea;
      } else if (type === "number") {
        const number = wrapper.createEl("input", { type: "number" });
        if (field.placeholder) number.placeholder = field.placeholder;
        if (field.default !== undefined) number.value = asText(field.default);
        input = number;
      } else if (type === "date") {
        const date = wrapper.createEl("input", { type: "date" });
        if (field.default !== undefined) date.value = asText(field.default);
        input = date;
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

    for (const item of dynamicFields) {
      this.bindDynamicOptions(item, inputs);
      void this.loadDynamicOptions(item, inputs);
    }

    const actions = root.createDiv({ cls: "composio-block-actions" });
    const submit = actions.createEl("button", {
      text: this.config.submit || "Ejecutar",
      cls: "mod-cta",
    });
    const resultEl = this.createResultArea(root);

    submit.onclick = () => {
      void this.runForm(tool, write, fields, inputs, submit, resultEl);
    };
  }
  protected collectForm(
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
      if (field.type === "json") {
        try {
          values[field.key] = JSON.parse(raw);
        } catch {
          throw new Error(`JSON no válido en ${field.label || field.key}.`);
        }
      } else {
        values[field.key] = field.type === "number" ? Number(raw) : raw;
      }
    }
    return values;
  }
  private bindDynamicOptions(
    item: DynamicFormField,
    inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ): void {
    const source = item.field.optionsFrom;
    if (!source) return;
    for (const key of templateKeys(source.args ?? {})) {
      const dependency = inputs[key];
      if (!dependency) continue;
      dependency.addEventListener("change", () => {
        item.select.value = "";
        void this.loadDynamicOptions(item, inputs, false);
      });
    }
  }
  private async formContext(
    inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ): Promise<Record<string, unknown>> {
    const fixed = (await this.resolveValue(this.config.args ?? {})) as Record<
      string,
      unknown
    >;
    const values: Record<string, unknown> = {};
    for (const [key, input] of Object.entries(inputs)) {
      if (input instanceof HTMLInputElement && input.type === "checkbox") {
        values[key] = input.checked;
        continue;
      }
      const raw = input.value.trim();
      if (!raw) continue;
      values[key] =
        input instanceof HTMLInputElement && input.type === "number" ? Number(raw) : raw;
    }
    return { ...fixed, ...values };
  }
  private async loadDynamicOptions(
    item: DynamicFormField,
    inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    preserve = true,
  ): Promise<void> {
    const source = item.field.optionsFrom;
    if (!source?.tool) return;
    const request = ++this.dynamicOptionsRequest;
    item.select.dataset.optionsRequest = String(request);
    const previous = preserve ? item.select.value : "";
    item.select.disabled = true;
    item.status.removeClass("is-error");
    item.status.setText("Cargando opciones…");
    try {
      const tool = await this.getTool(source.tool);
      if (isWriteTool(tool)) {
        throw new Error("`optionsFrom` solo admite tools de lectura.");
      }
      const formTool = await this.getTool();
      const account = source.account ?? (tool.toolkit?.slug && tool.toolkit.slug === formTool.toolkit?.slug
        ? this.config.account
        : undefined);
      const context = await this.formContext(inputs);
      const baseArgs = (await this.resolveValueWithContext(
        source.args ?? {},
        context,
      )) as Record<string, unknown>;
      const pages = Math.min(
        Math.max(Math.trunc(Number(source.pages ?? 1)) || 1, 1),
        20,
      );
      const pageParam = source.pageParam || "page";
      const perPage = Number(baseArgs.per_page);
      const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
      const options: ReturnType<typeof formOptions> = [];
      const seen = new Set<string>();
      let loadedPages = 0;

      for (let page = 1; page <= pages; page += 1) {
        const args =
          pages > 1 ? { ...baseArgs, [pageParam]: page } : baseArgs;
        try {
          const cacheKey = this.plugin.blockCacheKey(tool.slug, args, account);
          let result = this.plugin.getCachedBlock(cacheKey, ttl)?.result;
          if (!result) {
            result = await this.plugin.client.execute(tool.slug, args, account);
            this.plugin.setCachedBlock(cacheKey, result);
          }
          if (item.select.dataset.optionsRequest !== String(request)) return;
          if (isExecutionFailed(result)) {
            throw new Error(executionErrorMessage(result));
          }
          const batch = formOptions(result.data ?? result, source);
          for (const option of batch) {
            if (seen.has(option.value)) continue;
            seen.add(option.value);
            options.push(option);
          }
          if (batch.length === 0) break;
          loadedPages += 1;
          if (!(perPage > 0) || batch.length < perPage) break;
        } catch (error) {
          if (page > 1) break;
          throw error;
        }
      }

      if (item.select.dataset.optionsRequest !== String(request)) return;
      if (options.length === 0) throw new Error("La tool no devolvió opciones.");
      item.select.empty();
      item.select.createEl("option", { text: "—", value: "" });
      for (const option of options) {
        item.select.createEl("option", { text: option.label, value: option.value });
      }
      item.select.value = options.some((option) => option.value === previous)
        ? previous
        : "";
      item.status.setText(
        `${options.length} opciones${loadedPages > 1 ? ` · ${loadedPages} páginas` : ""}`,
      );
    } catch (error) {
      if (item.select.dataset.optionsRequest === String(request)) {
        item.status.setText(errorMessage(error));
        item.status.addClass("is-error");
      }
    } finally {
      if (item.select.dataset.optionsRequest === String(request)) {
        item.select.disabled = false;
      }
    }
  }
  protected async runForm(
    tool: ComposioTool,
    write: boolean,
    fields: ComposioFormField[],
    inputs: Record<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    button: HTMLButtonElement,
    resultEl: HTMLElement,
  ): Promise<void> {
    const scope = this.plugin.client.accountScope;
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
          void this.executeAction(tool, args, this.config, button, resultEl, scope);
        },
        this.config.account,
      ).open();
      return;
    }

    await this.executeAction(tool, args, this.config, button, resultEl, scope);
  }
  protected insertPayload(payload: string, config: ComposioButtonConfig): void {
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
  protected async renderAction(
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
  protected async runAction(
    tool: ComposioTool,
    config: ComposioButtonConfig,
    button: HTMLButtonElement,
    resultEl: HTMLElement,
  ): Promise<void> {
    const scope = this.plugin.client.accountScope;
    const args = (await this.resolveValue(config.args ?? {})) as Record<
      string,
      unknown
    >;
    const write = isWriteTool(tool);
    if (
      write &&
      shouldConfirmWriteAction(config.confirm, this.plugin.settings.permitirConfirmFalse)
    ) {
      new ConfirmActionModal(
        this.plugin.app,
        config.label || tool.name || tool.slug,
        args,
        () => {
          void this.executeAction(tool, args, config, button, resultEl, scope);
        },
        config.account,
      ).open();
      return;
    }
    await this.executeAction(tool, args, config, button, resultEl, scope);
  }
  protected async executeAction(
    tool: ComposioTool,
    args: Record<string, unknown>,
    config: ComposioButtonConfig,
    button: HTMLButtonElement,
    resultEl: HTMLElement,
    scope: string,
  ): Promise<void> {
    button.disabled = true;
    resultEl.setText("Ejecutando…");
    try {
      if (scope !== this.plugin.client.accountScope) throw new Error("La conexión cambió. Vuelve a intentarlo.");
      if (isWriteTool(tool) && !this.plugin.settings.allowWriteActions) throw new Error("Las acciones de escritura están desactivadas.");
      const result = await this.plugin.client.execute(tool.slug, args, config.account);
      if (isExecutionFailed(result)) {
        const message = executionErrorMessage(result);
        resultEl.setText(message);
        resultEl.addClass("composio-block-error");
        new Notice(`Composio: ${message}`);
        return;
      }
      const pretty = JSON.stringify(result.data ?? result, null, 2);
      resultEl.removeClass("composio-block-error");
      const mode = config.result ?? "inline";
      resultEl.setText(mode === "notice" ? "" : pretty);
      if (mode === "notice" || mode === "both") {
        new Notice(
          config.successMessage || `Composio: ${tool.name || tool.slug} ejecutada.`,
        );
      }
      if (config.id)
        this.plugin.setBlockValue(
          config.id,
          actionResultValue(result, config.idPath),
        );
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
  protected async resolveValue(value: unknown): Promise<unknown> {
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
  protected async resolveValueWithContext(
    value: unknown,
    context: Record<string, unknown>,
  ): Promise<unknown> {
    if (typeof value === "string") return this.resolveVariablesWithContext(value, context);
    if (Array.isArray(value)) {
      return Promise.all(value.map((item) => this.resolveValueWithContext(item, context)));
    }
    if (isRecord(value)) {
      const out: Record<string, unknown> = {};
      for (const [key, item] of Object.entries(value)) {
        out[key] = await this.resolveValueWithContext(item, context);
      }
      return out;
    }
    return value;
  }
  protected async resolveVariablesWithContext(
    text: string,
    context: Record<string, unknown>,
  ): Promise<string> {
    const withContext = text.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (match, rawKey: string) => {
      const key = rawKey.trim();
      return Object.prototype.hasOwnProperty.call(context, key)
        ? asText(context[key])
        : match;
    });
    return this.resolveVariables(withContext);
  }
  protected async resolveVariables(text: string): Promise<string> {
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
