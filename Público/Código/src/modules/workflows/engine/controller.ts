import { getAllTags, parseYaml, type TFile, type TextFileView } from "obsidian";
import type { ComposioTool } from "../../../integrations/others/composio/client";
import { executionErrorMessage, isExecutionFailed } from "../../../integrations/others/composio/execution/execution";
import { t } from "../../../core/i18n";
import { errorMessage } from "../../../core/runtime/errors";
import type { WorkflowHost } from "../host";
import {
  isWorkflowSourceExtension,
  parseWorkflowDocument,
} from "../kismet/document/format";
import { readWorkflowGraph, type WorkflowEdge, type WorkflowGraph } from "../kismet/document/graph";
import { createWorkflowRegistry } from "../registry/obsidian";
import type { WorkflowTarget } from "../registry/entries";
import { isWorkflowReadTool, isWorkflowWriteTool } from "../kismet/nodes/read-tools";
import type { EventKind } from "../kismet/nodes/types";
import { graphNeedsWriteConfirm } from "./write-confirm";
import { projectBaseRows } from "../storage/rows";
import { publishBaseRows } from "../storage/vault";
import { canUseLogicalWorkflows } from "../../vault-system";
import { runDataviewQuery } from "../../../integrations/obsidian/dataview";
import { createNoteFromTemplate } from "../../../integrations/obsidian/templater";
import { enterCall, type CallFrame } from "./calls";
import {
  returnOutputsFromNodes,
  type CallContract,
} from "../kismet/nodes/call-contract";
import type { WorkflowInput } from "../kismet/nodes/types";
import { FileOpenGuard } from "./file-open";
import { noteMatchesFileOpen } from "./file-open-match";
import { PageOpenGuard } from "./page-open";
import { PendingRuns } from "./pending";
import {
  allowsAutomaticTrigger, allowsFileOpen, allowsPageOpen, assertExplicitTemplateRun, type AutomaticTrigger,
} from "./trigger-policy";
import { Debouncer, TimedTriggers } from "./triggers";
import { isTrustedNotePath } from "../../../core/security/policy/safe-mode";
import { isAutomaticEventKind } from "../kismet/nodes/event-presentation";
import { DEBOUNCE_DEFAULT_MS } from "../kismet/nodes/schedule";
import type { WorkpageOpening } from "../../workpages/open-context";
import { runKey, usesOnlyDefaults } from "./inputs";
import { assertLogicalCallAllowed } from "./logical-access";
import {
  requestLimit, runWorkflow, type CallOutcome, type RequestBudget, type WorkflowNodeState, type WorkflowResult,
} from "./run";
import { NestedCallError, preview, trimNestedNodes, type NestedTrace } from "./trace";

type RunOptions = {
  view?: TextFileView;
  params?: Record<string, unknown>;
  publish?: boolean;
  /** Nota desde la que se lanza; Dataview la usa como `this` y para rutas relativas. */
  origin?: string;
  opening?: WorkpageOpening;
  /** Disparo automático: abrir o modificar nota (P155, P244), intervalo o programado (P244). */
  trigger?: AutomaticTrigger;
  /** Confirmación explícita de esta ejecución para tools de escritura (P118). */
  confirmWrite?: boolean;
};

type Execution = {
  path: string;
  origin: string;
  opening?: WorkpageOpening;
  startKind: EventKind;
  confirmWrite: boolean;
  assertScope: () => void;
  budget: RequestBudget;
  stack: CallFrame[];
  tools: Map<string, ComposioTool>;
  graphs: Map<string, WorkflowGraph>;
  update: (id: string, state: WorkflowNodeState) => void;
  transition?: (edge: WorkflowEdge) => void;
};

export type WorkflowRunStep = { node: string; state: WorkflowNodeState["status"] } | { edge: WorkflowEdge };

export type WorkflowSnapshot = {
  scope: string;
  status: "running" | "done" | "error";
  nodes: Map<string, WorkflowNodeState>;
  timeline: WorkflowRunStep[];
  outputs: Map<string, WorkflowResult>;
  publishedAt?: string;
  message?: string;
};

export class WorkflowController {
  private readonly registry = createWorkflowRegistry(this.plugin);
  private readonly snapshots = new Map<string, WorkflowSnapshot>();
  private readonly latest = new Map<string, WorkflowSnapshot>();
  private readonly latestByEvent = new Map<string, WorkflowSnapshot>();
  private readonly active = new Map<string, Set<WorkflowSnapshot>>();
  private readonly listeners = new Set<(path?: string) => void>();
  private readonly manualRuns = new PendingRuns<WorkflowSnapshot>();
  private readonly automaticRuns = new WeakMap<WorkpageOpening, PendingRuns<WorkflowSnapshot>>();
  private readonly triggerRuns = new PendingRuns<WorkflowSnapshot>();
  private readonly customEvents = new PendingRuns<WorkflowSnapshot>();
  private readonly pageOpen = new PageOpenGuard();
  private readonly fileOpen = new FileOpenGuard();
  private readonly fileModify = new Debouncer({
    set: (callback, ms) => window.setTimeout(callback, ms),
    clear: (handle) => window.clearTimeout(handle),
  });
  private readonly timed = new TimedTriggers();

  constructor(private readonly plugin: WorkflowHost) {}

  snapshot(
    path: string | undefined,
    event?: string,
    params?: Record<string, unknown>,
    origin?: string,
  ): WorkflowSnapshot | undefined {
    const snapshot = path
      ? event
        ? this.snapshots.get(runKey(path, event, params, origin))
        : this.latest.get(path)
      : undefined;
    return snapshot?.scope === this.plugin.client.accountScope ? snapshot : undefined;
  }

  latestEventSnapshot(path: string | undefined, event: string): WorkflowSnapshot | undefined {
    const snapshot = path ? this.latestByEvent.get(runKey(path, event)) : undefined;
    return snapshot?.scope === this.plugin.client.accountScope ? snapshot : undefined;
  }

  isRunning(path: string): boolean {
    const running = this.active.get(path);
    if (!running) return false;
    for (const snapshot of running) {
      if (snapshot.scope === this.plugin.client.accountScope) return true;
    }
    return false;
  }

  subscribe(listener: (path?: string) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Reclama una ejecución page-open; false si ya se lanzó en esta vista. */
  claimPageOpen(opening: WorkpageOpening, path: string, event: string, params?: Record<string, unknown>): boolean {
    return this.pageOpen.claim(opening, runKey(path, event, params, opening.path));
  }

  /**
   * Dispara eventos `file-open` cuyo `match` encaja con la nota abierta.
   * Dedup por leaf + workflow/evento/nota; sin escritura automática.
   */
  async onFileOpen(file: TFile): Promise<void> {
    if (!canUseLogicalWorkflows(this.plugin.settings)) return;
    const settings = this.plugin.settings;
    if (!allowsFileOpen(file.path, file.path, settings)) return;
    const leaf = this.plugin.app.workspace.getMostRecentLeaf();
    if (!leaf) return;
    const cache = this.plugin.app.metadataCache.getFileCache(file);
    const tags = (cache ? getAllTags(cache) : null) ?? [];
    const events = (await this.workflowLookup()).listTriggerEvents("file-open");
    for (const entry of events) {
      if (!entry.match || !noteMatchesFileOpen(file.path, entry.match, tags)) continue;
      if (!allowsFileOpen(file.path, entry.path, settings)) continue;
      const key = runKey(entry.path, entry.event, undefined, file.path);
      if (!this.fileOpen.claim(leaf, key)) continue;
      void this.run(entry.path, entry.event, { origin: file.path, trigger: "file-open" });
    }
  }

  /**
   * Dispara eventos `file-modify` (P244) cuando una nota Markdown que encaja
   * con `match` deja de editarse durante `debounce`. Sin escritura automática.
   */
  async onFileModify(file: TFile): Promise<void> {
    if (file.extension !== "md" || !canUseLogicalWorkflows(this.plugin.settings)) return;
    const settings = this.plugin.settings;
    if (!allowsFileOpen(file.path, file.path, settings)) return;
    const cache = this.plugin.app.metadataCache.getFileCache(file);
    const tags = (cache ? getAllTags(cache) : null) ?? [];
    const events = (await this.workflowLookup()).listTriggerEvents("file-modify");
    for (const entry of events) {
      if (!entry.match || !noteMatchesFileOpen(file.path, entry.match, tags)) continue;
      if (!allowsFileOpen(file.path, entry.path, settings)) continue;
      const key = runKey(entry.path, entry.event, undefined, file.path);
      this.fileModify.touch(key, entry.debounce ?? DEBOUNCE_DEFAULT_MS, () => {
        void this.run(entry.path, entry.event, { origin: file.path, trigger: "file-modify" });
      });
    }
  }

  /** Revisa los eventos `interval` y `schedule` (P244); lo llama un intervalo del plugin. */
  async tick(now = new Date()): Promise<void> {
    if (!canUseLogicalWorkflows(this.plugin.settings)) return;
    const lookup = await this.workflowLookup();
    const due = this.timed.due(lookup.listTriggerEvents("interval"), lookup.listTriggerEvents("schedule"), now);
    for (const entry of due) {
      if (!isTrustedNotePath(entry.path, this.plugin.settings)) continue;
      if (entry.kind !== "interval" && entry.kind !== "schedule") continue;
      void this.run(entry.path, entry.event, { trigger: entry.kind });
    }
  }

  /** Cancela disparos pendientes (`file-modify`) al descargar el plugin. */
  disposeTriggers(): void {
    this.fileModify.clear();
  }

  async locate(workflow: string, event?: string): Promise<WorkflowTarget> {
    return (await this.workflowLookup()).locateWorkflow(workflow, event);
  }

  async listWorkflows() {
    return (await this.workflowLookup()).listWorkflows();
  }

  async listCustomEvents() {
    return (await this.workflowLookup()).listCustomEvents();
  }

  private workflowLookup() {
    return this.registry.lookup(canUseLogicalWorkflows(this.plugin.settings));
  }

  async eventInputs(
    path: string, eventId: string,
  ): Promise<Record<string, WorkflowInput> | undefined> {
    const graph = await this.readGraph(path);
    const node = graph.nodes.get(eventId);
    return node?.type === "event" ? node.inputs : undefined;
  }

  /** Contrato del destino de un `call`: inputs del evento y nombres de `return`. */
  async resolveCallContract(workflow: string): Promise<CallContract> {
    const id = workflow.trim();
    if (!id) {
      return {
        status: "missing",
        workflow: id,
        inputs: {},
        outputs: [],
        unnamedReturns: 0,
        message: t("wf.details.contractMissing"),
      };
    }
    try {
      const target = await this.locate(id);
      const graph = await this.readGraph(target.path);
      const eventNode = graph.nodes.get(target.event);
      const inputs =
        eventNode?.type === "event" ? (eventNode.inputs ?? {}) : {};
      const { outputs, unnamedReturns } = returnOutputsFromNodes(graph.nodes.values());
      return {
        status: "ok",
        workflow: id,
        path: target.path,
        event: target.event,
        inputs,
        outputs,
        unnamedReturns,
      };
    } catch (error) {
      const message = errorMessage(error);
      const status =
        /elige evento|choose an event|chooseEvent/i.test(message) ||
        /varios|many files|manyFiles/i.test(message)
          ? "ambiguous"
          : /no encontrado|not found|workflowNotFound/i.test(message)
            ? "missing"
            : "unreadable";
      return {
        status,
        workflow: id,
        inputs: {},
        outputs: [],
        unnamedReturns: 0,
        message,
      };
    }
  }

  /** Lanza un evento custom por nombre y deja el resultado en el snapshot. */
  triggerEvent(
    name: string, params: Record<string, unknown> = {},
  ): Promise<WorkflowSnapshot> {
    const scope = this.plugin.client.accountScope;
    return this.customEvents.share(runKey(name, scope, params), async () => {
      const target = (await this.workflowLookup()).locateCustomEvent(name);
      if (scope !== this.plugin.client.accountScope) throw new Error(t("wfe.accountChanged"));
      const snapshot = await this.run(target.path, target.event, { params });
      this.plugin.app.workspace.trigger("composio:event", { name, params, snapshot });
      return snapshot;
    });
  }

  refreshContext(): void {
    for (const [path, snapshot] of this.snapshots) {
      if (snapshot.scope !== this.plugin.client.accountScope) this.snapshots.delete(path);
    }
    for (const [path, snapshot] of this.latest) {
      if (snapshot.scope !== this.plugin.client.accountScope) this.latest.delete(path);
    }
    for (const [key, snapshot] of this.latestByEvent) {
      if (snapshot.scope !== this.plugin.client.accountScope) this.latestByEvent.delete(key);
    }
    this.notify();
  }

  /** True si el grafo incluye tools de escritura y el ajuste lo permite. */
  async needsWriteConfirm(path: string): Promise<boolean> {
    if (!this.plugin.settings.allowWriteActions) return false;
    try {
      const graph = await this.readGraph(path);
      return graphNeedsWriteConfirm(graph, this.plugin.tools);
    } catch {
      return false;
    }
  }

  run(path: string, eventId: string, options: RunOptions = {}): Promise<WorkflowSnapshot> {
    const key = runKey(path, eventId, options.params, options.opening?.path ?? options.origin);
    const scope = this.plugin.client.accountScope;
    let pending = this.manualRuns;
    if (options.trigger) {
      pending = this.triggerRuns;
    } else if (options.opening) {
      pending = this.automaticRuns.get(options.opening) ?? new PendingRuns<WorkflowSnapshot>();
      this.automaticRuns.set(options.opening, pending);
    }
    return pending.share(JSON.stringify([scope, key, options.publish === true]),
      () => this.execute(path, eventId, options, key, scope));
  }

  private async execute(
    path: string, eventId: string, options: RunOptions, key: string, scope: string,
  ): Promise<WorkflowSnapshot> {
    const client = this.plugin.client;
    const snapshot: WorkflowSnapshot = {
      scope, status: "running", nodes: new Map(), outputs: new Map(), timeline: [],
    };
    if (scope !== client.accountScope) {
      snapshot.status = "error";
      snapshot.message = t("wfe.accountChanged");
      return snapshot;
    }
    this.snapshots.set(key, snapshot);
    this.latest.set(path, snapshot);
    this.latestByEvent.set(runKey(path, eventId), snapshot);
    const active = this.active.get(path) ?? new Set<WorkflowSnapshot>();
    active.add(snapshot);
    this.active.set(path, active);
    const assertScope = () => {
      if (snapshot.scope !== client.accountScope) throw new Error(t("wfe.accountChanged"));
    };
    const execution: Execution = {
      path,
      origin: options.opening?.path ?? options.origin ?? path,
      opening: options.opening,
      startKind: "manual",
      confirmWrite: options.confirmWrite === true,
      assertScope,
      budget: { used: 0, max: requestLimit },
      stack: [],
      tools: new Map(),
      graphs: new Map(),
      transition: (edge) => { snapshot.timeline.push({ edge }); },
      update: (id, state) => {
        snapshot.timeline.push({ node: id, state: state.status });
        snapshot.nodes.set(id, state);
        this.notify(path);
      },
    };
    try {
      this.notify(path);
      const graph = await this.readGraph(path, options.view);
      execution.graphs.set(path, graph);
      const event = graph.nodes.get(eventId);
      if (event?.type !== "event") throw new Error(t("wfe.noEventNode", { id: eventId }));
      execution.startKind = event.event;
      if (options.opening && (event.event !== "page-open"
        || !allowsPageOpen(options.opening, path, this.plugin.settings))) {
        throw new Error(t("wfe.pageOpenDenied"));
      }
      if (options.trigger
        && !allowsAutomaticTrigger(options.trigger, event.event, options.origin, path, this.plugin.settings)) {
        throw new Error(t(options.trigger === "file-open" ? "wfe.fileOpenDenied" : "wfe.triggerDenied"));
      }
      execution.stack = [{ key: `${path}#${eventId}`, name: event.workflow ?? path }];
      const results = await this.runGraph(graph, eventId, options.params, execution);
      assertScope();
      const bases = [...results.values()].filter((result) => result.node.base);
      if (bases.length > 1) throw new Error(t("wfe.oneBase"));
      const publish = options.publish === true || usesOnlyDefaults(event, options.params);
      if (bases.length === 1 && publish) {
        if (!canUseLogicalWorkflows(this.plugin.settings)) {
          throw new Error(t("wfe.logicalOff"));
        }
        const file = this.plugin.app.vault.getFileByPath(path);
        if (!file) throw new Error(t("wfe.workflowFileNotFound"));
        if (!event.workflow) throw new Error(t("wfe.needWorkflowId"));
        const publishedAt = new Date().toISOString();
        await publishBaseRows(this.plugin.app, file, projectBaseRows(event.workflow, bases[0], publishedAt), assertScope);
        snapshot.publishedAt = publishedAt;
      }
      snapshot.outputs = results;
      snapshot.status = "done";
    } catch (error) {
      snapshot.status = "error";
      snapshot.message = errorMessage(error);
    } finally {
      active.delete(snapshot);
      if (!active.size) this.active.delete(path);
      this.notify(path);
    }
    return snapshot;
  }

  private async readGraph(path: string, view?: TextFileView): Promise<WorkflowGraph> {
    const file = this.plugin.app.vault.getFileByPath(path);
    if (!file || !isWorkflowSourceExtension(file.extension)) {
      throw new Error(t("wf.details.notFound"));
    }
    const source = view?.file?.path === path ? view.getViewData() : await this.plugin.app.vault.read(file);
    return readWorkflowGraph(
      parseWorkflowDocument(source),
      (text) => parseYaml(text) as unknown,
    );
  }

  private runGraph(
    graph: WorkflowGraph, startId: string, params: Record<string, unknown> | undefined, execution: Execution,
  ): Promise<Map<string, WorkflowResult>> {
    const client = this.plugin.client;
    return runWorkflow(graph, startId, {
      update: execution.update,
      transition: execution.transition,
      budget: execution.budget,
      execute: async (node, args) => {
        execution.assertScope();
        let tool = execution.tools.get(node.tool);
        if (!tool) {
          tool = await client.getTool(node.tool);
          execution.tools.set(node.tool, tool);
        }
        if (isWorkflowReadTool(tool)) {
          /* lectura: siempre permitida en workflows */
        } else if (isWorkflowWriteTool(tool)) {
          if (!this.plugin.settings.allowWriteActions) {
            throw new Error(t("wfe.writeDisabled", { tool: node.tool }));
          }
          if (execution.opening || isAutomaticEventKind(execution.startKind)) {
            throw new Error(t("wfe.writeNoPageOpen", { tool: node.tool }));
          }
          if (execution.startKind !== "manual") {
            throw new Error(t("wfe.writeManualOnly", { tool: node.tool }));
          }
          if (!execution.confirmWrite) {
            throw new Error(t("wfe.writeNeedsConfirm", { tool: node.tool }));
          }
        } else {
          throw new Error(t("wfe.needReadLabel", { tool: node.tool }));
        }
        execution.assertScope();
        const response = await client.execute(node.tool, args, node.account, {
          origin: "workflow",
          notePath: execution.path,
        });
        execution.assertScope();
        if (isExecutionFailed(response)) throw new Error(executionErrorMessage(response));
        return response.data ?? response;
      },
      call: (workflow, inputs) => this.callWorkflow(workflow, inputs, execution),
      dataview: async (query, limit, origin) => {
        execution.assertScope();
        try {
          const rows = await runDataviewQuery(this.plugin.app, this.plugin.settings, query, {
            limit,
            origin: origin ?? execution.origin,
          });
          this.recordLocal("dataview", "ok", execution.path);
          return rows;
        } catch (error) {
          this.recordLocal("dataview", "error", execution.path);
          throw error;
        }
      },
      templater: async (node, item, inputs) => {
        execution.assertScope();
        assertExplicitTemplateRun(execution.opening, execution.startKind);
        try {
          const path = await createNoteFromTemplate(this.plugin.app, this.plugin.settings, {
            template: node.template,
            folder: node.folder,
            name: node.name,
            open: node.open,
            item,
            vars: inputs,
          });
          this.recordLocal("templater", "ok", execution.path, node.label);
          return path;
        } catch (error) {
          this.recordLocal("templater", "error", execution.path, node.label);
          throw error;
        }
      },
    }, params);
  }

  /** Registra un nodo local (Dataview/Templater); sin consultas ni rutas en el texto copiado. */
  private recordLocal(
    kind: "dataview" | "templater",
    status: "ok" | "error",
    notePath: string,
    label?: string,
  ): void {
    this.plugin.executionLog.record({
      tool: label?.trim() || kind,
      kind,
      status,
      origin: "workflow",
      notePath,
    });
  }

  private async callWorkflow(
    workflow: string, params: Record<string, unknown>, execution: Execution,
  ): Promise<CallOutcome> {
    execution.assertScope();
    const target = await this.locate(workflow);
    assertLogicalCallAllowed(execution.path, target.path, this.plugin.projectVault);
    if (execution.opening && !allowsPageOpen(execution.opening, target.path, this.plugin.settings)) {
      throw new Error(t("wfe.pageOpenDenied"));
    }
    const stack = enterCall(execution.stack, { key: `${target.path}#${target.event}`, name: workflow });
    let graph = execution.graphs.get(target.path);
    if (!graph) {
      graph = await this.readGraph(target.path);
      execution.graphs.set(target.path, graph);
    }
    execution.assertScope();
    // Un flujo llamado no publica Base; su traza sí se guarda para el panel Details.
    const states = new Map<string, WorkflowNodeState>();
    const describe = (error?: string): NestedTrace => {
      const nodes = [...states].flatMap(([id, state]) => {
        const node = graph.nodes.get(id);
        if (!node) return [];
        return [{
          id, label: node.label, type: node.type,
          error: state.status === "error" ? state.message : undefined,
          trace: state.status === "done" || state.status === "error" ? state.trace : undefined,
        }];
      });
      const visible = trimNestedNodes(nodes);
      return {
        workflow,
        params: preview(params).value,
        error,
        nodes: visible.nodes,
        totalNodes: visible.totalNodes,
      };
    };
    try {
      const results = await this.runGraph(graph, target.event, params, {
        ...execution, stack, transition: undefined, update: (id, state) => { states.set(id, state); },
      });
      return { results, trace: describe() };
    } catch (error) {
      throw new NestedCallError(errorMessage(error), describe(errorMessage(error)));
    }
  }

  private notify(path?: string): void {
    for (const listener of this.listeners) listener(path);
  }
}
