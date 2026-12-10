import { ItemView, Notice, parseYaml, type WorkspaceLeaf } from "obsidian";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../../main";
import { updateCanvasNode } from "../../canvas/edit";
import { isWorkflowSourceExtension } from "../../document/format";
import { read, type Card, type Draft } from "../../editor/document";
import type { WorkflowInspectorSession } from "../../editor/surface";
import type { WorkflowSnapshot } from "../../engine/controller";
import { nodeLibrary } from "../../nodes/library";
import { describeNodeState } from "../card/appearance";
import type { RenderedEditor } from "./forms/form";
import { renderGraphControls } from "./graph-controls";
import { createNodeEditor, type NodeEditor } from "./node-editor";
import { paintResults } from "./results";
import { renderSettings, section } from "./settings";
import { renderTrace, stateTrace } from "./trace";

export const INSPECTOR_VIEW_TYPE = "composio-workflow-inspector";

type RunParts = {
  status: HTMLElement;
  outcome: HTMLElement;
  rows: Map<string, { button: HTMLButtonElement; status: HTMLElement }>;
  connections?: RenderedEditor;
  results: HTMLElement;
  output: HTMLElement;
  shown?: WorkflowSnapshot;
};

export class WorkflowInspectorView extends ItemView {
  private path?: string;
  private selected?: string;
  private draft?: Draft;
  private live?: WorkflowInspectorSession;
  private wireKey?: string;
  private loadError?: string;
  private revision = 0;
  private runParts?: RunParts;
  private unsubscribe?: () => void;
  private editing?: { key: string; card: Card; editor: NodeEditor };

  constructor(
    leaf: WorkspaceLeaf, private readonly plugin: ComposioToolsPlugin,
    private readonly drafts: Map<string, NodeEditor>,
  ) {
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
    this.plugin.workflowInspectorClosed(this.path);
    this.unsubscribe?.();
    this.revision += 1;
    this.runParts = undefined;
    this.retainEditor();
  }

  /**
   * Fija el destino del panel. `nodeId` elige un nodo; `null` vuelve a la vista
   * del workflow (sin nodo) cuando el Canvas se queda sin selección.
   */
  selectedNode(): string | undefined {
    return this.selected;
  }

  async setTarget(path?: string, nodeId?: string | null): Promise<void> {
    const active = this.app.workspace.getActiveFile();
    const next = path ?? (active && isWorkflowSourceExtension(active.extension) ? active.path : undefined);
    const changed = next !== this.path;
    if (changed) {
      this.draft = undefined;
      this.live = undefined;
      this.wireKey = undefined;
      this.selected = undefined;
      this.loadError = undefined;
    }
    this.path = next;
    const before = this.selected;
    if (nodeId === null) this.selected = undefined;
    else if (nodeId) this.selected = nodeId;
    else if (changed && next) {
      const selection = this.plugin.workflowEditor(next)?.inspectorSession()?.inspectorState().selection;
      if (selection && "node" in selection) this.selected = selection.node;
    }
    const selectionChanged = this.selected !== before;
    if (!next) { this.render(); return; }
    if (this.syncLive(changed || selectionChanged)) return;
    if (!changed && this.draft && !this.live) {
      if (selectionChanged) this.render();
      return;
    }
    this.live = undefined;
    if (changed) this.render();
    await this.loadGraph(next);
  }

  private syncLive(force = false): boolean {
    const live = this.path ? this.plugin.workflowEditor(this.path)?.inspectorSession() : undefined;
    if (!live) return false;
    const state = live.inspectorState();
    const wireKey = state.selection && "wire" in state.selection ? state.selection.wire.key : undefined;
    const redraw = force || this.live !== live || this.draft !== state.draft || this.wireKey !== wireKey;
    this.revision++;
    this.live = live;
    this.draft = state.draft;
    this.wireKey = wireKey;
    this.loadError = undefined;
    if (this.selected && !this.draft.cards.has(this.selected)) this.selected = undefined;
    if (redraw) this.render();
    else this.renderRun();
    return true;
  }

  private async loadGraph(path: string): Promise<void> {
    if (path !== this.path || this.syncLive()) return;
    const revision = ++this.revision;
    let draft: Draft | undefined;
    let message: string | undefined;
    try {
      const file = this.app.vault.getFileByPath(path);
      if (!file || !isWorkflowSourceExtension(file.extension)) throw new Error(t("wf.insp.notFound"));
      draft = read(await this.app.vault.read(file), (source) => parseYaml(source) as unknown);
    } catch (error) {
      message = errorMessage(error);
    }
    if (revision !== this.revision || path !== this.path) return;
    if (this.syncLive()) return;
    this.live = undefined;
    this.wireKey = undefined;
    this.draft = draft;
    this.loadError = message;
    if (draft && this.selected && !draft.cards.has(this.selected)) this.selected = undefined;
    this.render();
  }

  private render(): void {
    const root = this.contentEl;
    const previous = this.retainEditor();
    this.runParts = undefined;
    root.empty();
    const wrap = root.createDiv({ cls: "composio-workflow-inspector" });
    const { path, draft } = this;
    if (!path) {
      wrap.createDiv({ cls: "composio-workflow-status", text: t("wf.insp.empty") });
      return;
    }
    wrap.createEl("h4", { text: path.split("/").pop() ?? path });
    wrap.createDiv({ cls: "composio-workflow-detail", text: path });
    if (this.loadError) wrap.createDiv({ cls: "composio-workflow-inspector-error", text: this.loadError });
    if (!draft) return;
    const { graph } = draft;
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
    const card = this.selected ? draft.cards.get(this.selected) : undefined;
    if (card) {
      const settings = renderSettings(wrap, card.node);
      const key = JSON.stringify([path, card.node.id, card.fileId]);
      const saved = this.drafts.get(key);
      const start = [...graph.nodes.values()].find((node) => node.type === "event");
      const editor = saved ?? (previous?.key === key && previous.editor.source === card.settings
        ? previous.editor
        : createNodeEditor(root.ownerDocument, card.node, card.settings, { plugin: this.plugin, path, start }));
      this.editing = { key, card, editor };
      settings.append(editor.panel);
      editor.bind({
        save: (change, notice) => this.save(path, key, editor, card, change, notice),
        discard: () => { this.releaseEditor(key, editor); this.render(); },
      });
    }
    const connections = this.live && renderGraphControls(wrap, this.live, this.live.inspectorState(), this.selected);
    const outcome = wrap.createDiv();
    const results = wrap.createEl("details", { cls: "composio-workflow-inspector-section" });
    results.createEl("summary", { text: t("wf.editor.outputTitle") });
    results.open = true;
    const output = results.createDiv({ cls: "composio-workflow-editor-result" });
    this.runParts = { status, rows, connections, outcome, results, output };
    this.renderRun();
  }

  private retainEditor() {
    const current = this.editing;
    this.editing = undefined;
    if (current) {
      current.editor.bind();
      current.editor.panel.remove();
      if (current.editor.dirty()) this.drafts.set(current.key, current.editor);
      else this.drafts.delete(current.key);
    }
    return current;
  }

  private releaseEditor(key: string, editor: NodeEditor) {
    this.drafts.delete(key);
    if (this.editing?.editor === editor) {
      editor.bind();
      this.editing = undefined;
    }
  }

  private async save(
    path: string, key: string, editor: NodeEditor, card: Card,
    change: string | Record<string, unknown>, notice?: string,
  ) {
    const ensureIdle = () => {
      if (this.plugin.workflows.isRunning(path)) throw new Error(t("wf.insp.waitRun"));
    };
    ensureIdle();
    const opened = this.plugin.workflowEditor(path);
    const live = opened?.inspectorSession();
    if (live) {
      live.editNode(card.node.id, editor.source, change);
    } else {
      if (opened) throw new Error(t("wf.editor.loading"));
      if (typeof change === "string") throw new Error(t("wf.insp.openForYaml"));
      await updateCanvasNode(this.app, path, card.node.id, change, { expected: editor.source, beforeWrite: ensureIdle });
    }
    this.releaseEditor(key, editor);
    if (path === this.path && !this.syncLive(true)) await this.loadGraph(path);
    new Notice(notice ?? t("wf.insp.nodeUpdated", { id: card.node.id }));
  }

  private renderRun(): void {
    const { runParts: parts, draft, path } = this;
    if (!parts || !draft || !path) return;
    const snapshot = this.plugin.workflows.snapshot(this.path);
    const running = snapshot?.status === "running";
    const label = !snapshot ? t("wf.insp.noRuns")
      : running ? t("detail.running")
      : snapshot.status === "done" ? t("wf.insp.lastDone")
      : t("wf.insp.errorPrefix", { message: snapshot.message ?? "" });
    parts.status.setText(label);
    const locked = this.live?.inspectorState().busy || this.plugin.workflows.isRunning(path);
    const editing = this.editing;
    if (editing) editing.editor.update(locked, editing.card.settings, Boolean(this.live));
    parts.connections?.setRunning(locked);
    for (const [id, node] of draft.graph.nodes) {
      const row = parts.rows.get(id);
      const state = snapshot?.nodes.get(id);
      row?.button.setAttr("data-state", state?.status ?? "idle");
      row?.status.setText(describeNodeState(node, state));
    }
    const completed = snapshot && !running ? snapshot : undefined;
    if (completed !== parts.shown) {
      if (completed) paintResults(parts.output, completed);
      else parts.output.empty();
      parts.shown = completed;
    }
    parts.results.hidden = !completed || parts.output.hidden;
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
