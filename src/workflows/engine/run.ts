import { getByPath, resolveCollection } from "../../blocks/helpers";
import { errorMessage } from "../../lib/errors";
import type { WorkflowGraph, WorkflowPort } from "../canvas/graph";
import type { CallNode, PrintNode, ReturnNode, ToolNode } from "../nodes/types";
import { resolveInputs } from "./inputs";
import { bindings, matches, printData } from "./values";

type Value = { kind: "value"; data: unknown } | { kind: "items"; data: unknown[] };
type Outputs = Partial<Record<WorkflowPort, Value>>;
export type WorkflowResult = { node: ReturnNode; data: unknown };

/** Consultas de una ejecución completa, contando también las de los workflows llamados. */
export const requestLimit = 50;
export type RequestBudget = { used: number; max: number };

/** Error de un nodo concreto: guarda qué nodo falló para poder anidar el camino. */
export class WorkflowNodeError extends Error {
  constructor(message: string, readonly node: string) {
    super(message);
    this.name = "WorkflowNodeError";
  }
}

export type WorkflowNodeState =
  | { status: "running" | "skipped" }
  | { status: "error"; message: string }
  | { status: "done"; count?: number; result?: { node: PrintNode; data: unknown } };

export type WorkflowRuntime = {
  execute: (node: ToolNode, args: Record<string, unknown>) => Promise<unknown>;
  update: (id: string, state: WorkflowNodeState) => void;
  call?: (workflow: string, params: Record<string, unknown>) => Promise<Map<string, WorkflowResult>>;
  budget?: RequestBudget;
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
  const budget = runtime.budget ?? { used: 0, max: requestLimit };

  async function request(node: ToolNode, args: Record<string, unknown>): Promise<unknown> {
    if (++budget.used > budget.max) {
      throw new Error(`La ejecución alcanzó el máximo de ${budget.max} consultas.`);
    }
    return runtime.execute(node, args);
  }

  async function toolValue(node: ToolNode, input: unknown): Promise<unknown> {
    const args = bindings(node.args, input, inputs) as Record<string, unknown>;
    if (!node.paginate) return request(node, args);
    const { path, pageSize, maxPages } = node.paginate;
    const combined: unknown[] = [];
    for (let page = 1; page <= maxPages; page++) {
      const result = await request(node, { ...args, page, per_page: pageSize });
      const rows = getByPath(result, path);
      if (!Array.isArray(rows)) throw new Error(`La respuesta de ${node.tool} no trae una lista en ${path}.`);
      combined.push(...rows as unknown[]);
      if (rows.length < pageSize) return combined;
    }
    throw new Error(`Se alcanzó el máximo de páginas en ${node.label ?? node.id}.`);
  }

  async function callValue(node: CallNode, item: unknown): Promise<unknown> {
    if (!runtime.call) throw new Error("Este contexto no puede llamar a otros workflows.");
    const params = bindings(node.with ?? {}, item, inputs) as Record<string, unknown>;
    let called: Map<string, WorkflowResult>;
    try {
      called = await runtime.call(node.workflow, params);
    } catch (error) {
      const inner = error instanceof WorkflowNodeError ? `${error.node}: ${error.message}` : errorMessage(error);
      throw new Error(`${node.label ?? node.id} › ${inner}`, { cause: error });
    }
    if (!node.output) {
      return Object.fromEntries([...called].map(([name, result]) => [name, result.data]));
    }
    const chosen = called.get(node.output);
    if (!chosen) {
      const names = [...called.keys()];
      throw new Error(names.length
        ? `${node.workflow} no devuelve «${node.output}». Salidas disponibles: ${names.join(", ")}.`
        : `${node.workflow} no devolvió ninguna salida con nombre.`);
    }
    return chosen.data;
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
        case "call": {
          if (input.kind === "items") {
            const batch: unknown[] = [];
            for (const entry of input.data) batch.push(await callValue(node, entry));
            outputs.next = items(batch);
          } else {
            outputs.next = value(await callValue(node, input.data));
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
      throw new WorkflowNodeError(errorMessage(error), node.label ?? node.id);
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
