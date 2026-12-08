import { MarkdownRenderChild, TextFileView, parseYaml, type MarkdownPostProcessorContext } from "obsidian";
import { isRecord } from "../../blocks/helpers";
import { errorMessage } from "../../lib/errors";
import type ComposioToolsPlugin from "../../main";
import { nodeLibrary } from "../nodes/library";
import { parseWorkflowNode } from "../nodes/parse";
import type { WorkflowNode } from "../nodes/types";
import { describeNodeState, nodeDetail, renderNodeHeading, renderNodePorts } from "./appearance";
import { WorkflowOutput } from "./output";

type Panel = { type: "view"; canvas: string; start: string; output: string; label?: string };
function parseCard(source: string): WorkflowNode | Panel {
  const data = parseYaml(source) as unknown;
  if (isRecord(data) && data.type === "view") {
    const { canvas, start, output, label } = data;
    if (typeof canvas !== "string" || !canvas.endsWith(".canvas") ||
      typeof start !== "string" || !start.trim() || typeof output !== "string" || !output.trim()) {
      throw new Error("La vista necesita canvas, start y output.");
    }
    return { type: "view", canvas, start, output, label: typeof label === "string" ? label : undefined };
  }
  return parseWorkflowNode(data);
}

export class WorkflowCard extends MarkdownRenderChild {
  private config?: WorkflowNode | Panel;
  private readonly output = new WorkflowOutput();

  constructor(
    el: HTMLElement,
    private readonly plugin: ComposioToolsPlugin,
    private readonly ctx: MarkdownPostProcessorContext,
    private readonly source: string,
  ) {
    super(el);
  }

  onload(): void {
    try {
      this.config = parseCard(this.source);
    } catch (error) {
      this.containerEl.createDiv({ cls: "composio-block-error", text: errorMessage(error) });
      return;
    }
    this.register(this.plugin.workflows.subscribe(() => this.render()));
    this.render();
  }

  private nativeView(): TextFileView | undefined {
    const leaf = this.plugin.app.workspace.getLeavesOfType("canvas").find((item) =>
      item.view.containerEl.contains(this.containerEl));
    return leaf?.view instanceof TextFileView ? leaf.view : undefined;
  }

  private path(): string | undefined {
    if (this.config?.type === "view") return this.config.canvas;
    if (this.ctx.sourcePath.endsWith(".canvas")) return this.ctx.sourcePath;
    return this.nativeView()?.file?.path;
  }

  private render(): void {
    const config = this.config;
    if (!config) return;
    const store = this.plugin.workflows;
    const snapshot = store.snapshot(this.path());
    this.containerEl.empty();
    const panel = config.type === "view";
    const root = this.containerEl.createDiv({
      cls: "composio-workflow-card",
      attr: { "data-kind": config.type, "data-family": panel ? "output" : nodeLibrary[config.type].family },
    });
    if (panel) {
      root.createEl("h3", { text: config.label ?? "Workflow" });
    } else {
      renderNodeHeading(root, config);
      renderNodePorts(root, config);
    }
    if (config.type === "start" || panel) {
      const start = panel ? config.start : config.id;
      const button = root.createEl("button", {
        text: snapshot?.status === "running" ? "Ejecutando…" : "Ejecutar workflow",
        cls: "mod-cta",
      });
      button.disabled = snapshot?.status === "running";
      button.onclick = () => {
        const path = this.path();
        if (path) void store.run(path, start, this.nativeView());
        else message.setText("Abre el Canvas que contiene este nodo.");
      };
      const message = root.createDiv({
        cls: snapshot?.message ? "composio-block-error" : "composio-workflow-status",
        text: snapshot?.message ?? (snapshot?.status === "done" ? "Ejecución completada" : "Solo lectura"),
        attr: { role: "status" },
      });
      if (panel) this.output.render(root, snapshot?.nodes.get(config.output), () => this.render());
      return;
    }
    const detail = nodeDetail(config);
    if (detail) root.createDiv({ cls: "composio-workflow-detail", text: detail });
    const state = snapshot?.nodes.get(config.id);
    if (config.type === "print" && state?.status === "done") {
      this.output.render(root, state, () => this.render());
    } else {
      root.createDiv({
        cls: state?.status === "error" ? "composio-block-error" : "composio-workflow-status",
        text: describeNodeState(config, state),
        attr: { role: "status" },
      });
    }
  }

}
