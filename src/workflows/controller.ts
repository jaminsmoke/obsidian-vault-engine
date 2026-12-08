import { parseYaml, type TextFileView } from "obsidian";
import type { ComposioTool } from "../api/composio";
import { executionErrorMessage, isExecutionFailed } from "../blocks/types";
import { errorMessage } from "../lib/errors";
import type ComposioToolsPlugin from "../main";
import { readWorkflowGraph } from "./graph";
import { runWorkflow, type WorkflowNodeState } from "./run";

type Snapshot = {
  scope: string;
  status: "running" | "done" | "error";
  nodes: Map<string, WorkflowNodeState>;
  message?: string;
};

function isExplicitRead(tool: ComposioTool): boolean {
  const tags = (tool.tags ?? []).map((tag) => tag.toLowerCase());
  return tags.some((tag) => tag === "readonlyhint" || tag === "readonly")
    && !tags.some((tag) => /(create|update|delete|destructive|write)/.test(tag));
}

export class WorkflowController {
  private readonly snapshots = new Map<string, Snapshot>();
  private readonly listeners = new Set<() => void>();

  constructor(private readonly plugin: ComposioToolsPlugin) {}

  snapshot(path: string | undefined): Snapshot | undefined {
    const snapshot = path ? this.snapshots.get(path) : undefined;
    return snapshot?.scope === this.plugin.client.accountScope ? snapshot : undefined;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  refreshContext(): void {
    for (const [path, snapshot] of this.snapshots) {
      if (snapshot.scope !== this.plugin.client.accountScope) this.snapshots.delete(path);
    }
    this.notify();
  }

  async run(path: string, startId: string, view?: TextFileView): Promise<void> {
    if (this.snapshot(path)?.status === "running") return;
    const client = this.plugin.client;
    const snapshot: Snapshot = { scope: client.accountScope, status: "running", nodes: new Map() };
    this.snapshots.set(path, snapshot);
    this.notify();
    const tools = new Map<string, ComposioTool>();
    const assertScope = () => {
      if (snapshot.scope !== client.accountScope) throw new Error("Cambió la cuenta de Composio. Ejecuta el workflow de nuevo.");
    };
    try {
      const file = this.plugin.app.vault.getFileByPath(path);
      if (!file || file.extension !== "canvas") throw new Error("No se encontró el Canvas del workflow.");
      const source = view?.file?.path === path ? view.getViewData() : await this.plugin.app.vault.read(file);
      const raw: unknown = JSON.parse(source);
      const graph = readWorkflowGraph(raw, (source) => parseYaml(source) as unknown);
      await runWorkflow(graph, startId, {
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
          if (!isExplicitRead(tool)) {
            throw new Error(`${node.tool} necesita una etiqueta explícita de lectura para ejecutar un workflow.`);
          }
          assertScope();
          const response = await client.execute(node.tool, args, node.account);
          assertScope();
          if (isExecutionFailed(response)) throw new Error(executionErrorMessage(response));
          return response.data ?? response;
        },
      });
      assertScope();
      snapshot.status = "done";
    } catch (error) {
      snapshot.status = "error";
      snapshot.message = errorMessage(error);
    } finally {
      this.notify();
    }
  }

  private notify(): void {
    for (const listener of this.listeners) listener();
  }
}
