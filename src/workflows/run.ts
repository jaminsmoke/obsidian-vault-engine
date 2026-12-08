import { getByPath, isRecord, resolveCollection } from "../blocks/helpers";
import { errorMessage } from "../lib/errors";
import type { IfNode, PrintNode, ToolNode, WorkflowGraph, WorkflowPort } from "./graph";

type Value = { kind: "value"; data: unknown } | { kind: "items"; data: unknown[] };
type Outputs = Partial<Record<WorkflowPort, Value>>;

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

function bindings(template: unknown, item: unknown, depth = 0): unknown {
  if (depth > 20) throw new Error("Los argumentos del nodo tienen demasiados niveles.");
  if (typeof template === "string") {
    const ref = /^\{\{\s*item(?:\.([^}]+?))?\s*\}\}$/.exec(template);
    if (!ref) return template;
    const bound = getByPath(item, ref[1]?.trim());
    if (bound === undefined) throw new Error(`El elemento no contiene ${ref[1] ?? "datos"}.`);
    return bound;
  }
  if (Array.isArray(template)) return template.map((entry: unknown) => bindings(entry, item, depth + 1));
  if (isRecord(template)) {
    return Object.fromEntries(Object.entries(template).map(([key, data]) => [key, bindings(data, item, depth + 1)]));
  }
  return template;
}

function comparable(a: unknown, b: unknown): number | undefined {
  if (typeof a === "number" && typeof b === "number" && Number.isFinite(a) && Number.isFinite(b)) return a - b;
  if (typeof a === "string" && typeof b === "string") return a < b ? -1 : a > b ? 1 : 0;
  return undefined;
}

function matches(node: IfNode, item: unknown, now: number): boolean {
  const actual = getByPath(item, node.path);
  if (node.op === "exists") return actual !== null && actual !== undefined;
  if (node.op === "eq") return actual === node.value;
  if (node.op === "neq") return actual !== node.value;
  if (node.op === "older-than-days") {
    if (typeof actual !== "string" || typeof node.value !== "number") return false;
    const date = Date.parse(actual);
    return Number.isFinite(date) && date <= now - node.value * 86_400_000;
  }
  const comparison = comparable(actual, node.value);
  if (comparison === undefined) return false;
  switch (node.op) {
    case "gt": return comparison > 0;
    case "gte": return comparison >= 0;
    case "lt": return comparison < 0;
    case "lte": return comparison <= 0;
  }
}

function sortValue(value: unknown, type: "date" | "number" | "text"): string | number | undefined {
  if (type === "date" && typeof value === "string") {
    const time = Date.parse(value);
    return Number.isFinite(time) ? time : undefined;
  }
  if (type === "number" && typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (type === "text" && typeof value === "string") return value;
  return undefined;
}

function printData(node: PrintNode, data: unknown): unknown {
  const sort = node.sort;
  if (!Array.isArray(data) || !sort) return data;
  const rows: unknown[] = data;
  return rows.map((row) => ({ row, key: sortValue(getByPath(row, sort.path), sort.as) }))
    .sort((a, b) => {
      if (a.key === undefined) return b.key === undefined ? 0 : 1;
      if (b.key === undefined) return -1;
      const byKey = comparable(a.key, b.key) ?? 0;
      return sort.direction === "desc" ? -byKey : byKey;
    })
    .map(({ row }) => row);
}

export async function runWorkflow(graph: WorkflowGraph, startId: string, runtime: WorkflowRuntime): Promise<void> {
  if (graph.nodes.get(startId)?.type !== "start") throw new Error(`No existe el nodo de inicio ${startId}.`);
  const ran = new Set<string>();
  const now = runtime.now?.() ?? Date.now();
  let requests = 0;

  async function call(node: ToolNode, args: Record<string, unknown>): Promise<unknown> {
    if (++requests > 50) throw new Error("La ejecución alcanzó el máximo de 50 consultas.");
    return runtime.execute(node, args);
  }

  async function toolValue(node: ToolNode, input: unknown): Promise<unknown> {
    const args = bindings(node.args, input) as Record<string, unknown>;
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
            for (const entry of input.data) (matches(node, entry, now) ? yes : no).push(entry);
            outputs.true = items(yes);
            outputs.false = items(no);
            count = yes.length;
          } else {
            const yes = matches(node, input.data, now);
            outputs[yes ? "true" : "false"] = input;
            count = yes ? 1 : 0;
          }
          break;
        }
        case "print":
          result = { node, data: printData(node, input.data) };
          if (Array.isArray(result.data)) count = result.data.length;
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
}
