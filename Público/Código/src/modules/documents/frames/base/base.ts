import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  parseYaml,
} from "obsidian";
import type { ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { parseFrameConfig, type ParsedFrameConfig } from "../shared/helpers";
import type { FrameConfig } from "../shared/types";
import { isTrustedNotePath } from "../../../../core/security/policy/safe-mode";
import type VaultEnginePlugin from "../../../../main";
import {
  bindDynamicOptions,
  collectForm,
  formContext,
  loadDynamicOptions,
  renderForm,
  runForm,
} from "../form/form";
import {
  createResultArea,
  executeAction,
  insertPayload,
  renderAction,
  renderActions,
  renderButton,
  runAction,
} from "../form/actions";
import { loadValue, loadValueInner } from "../load/value";
import {
  loadFields,
  loadFieldsInner,
  loadList,
  loadListInner,
  loadPagedCollection,
} from "../load/collection";
import { renderChartData } from "../render/chart";
import { renderCollection } from "../render/collection";
import { renderError } from "../render/error";
import { renderFields } from "../render/fields";
import { renderListData } from "../render/list";
import { renderTableData } from "../render/table";
import { renderTimelineData } from "../render/timeline";
import { renderBadge, renderValue } from "../render/value";
import {
  resolveValue,
  resolveValueWithContext,
  resolveVariables,
  resolveVariablesWithContext,
} from "./resolve";

export type BlockInternals = {
  root: HTMLElement;
  header: HTMLElement | null;
  plain: boolean;
};

/** Lógica compartida por todas las familias de bloques; cada familia implementa `render`. */
export abstract class BaseFrame extends MarkdownRenderChild {
  protected plugin: VaultEnginePlugin;
  protected ctx: MarkdownPostProcessorContext;
  protected config: FrameConfig;
  protected configError: string | undefined;
  protected valueEl: HTMLElement | null = null;
  protected statusEl: HTMLElement | null = null;
  protected dynamicOptionsRequest = 0;
  protected tablePage = 1;

  constructor(
    containerEl: HTMLElement,
    plugin: VaultEnginePlugin,
    ctx: MarkdownPostProcessorContext,
    source: string,
    parsed: ParsedFrameConfig<FrameConfig> = parseFrameConfig<FrameConfig>(source, parseYaml),
  ) {
    super(containerEl);
    this.plugin = plugin;
    this.ctx = ctx;
    this.config = parsed.config;
    this.configError = parsed.error;
  }

  /** Pinta el error de YAML y evita seguir con una configuración vacía. */
  protected renderConfigError(root: HTMLElement): boolean {
    if (!this.configError) return false;
    root.createDiv({ text: this.configError, cls: "ve-block-error" });
    return true;
  }

  onload(): void {
    void this.render();
  }

  protected abstract render(): Promise<void>;

  protected setupRoot(): BlockInternals {
    const root = this.containerEl;
    const plain = this.config.plain === true;
    root.empty();
    root.addClass(plain ? "ve-block-plain" : "ve-block");

    let header: HTMLElement | null = null;
    if (!plain) {
      header = root.createDiv({ cls: "ve-block-header" });
      header.createSpan({
        text: this.config.label || this.config.tool,
        cls: "ve-block-label",
      });
    }
    return { root, header, plain };
  }

  protected createRefreshButton(header: HTMLElement | null, title: string, load: () => void): void {
    if (!header) return;
    const refresh = header.createEl("button", {
      text: "↻",
      cls: "ve-block-refresh",
    });
    refresh.title = title;
    refresh.onclick = load;
  }

  protected createValueStatus(plain: boolean): void {
    this.valueEl = this.containerEl.createDiv({ cls: "ve-block-value" });
    this.statusEl = plain ? null : this.containerEl.createDiv({ cls: "ve-block-status" });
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
    this.valueEl.removeClass("ve-block-error");
    const gate = this.valueEl.createDiv({ cls: "ve-safe-gate" });
    gate.createDiv({
      text: t("block.safeGate"),
      cls: "ve-safe-gate-text",
    });
    const button = gate.createEl("button", { text: t("block.load"), cls: "mod-cta" });
    button.onclick = () => onLoad();
    if (this.statusEl) this.statusEl.setText(t("block.safeGateStatus"));
  }

  protected mountBlockImage(
    parent: HTMLElement,
    src: string,
    alt: string,
    size?: { width?: number; height?: number },
  ): void {
    this.plugin.mountExternalImage(parent, src, alt, "ve-image", {
      width: size?.width != null ? String(size.width) : undefined,
      height: size?.height != null ? String(size.height) : undefined,
    });
  }
  protected async getTool(slug = this.config.tool): Promise<ComposioTool> {
    if (!slug) throw new Error(t("block.missingTool"));
    const cached = this.plugin.tools.find((tool) => tool.slug === slug);
    if (cached) return cached;
    const tool = await this.plugin.client.getTool(slug);
    this.plugin.tools.push(tool);
    return tool;
  }

  // Métodos delegados a módulos (cuerpos idénticos; `this` se preserva por asignación de campo).
  protected loadValue = loadValue;
  protected loadValueInner = loadValueInner;
  protected loadList = loadList;
  protected loadListInner = loadListInner;
  protected loadPagedCollection = loadPagedCollection;
  protected loadFields = loadFields;
  protected loadFieldsInner = loadFieldsInner;
  protected renderFields = renderFields;
  protected renderListData = renderListData;
  protected renderTimelineData = renderTimelineData;
  protected renderChartData = renderChartData;
  protected renderTableData = renderTableData;
  protected renderValue = renderValue;
  protected renderBadge = renderBadge;
  protected renderCollection = renderCollection;
  protected renderError = renderError;
  protected renderForm = renderForm;
  protected collectForm = collectForm;
  protected bindDynamicOptions = bindDynamicOptions;
  protected formContext = formContext;
  protected loadDynamicOptions = loadDynamicOptions;
  protected runForm = runForm;
  protected createResultArea = createResultArea;
  protected renderButton = renderButton;
  protected renderActions = renderActions;
  protected renderAction = renderAction;
  protected runAction = runAction;
  protected executeAction = executeAction;
  protected insertPayload = insertPayload;
  protected resolveValue = resolveValue;
  protected resolveValueWithContext = resolveValueWithContext;
  protected resolveVariablesWithContext = resolveVariablesWithContext;
  protected resolveVariables = resolveVariables;
}
