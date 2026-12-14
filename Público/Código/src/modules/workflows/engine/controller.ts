import { Notice, type TFile, type TextFileView } from "obsidian";
import { t } from "../../../core/i18n";
import { errorMessage } from "../../../core/runtime/errors";
import type { WorkpageOpening } from "../../workpages/open-context";
import { canUseLogicalWorkflows } from "../../vault-system";
import type { WorkflowHost } from "../host";
import type { WorkflowGraph } from "../kismet/document/graph";
import type { CallContract } from "../kismet/nodes/families/call/contract";
import type { WorkflowInput } from "../kismet/nodes/types";
import { isAutomaticEventKind } from "../kismet/nodes/families/event/presentation";
import type { WorkflowTarget } from "../registry/entries";
import { createWorkflowRegistry } from "../registry/obsidian";
import { resolveCallContract } from "./run/contract";
import { runGraph, type Execution, type ExecutionHost } from "./run/execution";
import { publishRunBase } from "./run/publish";
import { readWorkflowFile } from "./run/read-graph";
import { requestLimit } from "./run/run";
import { runKey } from "./run/run-key";
import { graphNeedsWriteConfirm } from "./run/write-confirm";
import { SnapshotStore, type WorkflowSnapshot } from "./snapshots";
import { CommandTriggers } from "./triggers/commands";
import { TriggerDispatcher } from "./triggers/dispatcher";
import { PendingRuns } from "./triggers/pending";
import { allowsAutomaticTrigger, allowsPageOpen, type AutomaticTrigger } from "./triggers/trigger-policy";

type RunOptions = {
  view?: TextFileView;
  params?: Record<string, unknown>;
  publish?: boolean;
  /** Nota desde la que se lanza; Dataview la usa como `this` y para rutas relativas. */
  origin?: string;
  opening?: WorkpageOpening;
  /** Disparo automático: abrir o modificar nota (P155, P244), intervalo o programado (P244). */
  trigger?: AutomaticTrigger;
  /** El disparo viene de una suscripción del workflow (P266). */
  subscription?: boolean;
  /** Confirmación explícita de esta ejecución para tools de escritura (P118). */
  confirmWrite?: boolean;
};

/**
 * Orquestador de workflows: registro, ejecuciones compartidas (dedup),
 * snapshots para los paneles y disparos automáticos. La ejecución del grafo
 * vive en `run/`, los disparos en `triggers/` y el estado en `snapshots.ts`.
 */
export class WorkflowController {
  private readonly registry = createWorkflowRegistry(this.plugin);
  private readonly store = new SnapshotStore(() => this.plugin.client.accountScope);
  private readonly manualRuns = new PendingRuns<WorkflowSnapshot>();
  private readonly automaticRuns = new WeakMap<WorkpageOpening, PendingRuns<WorkflowSnapshot>>();
  private readonly triggerRuns = new PendingRuns<WorkflowSnapshot>();
  private readonly customEvents = new PendingRuns<WorkflowSnapshot>();
  private readonly triggers = new TriggerDispatcher({
    plugin: this.plugin,
    lookup: () => this.workflowLookup(),
    run: (path, event, options) => this.run(path, event, options),
    custom: (name, params) => this.triggerEvent(name, params),
  });
  /** Un comando de Obsidian por evento `command` (P267). */
  private readonly commands = new CommandTriggers({
    plugin: this.plugin,
    lookup: () => this.workflowLookup(),
    run: (path, event) => this.run(path, event),
  });
  private readonly host: ExecutionHost = {
    plugin: this.plugin,
    locate: (workflow) => this.locate(workflow),
    readGraph: (path) => this.readGraph(path),
  };

  /** Ejecuciones en curso por archivo, para detenerlas (P260). */
  private readonly running = new Map<string, Set<AbortController>>();

  constructor(private readonly plugin: WorkflowHost) {}

  /** Detiene las ejecuciones en curso de un workflow (o todas): corta `Delay` y los pasos siguientes. */
  stop(path?: string): void {
    for (const [key, controllers] of this.running) {
      if (path !== undefined && key !== path) continue;
      for (const controller of controllers) controller.abort();
    }
  }

  snapshot(
    path: string | undefined,
    event?: string,
    params?: Record<string, unknown>,
    origin?: string,
  ): WorkflowSnapshot | undefined {
    return this.store.get(path, event, params, origin);
  }

  latestEventSnapshot(path: string | undefined, event: string): WorkflowSnapshot | undefined {
    return this.store.latestEvent(path, event);
  }

  isRunning(path: string): boolean {
    return this.store.isRunning(path);
  }

  subscribe(listener: (path?: string) => void): () => void {
    return this.store.subscribe(listener);
  }

  /** Reclama una ejecución page-open; false si ya se lanzó en esta vista. */
  claimPageOpen(opening: WorkpageOpening, path: string, event: string, params?: Record<string, unknown>): boolean {
    return this.triggers.claimPageOpen(opening, path, event, params);
  }

  onFileOpen(file: TFile): Promise<void> {
    return this.triggers.onFileOpen(file);
  }

  onFileModify(file: TFile): Promise<void> {
    return this.triggers.onFileModify(file);
  }

  /** Suscripciones `file-create` (P266). */
  onFileCreate(file: TFile): Promise<void> {
    return this.triggers.onFileCreate(file);
  }

  /** Suscripciones `file-delete` (P266). */
  onFileDelete(path: string): Promise<void> {
    return this.triggers.onFileDelete(path);
  }

  /** Suscripciones `file-rename` (P266). */
  onFileRename(file: TFile, previousPath: string): Promise<void> {
    return this.triggers.onFileRename(file, previousPath);
  }

  tick(now = new Date()): Promise<void> {
    return this.triggers.tick(now);
  }

  /** Registra o retira los comandos de los eventos `command` (P267). */
  syncCommands(): Promise<void> {
    return this.commands.sync();
  }

  /** Reindexa comandos tras un cambio de la bóveda, agrupando ráfagas (P267). */
  scheduleCommands(): void {
    this.commands.schedule();
  }

  /** Cancela disparos pendientes (`file-modify`) al descargar el plugin. */
  disposeTriggers(): void {
    this.triggers.dispose();
    this.commands.dispose();
    // Al cerrar, nada sigue esperando en un `Delay`.
    this.stop();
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
  resolveCallContract(workflow: string): Promise<CallContract> {
    return resolveCallContract(this.host, workflow);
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
    this.store.refreshScope();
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
    const finish = this.store.begin(path, eventId, key, snapshot);
    const abort = new AbortController();
    const active = this.running.get(path) ?? new Set<AbortController>();
    active.add(abort);
    this.running.set(path, active);
    const assertScope = () => {
      if (snapshot.scope !== client.accountScope) throw new Error(t("wfe.accountChanged"));
    };
    // `Notice` (P267) solo avisa en ejecuciones que lanza el usuario.
    let suppressNotice = options.trigger !== undefined;
    const execution: Execution = {
      path,
      origin: options.opening?.path ?? options.origin ?? path,
      opening: options.opening,
      startKind: "manual",
      notice: (text) => {
        if (!suppressNotice) new Notice(text);
      },
      confirmWrite: options.confirmWrite === true,
      assertScope,
      signal: abort.signal,
      budget: { used: 0, max: requestLimit },
      stack: [],
      tools: new Map(),
      graphs: new Map(),
      transition: (edge) => { snapshot.timeline.push({ edge }); },
      update: (id, state) => {
        snapshot.timeline.push({ node: id, state: state.status });
        snapshot.nodes.set(id, state);
        this.store.notify(path);
      },
    };
    try {
      this.store.notify(path);
      const graph = await this.readGraph(path, options.view);
      execution.graphs.set(path, graph);
      const event = graph.nodes.get(eventId);
      if (event?.type !== "event") throw new Error(t("wfe.noEventNode", { id: eventId }));
      execution.startKind = event.event;
      if (isAutomaticEventKind(event.event)) suppressNotice = true;
      if (options.opening && (event.event !== "page-open"
        || !allowsPageOpen(options.opening, path, this.plugin.settings))) {
        throw new Error(t("wfe.pageOpenDenied"));
      }
      if (options.trigger && !allowsAutomaticTrigger(
        options.trigger, event.event, options.origin, path, this.plugin.settings, { subscription: options.subscription },
      )) {
        throw new Error(t(options.trigger === "file-open" ? "wfe.fileOpenDenied" : "wfe.triggerDenied"));
      }
      execution.stack = [{ key: `${path}#${eventId}`, name: event.workflow ?? path }];
      const results = await runGraph(this.host, graph, eventId, options.params, execution);
      assertScope();
      const publishedAt = await publishRunBase(this.plugin, {
        path, event, results, params: options.params, force: options.publish === true, assertScope,
      });
      if (publishedAt) snapshot.publishedAt = publishedAt;
      snapshot.outputs = results;
      snapshot.status = "done";
    } catch (error) {
      snapshot.status = "error";
      snapshot.message = errorMessage(error);
    } finally {
      active.delete(abort);
      if (!active.size) this.running.delete(path);
      finish();
      this.store.notify(path);
    }
    return snapshot;
  }

  private readGraph(path: string, view?: TextFileView): Promise<WorkflowGraph> {
    return readWorkflowFile(this.plugin.app, path, view);
  }
}
