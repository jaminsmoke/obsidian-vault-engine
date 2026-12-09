import { MarkdownRenderChild, TextFileView, type MarkdownPostProcessorContext } from "obsidian";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../../main";
import { isWorkflowSourcePath } from "../../document/format";
import type { WorkflowTarget } from "../../registry/entries";
import { nodeLibrary } from "../../nodes/library";
import type { WorkflowNode } from "../../nodes/types";
import { describeNodeState, nodeDetail, renderNodeHeading, renderNodePorts } from "./appearance";
import { parseCard, type Panel } from "../inspector/config";
import { WorkflowOutput } from "./output";
import { WorkflowBaseEmbed } from "./base-embed";
import { snapshotForCard } from "./snapshot";
import { workpageOpeningFor } from "../../../workpages/open-context";
import { allowsPageOpen } from "../../engine/trigger-policy";
import { WorkflowParamsModal } from "../params-modal";
import type { WorkflowInputs } from "../../engine/inputs";

export class WorkflowCard extends MarkdownRenderChild {
  private config?: WorkflowNode | Panel;
  private readonly output = new WorkflowOutput();
  private panelTarget?: WorkflowTarget;
  private panelError?: string;
  private manualParams?: WorkflowInputs;
  private locating = false;
  private controls?: HTMLElement;
  private baseEmbed?: WorkflowBaseEmbed;
  private mounted = false;

  constructor(
    el: HTMLElement,
    private readonly plugin: ComposioToolsPlugin,
    private readonly ctx: MarkdownPostProcessorContext,
    private readonly source: string,
    private readonly panelHeading: "h2" | "h3" = "h3",
  ) {
    super(el);
  }

  onload(): void {
    this.mounted = true;
    try {
      this.config = parseCard(this.source);
    } catch (error) {
      this.containerEl.createDiv({ cls: "composio-block-error", text: errorMessage(error) });
      return;
    }
    if (this.config.type === "view" && this.config.base) {
      this.controls = this.containerEl.createDiv();
      const base = this.containerEl.createDiv();
      this.baseEmbed = this.addChild(new WorkflowBaseEmbed(this.plugin.app, base, this.ctx.sourcePath, this.config.base));
    }
    this.register(this.plugin.workflows.subscribe((path) => {
      if (!path || path === this.path()) this.render();
    }));
    this.render();
    if (this.config.type === "view" && this.config.workflow) void this.resolvePanel(this.config, false, true);
  }

  onunload(): void {
    this.mounted = false;
  }

  private nativeView(): TextFileView | undefined {
    const leaf = this.plugin.app.workspace.getLeavesOfType("canvas").find((item) =>
      item.view.containerEl.contains(this.containerEl));
    return leaf?.view instanceof TextFileView ? leaf.view : undefined;
  }

  private path(): string | undefined {
    if (this.config?.type === "view") return this.panelTarget?.path ?? this.config.canvas;
    if (isWorkflowSourcePath(this.ctx.sourcePath)) return this.ctx.sourcePath;
    return this.nativeView()?.file?.path;
  }

  private async resolvePanel(panel: Panel, execute: boolean, auto = false): Promise<void> {
    if (this.locating) return;
    const opening = auto ? workpageOpeningFor(this.containerEl, this.ctx.sourcePath) : undefined;
    this.locating = true;
    this.panelError = undefined;
    this.render();
    try {
      if (panel.workflow) this.panelTarget = await this.plugin.workflows.locate(panel.workflow, panel.event ?? panel.start);
      else {
        const event = panel.event ?? panel.start;
        if (panel.canvas && event) this.panelTarget = { path: panel.canvas, event, kind: "manual" };
      }
      if (execute && this.panelTarget && workpageOpeningFor(this.containerEl, this.ctx.sourcePath)
        && await this.offerParameters(panel, this.panelTarget)) return;
      let shouldRun = execute;
      if (!shouldRun && this.mounted && opening && this.panelTarget?.kind === "page-open"
        && allowsPageOpen(opening, this.panelTarget.path, this.plugin.settings)) {
        shouldRun = this.plugin.workflows.claimPageOpen(opening, this.panelTarget.path, this.panelTarget.event, panel.with);
      }
      if (shouldRun && this.panelTarget) {
        this.manualParams = undefined;
        await this.plugin.workflows.run(this.panelTarget.path, this.panelTarget.event, {
          params: panel.with, publish: panel.publish, origin: this.ctx.sourcePath, opening,
        });
      }
    } catch (error) {
      this.panelTarget = undefined;
      this.panelError = errorMessage(error);
    } finally {
      this.locating = false;
      if (this.mounted) this.render();
    }
  }

  private async offerParameters(panel: Panel, target: WorkflowTarget): Promise<boolean> {
    const inputs = await this.plugin.workflows.eventInputs(target.path, target.event);
    if (!this.mounted) return true;
    if (!inputs || !Object.keys(inputs).length) return false;
    new WorkflowParamsModal(this.plugin.app, {
      title: panel.label ?? panel.workflow ?? t("wf.card.workflow"),
      action: t("wf.card.run"),
      inputs,
      initial: panel.with,
      submit: (params) => { void this.runWithParams(panel, target, params); },
    }).open();
    return true;
  }

  private async runWithParams(panel: Panel, target: WorkflowTarget, params: WorkflowInputs): Promise<void> {
    if (!this.mounted) return;
    this.panelError = undefined;
    this.manualParams = params;
    try {
      await this.plugin.workflows.run(target.path, target.event, {
        params, publish: panel.publish, origin: this.ctx.sourcePath,
      });
    } catch (error) {
      this.panelError = errorMessage(error);
      if (this.mounted) this.render();
    }
  }

  private render(): void {
    const config = this.config;
    if (!config) return;
    const store = this.plugin.workflows;
    const path = this.path();
    const panel = config.type === "view";
    const snapshot = snapshotForCard(store, config, path, this.panelTarget, this.ctx.sourcePath, this.manualParams);
    const controls = this.controls ?? this.containerEl;
    controls.empty();
    const root = controls.createDiv({
      cls: "composio-workflow-card",
      attr: { "data-kind": config.type, "data-family": panel ? "output" : nodeLibrary[config.type].family },
    });
    if (panel) {
      if (config.workflow) root.dataset.workflow = config.workflow;
      root.createEl(this.panelHeading, { text: config.label ?? config.workflow ?? t("wf.card.workflow") });
    } else {
      renderNodeHeading(root, config);
      renderNodePorts(root, config);
    }
    if (config.type === "event" || panel) {
      const error = this.panelError ?? (snapshot?.status === "error" ? snapshot.message : undefined);
      const running = snapshot?.status === "running";
      const button = root.createEl("button", {
        text: error && !running && !this.locating ? t("wf.card.retry") : t("wf.card.run"),
        cls: "mod-cta",
      });
      button.disabled = this.locating || running;
      button.onclick = () => {
        if (panel) {
          void this.resolvePanel(config, true);
          return;
        }
        const path = this.path();
        if (path) void store.run(path, config.id, { view: this.nativeView() });
        else message.setText(t("wf.card.openCanvas"));
      };
      if (!panel) {
        const inspect = root.createEl("button", { text: t("wf.card.inspect") });
        inspect.onclick = () => {
          const path = this.path();
          if (path) void this.plugin.inspectWorkflow(path, config.id);
        };
      }
      const result = panel && config.output ? snapshot?.outputs.get(config.output) : undefined;
      const node = panel && config.output ? snapshot?.nodes.get(config.output) : undefined;
      const data = result?.data ?? (node?.status === "done" ? node.result?.data : undefined);
      const empty = Array.isArray(data) && data.length === 0;
      const opening = panel ? workpageOpeningFor(this.containerEl, this.ctx.sourcePath) : undefined;
      const launchesOnOpen = this.panelTarget?.kind === "page-open" && opening
        && allowsPageOpen(opening, this.panelTarget.path, this.plugin.settings);
      const messageIsError = Boolean(error && !this.locating && !running);
      const status = running ? t("detail.running")
        : this.locating ? t("wf.card.resolving")
        : error ?? (snapshot?.status === "done" ? t("wf.card.done")
          : launchesOnOpen ? t("wf.card.automatic") : t("wf.card.pending"));
      const message = root.createDiv({
        cls: messageIsError ? "composio-block-error" : "composio-workflow-status",
        text: status,
        attr: { role: "status" },
      });
      message.hidden = !running && !this.locating && snapshot?.status === "done" && empty;
      if (panel && config.output) {
        if (result) this.output.renderValue(root, result.data);
        else this.output.render(root, node);
      }
      if (panel) this.baseEmbed?.show(path, snapshot?.publishedAt);
      return;
    }
    const detail = nodeDetail(config);
    if (detail) root.createDiv({ cls: "composio-workflow-detail", text: detail });
    const state = snapshot?.nodes.get(config.id);
    if (config.type === "print" && state?.status === "done") {
      this.output.render(root, state);
    } else {
      root.createDiv({
        cls: state?.status === "error" ? "composio-block-error" : "composio-workflow-status",
        text: describeNodeState(config, state),
        attr: { role: "status" },
      });
    }
    const nodePath = this.path();
    if (nodePath) {
      const inspect = root.createEl("button", { text: t("wf.card.inspect") });
      inspect.onclick = () => void this.plugin.inspectWorkflow(nodePath, config.id);
    }
  }

}
