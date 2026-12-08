import { parseYaml, type TextFileView } from "obsidian";
import type { ComposioTool } from "../../api/composio";
import { executionErrorMessage, isExecutionFailed } from "../../blocks/types";
import { errorMessage } from "../../lib/errors";
import type ComposioToolsPlugin from "../../main";
import {
  isWorkflowSourceExtension,
  parseWorkflowDocument,
} from "../canvas/format";
import { readWorkflowGraph, type WorkflowGraph } from "../canvas/graph";
import { locateWorkflow, type WorkflowTarget } from "../canvas/locator";
import { isWorkflowReadTool } from "../nodes/read-tools";
import { projectBaseRows } from "../storage/rows";
import { publishBaseRows } from "../storage/vault";
import { canUseWorkspaces } from "../workspace/create";
import { enterCall, type CallFrame } from "./calls";
import { runKey, usesOnlyDefaults } from "./inputs";
import {
  requestLimit, runWorkflow, type CallOutcome, type RequestBudget, type WorkflowNodeState, type WorkflowResult,
} from "./run";
import { NestedCallError, preview, type NestedTrace } from "./trace";

type RunOptions = {
  view?: TextFileView;
  params?: Record<string, unknown>;
  publish?: boolean;
};

type Execution = {
  assertScope: () => void;
  budget: RequestBudget;
  stack: CallFrame[];
  tools: Map<string, ComposioTool>;
  update: (id: string, state: WorkflowNodeState) => void;
};

type Snapshot = {
  scope: string;
  status: "running" | "done" | "error";
  nodes: Map<string, WorkflowNodeState>;
  outputs: Map<string, WorkflowResult>;
  publishedAt?: string;
  message?: string;
};

export class WorkflowController {
  private readonly snapshots = new Map<string, Snapshot>();
  private readonly listeners = new Set<() => void>();
  private readonly activePaths = new Set<string>();

  constructor(private readonly plugin: ComposioToolsPlugin) {}

  snapshot(path: string | undefined, params?: Record<string, unknown>): Snapshot | undefined {
    const snapshot = path ? this.snapshots.get(runKey(path, params)) : undefined;
    return snapshot?.scope === this.plugin.client.accountScope ? snapshot : undefined;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  locate(workflow: string, start?: string): Promise<WorkflowTarget> {
    return locateWorkflow(
      this.plugin.app.vault, workflow, start, canUseWorkspaces(this.plugin.settings),
    );
  }

  refreshContext(): void {
    for (const [path, snapshot] of this.snapshots) {
      if (snapshot.scope !== this.plugin.client.accountScope) this.snapshots.delete(path);
    }
    this.notify();
  }

  async run(path: string, startId: string, options: RunOptions = {}): Promise<void> {
    const key = runKey(path, options.params);
    if (this.activePaths.has(key)) return;
    this.activePaths.add(key);
    const client = this.plugin.client;
    const snapshot: Snapshot = {
      scope: client.accountScope, status: "running", nodes: new Map(), outputs: new Map(),
    };
    this.snapshots.set(key, snapshot);
    this.notify();
    const assertScope = () => {
      if (snapshot.scope !== client.accountScope) throw new Error("Cambió la cuenta de Composio. Ejecuta el workflow de nuevo.");
    };
    const execution: Execution = {
      assertScope,
      budget: { used: 0, max: requestLimit },
      stack: [],
      tools: new Map(),
      update: (id, state) => {
        snapshot.nodes.set(id, state);
        this.notify();
      },
    };
    try {
      const graph = await this.readGraph(path, options.view);
      const start = graph.nodes.get(startId);
      if (start?.type !== "start") throw new Error(`No existe el nodo de inicio ${startId}.`);
      execution.stack = [{ key: `${path}#${startId}`, name: start.workflow ?? path }];
      const results = await this.runGraph(graph, startId, options.params, execution);
      assertScope();
      const bases = [...results.values()].filter((result) => result.node.base);
      if (bases.length > 1) throw new Error("Cada ejecución puede publicar una Base.");
      const publish = options.publish === true || usesOnlyDefaults(start, options.params);
      if (bases.length === 1 && publish) {
        if (!canUseWorkspaces(this.plugin.settings)) {
          throw new Error("Workspaces está desactivado en Ajustes; no se puede publicar la Base.");
        }
        const file = this.plugin.app.vault.getFileByPath(path);
        if (!file) throw new Error("No se encontró el Canvas del workflow.");
        if (!start.workflow) throw new Error("Asigna un identificador de workflow al inicio antes de publicar la Base.");
        const publishedAt = new Date().toISOString();
        await publishBaseRows(this.plugin.app, file, projectBaseRows(start.workflow, bases[0], publishedAt), assertScope);
        snapshot.publishedAt = publishedAt;
      }
      snapshot.outputs = results;
      snapshot.status = "done";
    } catch (error) {
      snapshot.status = "error";
      snapshot.message = errorMessage(error);
    } finally {
      this.activePaths.delete(key);
      this.notify();
    }
  }

  private async readGraph(path: string, view?: TextFileView): Promise<WorkflowGraph> {
    const file = this.plugin.app.vault.getFileByPath(path);
    if (!file || !isWorkflowSourceExtension(file.extension)) {
      throw new Error("No se encontró el archivo del workflow.");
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
      budget: execution.budget,
      execute: async (node, args) => {
        execution.assertScope();
        let tool = execution.tools.get(node.tool);
        if (!tool) {
          tool = await client.getTool(node.tool);
          execution.tools.set(node.tool, tool);
        }
        if (!isWorkflowReadTool(tool)) {
          throw new Error(`${node.tool} necesita una etiqueta explícita de lectura para ejecutar un workflow.`);
        }
        execution.assertScope();
        const response = await client.execute(node.tool, args, node.account);
        execution.assertScope();
        if (isExecutionFailed(response)) throw new Error(executionErrorMessage(response));
        return response.data ?? response;
      },
      call: (workflow, inputs) => this.callWorkflow(workflow, inputs, execution),
    }, params);
  }

  private async callWorkflow(
    workflow: string, params: Record<string, unknown>, execution: Execution,
  ): Promise<CallOutcome> {
    execution.assertScope();
    const target = await locateWorkflow(
      this.plugin.app.vault, workflow, undefined, canUseWorkspaces(this.plugin.settings),
    );
    const stack = enterCall(execution.stack, { key: `${target.path}#${target.start}`, name: workflow });
    const graph = await this.readGraph(target.path);
    execution.assertScope();
    // Un flujo llamado no publica Base; su traza sí se guarda para el inspector.
    const states = new Map<string, WorkflowNodeState>();
    const describe = (error?: string): NestedTrace => ({
      workflow,
      params: preview(params).value,
      error,
      nodes: [...states].flatMap(([id, state]) => {
        const node = graph.nodes.get(id);
        if (!node) return [];
        return [{
          id, label: node.label, type: node.type,
          error: state.status === "error" ? state.message : undefined,
          trace: state.status === "done" || state.status === "error" ? state.trace : undefined,
        }];
      }),
    });
    try {
      const results = await this.runGraph(graph, target.start, params, {
        ...execution, stack, update: (id, state) => { states.set(id, state); },
      });
      return { results, trace: describe() };
    } catch (error) {
      throw new NestedCallError(errorMessage(error), describe(errorMessage(error)));
    }
  }

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}
