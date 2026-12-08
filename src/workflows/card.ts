import { MarkdownRenderChild, TextFileView, parseYaml, type MarkdownPostProcessorContext } from "obsidian";
import { asText, isRecord, renderTemplate, summarizeItem } from "../blocks/helpers";
import { appendDataTable } from "../blocks/table";
import { errorMessage } from "../lib/errors";
import { prettyJson } from "../lib/json";
import type ComposioToolsPlugin from "../main";
import { parseWorkflowNode, type PrintNode, type WorkflowNode } from "./graph";
import type { WorkflowNodeState } from "./run";

type Panel = { type: "view"; canvas: string; start: string; output: string; label?: string };
const titles: Record<WorkflowNode["type"], string> = {
  start: "Inicio manual", tool: "Herramienta", for: "Por cada elemento",
  if: "Condición", print: "Resultado",
};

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

function nodeDetail(node: WorkflowNode): string | undefined {
  switch (node.type) {
    case "tool": return node.account ? `${node.tool} · ${node.account}` : node.tool;
    case "for": return node.path ? `Recorre ${node.path}` : "Pasa cada elemento de la lista.";
    case "if": return node.op === "older-than-days"
      ? `${node.path ?? "Fecha"} · al menos ${asText(node.value)} días`
      : [node.path, node.op, asText(node.value)].filter(Boolean).join(" ");
    default: return undefined;
  }
}

function describeState(node: WorkflowNode, state: WorkflowNodeState | undefined): string {
  if (!state) return "Por ejecutar";
  switch (state.status) {
    case "running": return "Ejecutando…";
    case "error": return state.message;
    case "skipped": return "Sin datos en esta rama";
    case "done":
      if (state.count === undefined) return "Completado";
      if (node.type === "if") return `${state.count} cumplen la condición`;
      return `${state.count} elementos`;
  }
}

export class WorkflowCard extends MarkdownRenderChild {
  private config?: WorkflowNode | Panel;
  private page = 0;
  private shown?: { node: PrintNode; data: unknown };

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
    const root = this.containerEl.createDiv({ cls: "composio-workflow-card", attr: { "data-kind": config.type } });
    const panel = config.type === "view";
    root.createEl("h3", { text: config.label ?? (panel ? "Workflow" : titles[config.type]) });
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
      if (panel) this.showResult(root, snapshot?.nodes.get(config.output));
      return;
    }
    const detail = nodeDetail(config);
    if (detail) root.createDiv({ cls: "composio-workflow-detail", text: detail });
    const state = snapshot?.nodes.get(config.id);
    if (config.type === "print" && state?.status === "done") {
      this.showResult(root, state);
    } else {
      root.createDiv({
        cls: state?.status === "error" ? "composio-block-error" : "composio-workflow-status",
        text: describeState(config, state),
        attr: { role: "status" },
      });
    }
  }

  private showResult(root: HTMLElement, state: WorkflowNodeState | undefined): void {
    if (state?.status !== "done" || !state.result) return;
    if (this.shown !== state.result) {
      this.shown = state.result;
      this.page = 0;
    }
    const { data, node } = state.result;
    const format = node.format === "auto"
      ? Array.isArray(data) ? "list" : typeof data === "object" && data !== null ? "json" : "text"
      : node.format;
    if (format === "text" || format === "json") {
      root.createEl("pre", {
        cls: "composio-workflow-payload",
        text: format === "json" ? prettyJson(data) : asText(data) || "Sin valor",
      });
      return;
    }
    if (!Array.isArray(data)) {
      root.createDiv({ cls: "composio-block-error", text: `El formato ${format} necesita una lista.` });
      return;
    }
    const rows: unknown[] = data;
    if (!rows.length) {
      root.createDiv({ cls: "composio-workflow-status", text: "Sin resultados" });
      return;
    }
    const pageSize = 10;
    const pages = Math.ceil(rows.length / pageSize);
    const subset = rows.slice(this.page * pageSize, (this.page + 1) * pageSize);
    if (format === "table") {
      const wrap = root.createDiv({ cls: "composio-workflow-payload" });
      const first = rows[0];
      const inferred = isRecord(first) ? Object.keys(first).slice(0, 6).map((path) => ({ path })) : [];
      const columns = node.columns.length ? node.columns : inferred.length ? inferred : [{ label: "Valor", path: "" }];
      appendDataTable(wrap, subset, columns, node.link);
    } else {
      const list = root.createEl("ul", { cls: "composio-workflow-payload" });
      for (const row of subset) {
        list.createEl("li", { text: node.item ? renderTemplate(node.item, row) : summarizeItem(row) });
      }
    }
    const footer = root.createDiv({ cls: "composio-workflow-footer" });
    footer.createSpan({ text: `${rows.length} resultados${pages > 1 ? ` · ${this.page + 1}/${pages}` : ""}` });
    if (pages <= 1) return;
    const previous = footer.createEl("button", { text: "Anterior" });
    const next = footer.createEl("button", { text: "Siguiente" });
    previous.disabled = this.page === 0;
    next.disabled = this.page === pages - 1;
    previous.onclick = () => { this.page--; this.render(); };
    next.onclick = () => { this.page++; this.render(); };
  }
}
