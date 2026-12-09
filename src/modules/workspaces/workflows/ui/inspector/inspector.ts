import { ItemView, Notice, parseYaml, type WorkspaceLeaf } from "obsidian";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../../main";
import { updateCanvasNode } from "../../canvas/edit";
import { isWorkflowSourceExtension, parseWorkflowDocument } from "../../canvas/format";
import { readWorkflowGraph, type WorkflowGraph } from "../../canvas/graph";
import { nodeLibrary } from "../../nodes/library";
import { describeNodeState } from "../card/appearance";
import { renderDataviewForm } from "./forms/dataview";
import { renderEventForm } from "./forms/event";
import { renderIfForm } from "./forms/condition";
import type { RenderedEditor, SaveNode } from "./forms/form";
import { renderSettings, section } from "./settings";
import { renderTrace, stateTrace } from "./trace";

export const INSPECTOR_VIEW_TYPE = "composio-workflow-inspector";

type RunParts = {
  status: HTMLElement;
  outcome: HTMLElement;
  rows: Map<string, { button: HTMLButtonElement; status: HTMLElement }>;
  editor?: RenderedEditor;
};

export class WorkflowInspectorView extends ItemView {
  private path?: string;
  private selected?: string;
  private graph?: WorkflowGraph;
  private loadError?: string;
  private revision = 0;
  private runParts?: RunParts;
  private unsubscribe?: () => void;

  constructor(leaf: WorkspaceLeaf, private readonly plugin: ComposioToolsPlugin) {
    super(leaf);
  }

  getViewType(): string { return INSPECTOR_VIEW_TYPE; }
  getDisplayText(): string { return t("wf.insp.title"); }
  getIcon(): string { return "scan-search"; }

  async onOpen(): Promise<void> {
    this.unsubscribe = this.plugin.workflows.subscribe((path) => {
      if (!path || path === this.path) this.renderRun();
    });
    this.registerEvent(this.app.vault.on("modify", (file) => {
      if (file.path === this.path) void this.loadGraph(file.path);
    }));
    this.render();
  }

  async onClose(): Promise<void> {
    this.unsubscribe?.();
    this.revision += 1;
    this.runParts = undefined;
  }

  /**
   * Fija el destino del panel. `nodeId` elige un nodo; `null` vuelve a la vista
   * del workflow (sin nodo) cuando el Canvas se queda sin selección.
   */
  async setTarget(path?: string, nodeId?: string | null): Promise<void> {
    const active = this.app.workspace.getActiveFile();
    const next = path ?? (active && isWorkflowSourceExtension(active.extension) ? active.path : undefined);
    const changed = next !== this.path;
    if (changed) {
      this.graph = undefined;
      this.selected = undefined;
      this.loadError = undefined;
    }
    this.path = next;
    const before = this.selected;
    if (nodeId === null) this.selected = undefined;
    else if (nodeId) this.selected = nodeId;
    const selectionChanged = this.selected !== before;
    if (changed || !next) this.render();
    if (!next) return;
    // Con el grafo ya leído solo cambia el nodo elegido: no se relee el archivo.
    if (!changed && this.graph) {
      if (selectionChanged) this.render();
      return;
    }
    await this.loadGraph(next);
  }

  private async loadGraph(path: string): Promise<void> {
    if (path !== this.path) return;
    const revision = ++this.revision;
    let graph: WorkflowGraph | undefined;
    let message: string | undefined;
    try {
      const file = this.app.vault.getFileByPath(path);
      if (!file || !isWorkflowSourceExtension(file.extension)) throw new Error(t("wf.insp.notFound"));
      const raw = parseWorkflowDocument(await this.app.vault.read(file));
      graph = readWorkflowGraph(raw, (source) => parseYaml(source) as unknown);
    } catch (error) {
      message = errorMessage(error);
    }
    if (revision !== this.revision || path !== this.path) return;
    this.graph = graph;
    this.loadError = message;
    // Sin nodo elegido se enseña el workflow: el nodo aparece al seleccionarlo.
    if (graph && this.selected && !graph.nodes.has(this.selected)) this.selected = undefined;
    this.render();
  }

  private render(): void {
    const root = this.contentEl;
    this.runParts = undefined;
    root.empty();
    const wrap = root.createDiv({ cls: "composio-workflow-inspector" });
    const { path, graph } = this;
    if (!path) {
      wrap.createDiv({ cls: "composio-workflow-status", text: t("wf.insp.empty") });
      return;
    }
    wrap.createEl("h4", { text: path.split("/").pop() ?? path });
    wrap.createDiv({ cls: "composio-workflow-detail", text: path });
    if (this.loadError) wrap.createDiv({ cls: "composio-workflow-inspector-error", text: this.loadError });
    if (!graph) return;
    const status = wrap.createDiv({ cls: "composio-workflow-status" });
    const list = wrap.createDiv({ cls: "composio-workflow-inspector-list" });
    const rows: RunParts["rows"] = new Map();
    for (const [id, node] of graph.nodes) {
      const button = list.createEl("button", {
        cls: "composio-workflow-inspector-node", attr: { "aria-pressed": String(id === this.selected) },
      });
      button.toggleClass("is-active", id === this.selected);
      button.createSpan({ cls: "composio-workflow-inspector-node-name", text: node.label ?? nodeLibrary[node.type].title });
      rows.set(id, { button, status: button.createSpan({ cls: "composio-workflow-inspector-node-state" }) });
      button.onclick = () => {
        if (this.selected === id) return;
        // La misma selección en el workflow: el panel y el grafo no se separan.
        this.plugin.selectWorkflowNode(path, id);
        this.selected = id;
        this.render();
        this.runParts?.rows.get(id)?.button.focus({ preventScroll: true });
      };
    }
    let editor: RenderedEditor | undefined;
    const node = this.selected ? graph.nodes.get(this.selected) : undefined;
    if (node) {
      const settings = renderSettings(wrap, node);
      const save: SaveNode = async (patch, notice) => {
        if (this.plugin.workflows.snapshot(path)?.status === "running") throw new Error(t("wf.insp.waitRun"));
        await updateCanvasNode(this.app, path, node.id, patch);
        await this.loadGraph(path);
        new Notice(notice ?? t("wf.insp.nodeUpdated", { id: node.id }));
      };
      if (node.type === "event") editor = renderEventForm(settings, node, save);
      if (node.type === "if") editor = renderIfForm(settings, node, save);
      if (node.type === "dataview") {
        const start = [...graph.nodes.values()].find((item) => item.type === "event");
        editor = renderDataviewForm(settings, node, { plugin: this.plugin, start, path, save });
      }
    }
    this.runParts = { status, rows, editor, outcome: wrap.createDiv() };
    this.renderRun();
  }

  private renderRun(): void {
    const { runParts: parts, graph } = this;
    if (!parts || !graph) return;
    const snapshot = this.plugin.workflows.snapshot(this.path);
    const running = snapshot?.status === "running";
    const label = !snapshot ? t("wf.insp.noRuns")
      : running ? t("detail.running")
      : snapshot.status === "done" ? t("wf.insp.lastDone")
      : t("wf.insp.errorPrefix", { message: snapshot.message ?? "" });
    parts.status.setText(label);
    parts.editor?.setRunning(running);
    for (const [id, node] of graph.nodes) {
      const row = parts.rows.get(id);
      const state = snapshot?.nodes.get(id);
      row?.button.setAttr("data-state", state?.status ?? "idle");
      row?.status.setText(describeNodeState(node, state));
    }
    parts.outcome.empty();
    if (!this.selected) return;
    const state = snapshot?.nodes.get(this.selected);
    const run = section(parts.outcome, t("wf.insp.lastRun"));
    const trace = stateTrace(state);
    if (trace) renderTrace(run, trace, 0);
    else run.createDiv({ cls: "composio-workflow-status", text: t("wf.insp.noTrace") });
    if (state?.status === "error") {
      section(parts.outcome, t("common.error")).createDiv({ cls: "composio-workflow-inspector-error", text: state.message });
    }
  }
}
