import { ItemView, Notice, parseYaml, stringifyYaml, type WorkspaceLeaf } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowHost } from "../../host";
import { isWorkflowSourceExtension } from "../document/format";
import { read, type Card, type Draft } from "../editor/scene/document";
import type { WorkflowDetailsSession } from "../editor/surface";
import type { WorkflowSnapshot } from "../../engine/snapshots";
import { describeNodeState } from "../nodes/state";
import { isRecord } from "../../../../core/data/guards";
import { renderNodeView, type NodeView } from "./node-view";
import { eventReaching, nodeIdProblem, patchProblem } from "./properties/patch";
import { paintResults } from "./results";
import { stateTrace, traceRows } from "./trace";
import { detailInfo, detailNote } from "./ui/row";
import { sectionMemory } from "./ui/state";
import { renderWorkflowView, type WorkflowView } from "./workflow-view";
import { writeWorkflowId, writeWorkflowNode, writeWorkflowSubscriptions, writeWorkflowVariables } from "./write";
import { workflowId } from "../nodes/outputs";

/** Id de la vista Obsidian del panel Details (P247). */
export const DETAILS_VIEW_TYPE = "ve-workflow-details";

/** Id anterior (P247): las pestañas guardadas con él se migran al cargar. */
export const LEGACY_DETAILS_VIEW_TYPE = "composio-workflow-inspector";

/** Lo que se repinta al cambiar la ejecución: una de las dos vistas. */
type RunParts = { node?: NodeView; workflow?: WorkflowView; shown?: WorkflowSnapshot };

export class WorkflowDetailsView extends ItemView {
  private path?: string;
  private selected?: string;
  private draft?: Draft;
  private live?: WorkflowDetailsSession;
  private wireKey?: string;
  private loadError?: string;
  private revision = 0;
  private runParts?: RunParts;
  private unsubscribe?: () => void;
  /** Búsqueda del filtro de propiedades; se conserva al repintar tras guardar. */
  private readonly filter = { query: "" };

  constructor(leaf: WorkspaceLeaf, private readonly plugin: WorkflowHost) {
    super(leaf);
  }

  getViewType(): string { return DETAILS_VIEW_TYPE; }
  getDisplayText(): string { return t("wf.details.title"); }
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
    this.plugin.workflowDetailsClosed(this.path);
    this.unsubscribe?.();
    this.revision += 1;
    this.runParts = undefined;
  }

  /**
   * Fija el destino del panel. `nodeId` elige un nodo; `null` vuelve a la vista
   * del workflow (sin nodo) cuando el editor se queda sin selección.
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
      const selection = this.plugin.workflowEditor(next)?.detailsSession()?.detailsState().selection;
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
    const live = this.path ? this.plugin.workflowEditor(this.path)?.detailsSession() : undefined;
    if (!live) return false;
    const state = live.detailsState();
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
      if (!file || !isWorkflowSourceExtension(file.extension)) throw new Error(t("wf.details.notFound"));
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
    // Tras guardar un campo se repinta todo: se conservan el foco y el scroll.
    const active = root.ownerDocument.activeElement;
    const focusKey = active && root.contains(active)
      ? active.closest<HTMLElement>("[data-detail-key]")?.dataset.detailKey
      : undefined;
    const scroll = root.scrollTop;
    this.runParts = undefined;
    root.empty();
    const wrap = root.createDiv({ cls: "ve-details" });
    const { path, draft } = this;
    if (!path) {
      wrap.createDiv({ cls: "ve-workflow-status", text: t("wf.details.empty") });
      return;
    }
    if (this.loadError) wrap.createDiv({ cls: "ve-details-error", text: this.loadError });
    if (!draft) {
      wrap.createDiv({ cls: "ve-workflow-detail", text: path });
      return;
    }
    const card = this.selected ? draft.cards.get(this.selected) : undefined;
    if (card) {
      const node = this.renderNode(wrap, path, draft, card);
      this.runParts = { node };
    } else {
      const view = renderWorkflowView(wrap, {
        path, draft, live: this.live, memory: sectionMemory, filter: this.filter,
        onSelect: (id) => {
          // La misma selección en el workflow: el panel y el grafo no se separan.
          this.plugin.selectWorkflowNode(path, id);
          this.selected = id;
          this.render();
        },
        setWorkflowId: (workflow) => this.saveWorkflowId(path, draft, workflow),
        setVariables: (variables) => this.saveVariables(path, variables),
        setSubscriptions: (subscriptions) => this.saveSubscriptions(path, subscriptions),
        onRun: (event) => this.live?.runEvent(event),
        hasRun: this.hasRun(path),
      });
      this.runParts = { workflow: view };
    }
    this.renderRun();
    if (focusKey) {
      const target = wrap.querySelector(`[data-detail-key="${CSS.escape(focusKey)}"]`)
        ?.querySelector<HTMLElement>("input, select, textarea, button:not(.ve-details-reset)");
      target?.focus({ preventScroll: true });
    }
    root.scrollTop = scroll;
  }

  /**
   * Id del workflow (P250): mismo valor en todos los eventos, único en la
   * bóveda. Vacío lo quita (los eventos automáticos dejan de registrarse).
   */
  private async saveWorkflowId(path: string, draft: Draft, text: string): Promise<void> {
    const workflow = workflowId(text.trim() || undefined);
    if (workflow) {
      const other = (await this.plugin.workflows.listWorkflows())
        .find((entry) => entry.workflow === workflow && entry.path !== path);
      if (other) throw new Error(t("wf.details.workflowIdTaken", { workflow, path: other.path }));
    }
    const ensureIdle = () => {
      if (this.plugin.workflows.isRunning(path)) throw new Error(t("wf.details.waitRun"));
    };
    ensureIdle();
    const opened = this.plugin.workflowEditor(path);
    const live = opened?.detailsSession();
    if (live) live.setWorkflowId(workflow);
    else {
      if (opened) throw new Error(t("wf.editor.loading"));
      const events = [...draft.graph.nodes.values()].filter((node) => node.type === "event").map((node) => node.id);
      await writeWorkflowId(this.app, path, events, workflow, ensureIdle);
    }
    if (path === this.path && !this.syncLive(true)) await this.loadGraph(path);
  }

  /**
   * Variables del workflow (P257): en el editor abierto (un paso de deshacer)
   * o, con el editor cerrado, reescribiendo `variables` en el archivo.
   */
  private async saveVariables(path: string, variables: Record<string, unknown>): Promise<void> {
    const ensureIdle = () => {
      if (this.plugin.workflows.isRunning(path)) throw new Error(t("wf.details.waitRun"));
    };
    ensureIdle();
    const opened = this.plugin.workflowEditor(path);
    const live = opened?.detailsSession();
    if (live) live.setVariables(variables);
    else {
      if (opened) throw new Error(t("wf.editor.loading"));
      await writeWorkflowVariables(this.app, path, variables, ensureIdle);
    }
    if (path === this.path && !this.syncLive(true)) await this.loadGraph(path);
  }

  /**
   * Suscripciones del workflow (P266): en el editor abierto (un paso de
   * deshacer) o, con el editor cerrado, reescribiendo `subscriptions`.
   */
  private async saveSubscriptions(path: string, subscriptions: readonly unknown[]): Promise<void> {
    const ensureIdle = () => {
      if (this.plugin.workflows.isRunning(path)) throw new Error(t("wf.details.waitRun"));
    };
    ensureIdle();
    const opened = this.plugin.workflowEditor(path);
    const live = opened?.detailsSession();
    if (live) live.setSubscriptions(subscriptions);
    else {
      if (opened) throw new Error(t("wf.editor.loading"));
      await writeWorkflowSubscriptions(this.app, path, subscriptions, ensureIdle);
    }
    if (path === this.path && !this.syncLive(true)) await this.loadGraph(path);
  }

  private renderNode(parent: HTMLElement, path: string, draft: Draft, card: Card): NodeView {
    const parsed = parseYaml(card.settings) as unknown;
    const raw = isRecord(parsed) ? parsed : {};
    const start = [...draft.graph.nodes.values()].find((node) => node.type === "event");
    const notify = (message: string) => { new Notice(message); };
    return renderNodeView(parent, {
      card, draft, path, plugin: this.plugin, live: this.live, start: start?.type === "event" ? start : undefined,
      memory: sectionMemory, filter: this.filter, raw, hasRun: this.hasRun(path, card.node.id),
      parseYaml: (source) => parseYaml(source) as unknown,
      stringifyYaml: (value) => stringifyYaml(value),
      commit: (patch, notice) => this.commit(path, draft, card, raw, patch, notice),
      onError: notify,
      onRun: () => {
        const event = eventReaching(draft.graph, card.node.id);
        if (!event) { notify(t("wf.details.noEvent")); return; }
        this.live?.runEvent(event);
      },
      onDelete: () => {
        try { this.live?.remove({ node: card.node.id }); } catch (error) { notify(errorMessage(error)); }
      },
      onBack: () => {
        this.selected = undefined;
        this.live?.clearSelection();
        this.render();
      },
    });
  }

  /**
   * Guarda un campo (P249): valida el nodo resultante, escribe solo ese cambio
   * (en el editor abierto o en el archivo) y repinta. Lanza el error para que
   * la fila lo enseñe en línea.
   */
  private async commit(
    path: string, draft: Draft, card: Card, raw: Record<string, unknown>,
    patch: Record<string, unknown>, notice?: string,
  ): Promise<void> {
    const problem = patchProblem({ ...raw, id: card.node.id }, patch);
    if (problem) throw new Error(problem);
    const renamed = typeof patch.id === "string" && patch.id !== card.node.id ? patch.id : undefined;
    if (renamed) {
      const taken = nodeIdProblem(draft.cards.keys(), card.node.id, renamed);
      if (taken) throw new Error(taken);
    }
    const ensureIdle = () => {
      if (this.plugin.workflows.isRunning(path)) throw new Error(t("wf.details.waitRun"));
    };
    ensureIdle();
    const opened = this.plugin.workflowEditor(path);
    const live = opened?.detailsSession();
    if (live) live.editNode(card.node.id, card.settings, patch);
    else {
      if (opened) throw new Error(t("wf.editor.loading"));
      await writeWorkflowNode(this.app, path, card.node.id, patch, { expected: card.settings, beforeWrite: ensureIdle });
    }
    if (renamed && this.path === path) {
      this.selected = renamed;
      this.plugin.selectWorkflowNode(path, renamed);
    }
    if (path === this.path && !this.syncLive(true)) await this.loadGraph(path);
    if (notice) new Notice(notice);
  }

  /** ¿Hay resultado o error que enseñar? (abre «Última ejecución»). */
  private hasRun(path: string, node?: string): boolean {
    const snapshot = this.plugin.workflows.snapshot(path);
    if (!snapshot || snapshot.status === "running") return false;
    if (!node) return true;
    const state = snapshot.nodes.get(node);
    return state?.status === "done" || state?.status === "error";
  }

  private renderRun(): void {
    const { runParts: parts, draft, path } = this;
    if (!parts || !draft || !path) return;
    const snapshot = this.plugin.workflows.snapshot(this.path);
    const running = snapshot?.status === "running";
    const label = !snapshot ? t("wf.details.noRuns")
      : running ? t("detail.running")
      : snapshot.status === "done" ? t("wf.details.lastDone")
      : t("wf.details.errorPrefix", { message: snapshot.message ?? "" });
    const locked = Boolean(this.live?.detailsState().busy || this.plugin.workflows.isRunning(path));
    parts.node?.setLocked(locked);
    const view = parts.workflow;
    if (view) {
      view.setLocked(locked);
      view.connections?.setRunning(locked);
      for (const [id, node] of draft.graph.nodes) {
        const row = view.rows.get(id);
        const state = snapshot?.nodes.get(id);
        row?.button.closest(".ve-details-prop")?.setAttr("data-state", state?.status ?? "idle");
        row?.status.setText(describeNodeState(node, state));
      }
      view.status.setText(label);
      const completed = snapshot && !running ? snapshot : undefined;
      if (completed !== parts.shown) {
        if (completed) paintResults(view.results, completed);
        else view.results.empty();
        parts.shown = completed;
      }
      const resultRow = view.results.closest<HTMLElement>(".ve-details-row") ?? view.results;
      resultRow.hidden = !completed || view.results.childElementCount === 0;
      return;
    }
    if (!this.selected || !parts.node) return;
    const run = parts.node.lastRun;
    run.empty();
    const state = snapshot?.nodes.get(this.selected);
    const current = draft.graph.nodes.get(this.selected);
    detailInfo(run, { key: "run.status", label: t("wf.details.runStatus"), text: state && current ? describeNodeState(current, state) : label });
    if (state?.status === "error") {
      const error = detailInfo(run, { key: "run.error", label: t("wf.details.runError"), text: state.message });
      error.root.classList.add("has-error");
    }
    // P268: la salida no encaja con el tipo del nodo; el valor se conserva.
    if (state?.status === "done" && state.warning) {
      detailInfo(run, { key: "run.warning", label: t("wf.details.runWarning"), text: state.warning })
        .root.classList.add("has-warning");
    }
    const trace = stateTrace(state);
    if (trace) traceRows(run, trace);
    else detailNote(run, t("wf.details.noTrace"));
  }
}
