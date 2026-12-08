import { parseYaml, type TextFileView } from "obsidian";
import type { ComposioTool } from "../../api/composio";
import { executionErrorMessage, isExecutionFailed } from "../../blocks/types";
import { errorMessage } from "../../lib/errors";
import type ComposioToolsPlugin from "../../main";
import { readWorkflowGraph } from "../canvas/graph";
import { locateWorkflow, type WorkflowTarget } from "../canvas/locator";
import { isWorkflowReadTool } from "../nodes/read-tools";
import { projectBaseRows } from "../storage/rows";
import { publishBaseRows } from "../storage/vault";
import { runKey, usesOnlyDefaults } from "./inputs";
import { runWorkflow, type WorkflowNodeState, type WorkflowResult } from "./run";

type RunOptions = {
  view?: TextFileView;
  params?: Record<string, unknown>;
  publish?: boolean;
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
    return locateWorkflow(this.plugin.app.vault, workflow, start);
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
    const tools = new Map<string, ComposioTool>();
    const assertScope = () => {
      if (snapshot.scope !== client.accountScope) throw new Error("Cambió la cuenta de Composio. Ejecuta el workflow de nuevo.");
    };
    try {
      const file = this.plugin.app.vault.getFileByPath(path);
      if (!file || file.extension !== "canvas") throw new Error("No se encontró el Canvas del workflow.");
      const view = options.view;
      const source = view?.file?.path === path ? view.getViewData() : await this.plugin.app.vault.read(file);
      const raw: unknown = JSON.parse(source);
      const graph = readWorkflowGraph(raw, (source) => parseYaml(source) as unknown);
      const start = graph.nodes.get(startId);
      if (start?.type !== "start") throw new Error(`No existe el nodo de inicio ${startId}.`);
      const results = await runWorkflow(graph, startId, {
        update: (id, state) => {
          snapshot.nodes.set(id, state);
          this.notify();
        },
        execute: async (node, args) => {
          assertScope();
          let tool = tools.get(node.tool);
          if (!tool) {
            tool = await client.getTool(node.tool);
            tools.set(node.tool, tool);
          }
          if (!isWorkflowReadTool(tool)) {
            throw new Error(`${node.tool} necesita una etiqueta explícita de lectura para ejecutar un workflow.`);
          }
          assertScope();
          const response = await client.execute(node.tool, args, node.account);
          assertScope();
          if (isExecutionFailed(response)) throw new Error(executionErrorMessage(response));
          return response.data ?? response;
        },
      }, options.params);
      assertScope();
      const bases = [...results.values()].filter((result) => result.node.base);
      if (bases.length > 1) throw new Error("Cada ejecución puede publicar una Base.");
      const publish = options.publish === true || usesOnlyDefaults(start, options.params);
      if (bases.length === 1 && publish) {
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

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}
