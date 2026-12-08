import { getByPath, resolveCollection } from "../../blocks/helpers";
import { errorMessage } from "../../lib/errors";
import type { WorkflowGraph, WorkflowPort } from "../canvas/graph";
import type { PrintNode, ReturnNode, ToolNode } from "../nodes/types";
import { resolveInputs } from "./inputs";
import { bindings, matches, printData } from "./values";

type Value = { kind: "value"; data: unknown } | { kind: "items"; data: unknown[] };
type Outputs = Partial<Record<WorkflowPort, Value>>;
export type WorkflowResult = { node: ReturnNode; data: unknown };

export type WorkflowNodeState =
  | { status: "running" | "skipped" }
  | { status: "error"; message: string }
  | { status: "done"; count?: number; result?: { node: PrintNode; data: unknown } };

type WorkflowRuntime = {
  execute: (node: ToolNode, args: Record<string, unknown>) => Promise<unknown>;
  update: (id: string, state: WorkflowNodeState) => void;
  now?: () => number;
};

function value(data: unknown): Value {
  return { kind: "value", data };
}

function items(data: unknown[]): Value {
  if (data.length > 2000) throw new Error("Un nodo admite hasta 2.000 elementos por ejecución.");
  return { kind: "items", data };
}

export async function runWorkflow(
  graph: WorkflowGraph, startId: string, runtime: WorkflowRuntime,
  params?: Record<string, unknown>,
): Promise<Map<string, WorkflowResult>> {
  const start = graph.nodes.get(startId);
  if (start?.type !== "start") throw new Error(`No existe el nodo de inicio ${startId}.`);
  const inputs = resolveInputs(start, params);
  const ran = new Set<string>();
  const results = new Map<string, WorkflowResult>();
  const now = runtime.now?.() ?? Date.now();
  let requests = 0;

  async function call(node: ToolNode, args: Record<string, unknown>): Promise<unknown> {
    if (++requests > 50) throw new Error("La ejecución alcanzó el máximo de 50 consultas.");
    return runtime.execute(node, args);
  }

  async function toolValue(node: ToolNode, input: unknown): Promise<unknown> {
    const args = bindings(node.args, input, inputs) as Record<string, unknown>;
    if (!node.paginate) return call(node, args);
    const { path, pageSize, maxPages } = node.paginate;
    const combined: unknown[] = [];
    for (let page = 1; page <= maxPages; page++) {
      const result = await call(node, { ...args, page, per_page: pageSize });
      const rows = getByPath(result, path);
      if (!Array.isArray(rows)) throw new Error(`La respuesta de ${node.tool} no trae una lista en ${path}.`);
      combined.push(...rows as unknown[]);
      if (rows.length < pageSize) return combined;
    }
    throw new Error(`Se alcanzó el máximo de páginas en ${node.label ?? node.id}.`);
  }

  async function visit(id: string, input: Value): Promise<void> {
    const node = graph.nodes.get(id);
    if (!node) throw new Error(`No existe el nodo ${id}.`);
    ran.add(id);
    runtime.update(id, { status: "running" });
    const outputs: Outputs = {};
    let count: number | undefined;
    let result: { node: PrintNode; data: unknown } | undefined;
    try {
      switch (node.type) {
        case "start":
          outputs.next = value(node.value);
          break;
        case "tool": {
          if (input.kind === "items") {
            const batch: unknown[] = [];
            for (const entry of input.data) batch.push(await toolValue(node, entry));
            outputs.next = items(batch);
          } else {
            outputs.next = value(await toolValue(node, input.data));
          }
          if (Array.isArray(outputs.next.data)) count = outputs.next.data.length;
          break;
        }
        case "for": {
          const sources = input.kind === "items" ? input.data : [input.data];
          const batch: unknown[] = [];
          for (const source of sources) {
            const list = resolveCollection(source, node.path);
            if (!list) throw new Error(`Falta una lista para recorrer en ${node.label ?? id}.`);
            batch.push(...list.items);
          }
          outputs.next = items(batch);
          count = batch.length;
          break;
        }
        case "if": {
          if (input.kind === "items") {
            const yes: unknown[] = [];
            const no: unknown[] = [];
            for (const entry of input.data) (matches(node, entry, now, inputs) ? yes : no).push(entry);
            outputs.true = items(yes);
            outputs.false = items(no);
            count = yes.length;
          } else {
            const yes = matches(node, input.data, now, inputs);
            outputs[yes ? "true" : "false"] = input;
            count = yes ? 1 : 0;
          }
          break;
        }
        case "print":
          result = { node, data: printData(node, input.data) };
          if (Array.isArray(result.data)) count = result.data.length;
          break;
        case "return":
          results.set(node.name, { node, data: input.data });
          outputs.next = input;
          if (Array.isArray(input.data)) count = input.data.length;
          break;
      }
    } catch (error) {
      runtime.update(id, { status: "error", message: errorMessage(error) });
      throw error;
    }
    runtime.update(id, { status: "done", count, result });
    for (const edge of graph.outgoing.get(id) ?? []) {
      const output = outputs[edge.port];
      if (output) await visit(edge.to, output);
    }
  }

  await visit(startId, value(undefined));
  for (const id of graph.nodes.keys()) {
    if (!ran.has(id)) runtime.update(id, { status: "skipped" });
  }
  return results;
}
