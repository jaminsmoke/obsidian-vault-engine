import { isRecord } from "../blocks/helpers";
import type { ComposioColumn } from "../blocks/types";

type NamedNode = { id: string; label?: string };

export type StartNode = NamedNode & { type: "start"; value?: unknown };
export type ToolNode = NamedNode & {
  type: "tool";
  tool: string;
  account?: string;
  args: Record<string, unknown>;
  paginate?: { path: string; pageSize: number; maxPages: number };
};
export type ForNode = NamedNode & { type: "for"; path?: string };
export type IfNode = NamedNode & {
  type: "if";
  path?: string;
  op: "eq" | "neq" | "gt" | "gte" | "lt" | "lte" | "exists" | "older-than-days";
  value?: unknown;
};
export type PrintNode = NamedNode & {
  type: "print";
  format: "auto" | "text" | "json" | "list" | "table";
  item?: string;
  link?: string;
  columns: ComposioColumn[];
  sort?: { path: string; direction: "asc" | "desc"; as: "text" | "number" | "date" };
};
export type WorkflowNode = StartNode | ToolNode | ForNode | IfNode | PrintNode;
export type WorkflowPort = "next" | "true" | "false";
export type WorkflowEdge = { from: string; to: string; port: WorkflowPort };

export type WorkflowGraph = {
  nodes: Map<string, WorkflowNode>;
  outgoing: Map<string, WorkflowEdge[]>;
};

const operators = ["eq", "neq", "gt", "gte", "lt", "lte", "exists", "older-than-days"] as const;
const formats = ["auto", "text", "json", "list", "table"] as const;

function string(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function option<const T extends readonly string[]>(value: unknown, values: T): T[number] | undefined {
  return typeof value === "string" && values.includes(value) ? value : undefined;
}

function positiveInt(value: unknown, fallback: number, max: number, field: string): number {
  if (value === undefined) return fallback;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > max) {
    throw new Error(`${field} debe ser un entero entre 1 y ${max}.`);
  }
  return value;
}

export function parseWorkflowNode(data: unknown): WorkflowNode {
  if (!isRecord(data)) throw new Error("Se esperaba un nodo en YAML.");
  const id = string(data.id);
  if (!id || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id)) {
    throw new Error("Cada nodo necesita un id de letras, números, guiones o guiones bajos.");
  }
  const label = string(data.label);
  switch (data.type) {
    case "start":
      return { id, label, type: data.type, value: data.value };
    case "tool": {
      const tool = string(data.tool);
      if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool)) throw new Error(`Falta una herramienta válida en ${id}.`);
      if (data.args !== undefined && !isRecord(data.args)) throw new Error(`args debe ser un objeto en ${id}.`);
      if (data.paginate !== undefined && !isRecord(data.paginate)) {
        throw new Error(`paginate debe ser un objeto en ${id}.`);
      }
      const pagination = isRecord(data.paginate) ? data.paginate : undefined;
      const path = string(pagination?.path);
      if (pagination && !path) throw new Error(`Falta paginate.path en ${id}.`);
      return {
        id, label, type: data.type, tool, account: string(data.account),
        args: isRecord(data.args) ? data.args : {},
        paginate: path && pagination ? {
          path,
          pageSize: positiveInt(pagination.pageSize, 100, 100, "pageSize"),
          maxPages: positiveInt(pagination.maxPages, 20, 20, "maxPages"),
        } : undefined,
      };
    }
    case "for":
      return { id, label, type: data.type, path: string(data.path) };
    case "if": {
      const op = option(data.op, operators);
      if (!op) throw new Error(`Operador de if inválido en ${id}.`);
      if (op === "older-than-days" && (typeof data.value !== "number" || !Number.isFinite(data.value) || data.value < 0)) {
        throw new Error(`El umbral de días en ${id} debe ser un número mayor o igual a cero.`);
      }
      if (op !== "exists" && data.value === undefined) throw new Error(`Falta value en ${id}.`);
      return { id, label, type: data.type, path: string(data.path), op, value: data.value };
    }
    case "print": {
      const format = option(data.format ?? "auto", formats);
      if (!format) throw new Error(`Formato de resultado inválido en ${id}.`);
      const columns: ComposioColumn[] = [];
      if (data.columns !== undefined && !Array.isArray(data.columns)) {
        throw new Error(`columns debe ser una lista en ${id}.`);
      }
      for (const column of Array.isArray(data.columns) ? data.columns as unknown[] : []) {
        if (!isRecord(column) || typeof column.path !== "string") {
          throw new Error(`Cada columna de ${id} necesita un path.`);
        }
        columns.push({ path: column.path, label: string(column.label), format: string(column.format), link: column.link === true });
      }
      const sort = isRecord(data.sort) ? data.sort : undefined;
      const path = string(sort?.path);
      if (data.sort !== undefined && !path) throw new Error(`Falta sort.path en ${id}.`);
      const direction = option(sort?.direction ?? "asc", ["asc", "desc"]);
      const as = option(sort?.as ?? "text", ["text", "number", "date"]);
      if (!direction || !as) throw new Error(`Orden inválido en ${id}.`);
      return {
        id, label, type: data.type, format, columns, item: string(data.item), link: string(data.link),
        sort: path ? { path, direction, as } : undefined,
      };
    }
    default:
      throw new Error(`Tipo de nodo desconocido en ${id}.`);
  }
}

function workflowSource(text: string): string | undefined {
  const found = [...text.matchAll(/^ {0,3}```composio-workflow[ \t]*\r?\n([\s\S]*?)^ {0,3}```[ \t]*\r?$/gm)];
  if (found.length > 1) throw new Error("Cada tarjeta de Canvas admite un solo nodo de workflow.");
  return found[0]?.[1];
}

function edgePort(node: WorkflowNode, edge: Record<string, unknown>): WorkflowPort {
  if (node.type !== "if") return "next";
  const label = string(edge.label)?.toLowerCase();
  if (label === "true" || label === "sí" || label === "si") return "true";
  if (label === "false" || label === "no") return "false";
  throw new Error(`Pon «sí» o «no» en cada flecha que sale de ${node.label ?? node.id}.`);
}

export function readWorkflowGraph(canvas: unknown, parseYaml: (source: string) => unknown): WorkflowGraph {
  if (!isRecord(canvas) || !Array.isArray(canvas.nodes)) throw new Error("El Canvas no contiene tarjetas.");
  const nodes = new Map<string, WorkflowNode>();
  const byCard = new Map<string, WorkflowNode>();
  for (const card of canvas.nodes as unknown[]) {
    if (!isRecord(card) || card.type !== "text" || typeof card.id !== "string" || typeof card.text !== "string") continue;
    const source = workflowSource(card.text);
    if (source === undefined) continue;
    const node = parseWorkflowNode(parseYaml(source));
    if (nodes.has(node.id) || byCard.has(card.id)) throw new Error(`Nodo duplicado: ${node.id}.`);
    nodes.set(node.id, node);
    byCard.set(card.id, node);
  }
  if (nodes.size > 64) throw new Error("Este workflow admite hasta 64 nodos.");

  const outgoing = new Map<string, WorkflowEdge[]>();
  const incoming = new Set<string>();
  for (const edge of Array.isArray(canvas.edges) ? canvas.edges as unknown[] : []) {
    if (!isRecord(edge) || typeof edge.fromNode !== "string" || typeof edge.toNode !== "string") continue;
    const from = byCard.get(edge.fromNode);
    const to = byCard.get(edge.toNode);
    if (!from && !to) continue;
    if (!from || !to) throw new Error("Una flecha del workflow apunta a una tarjeta sin nodo.");
    if (from.type === "print" || to.type === "start") throw new Error(`Conexión inválida de ${from.id} a ${to.id}.`);
    if (incoming.has(to.id)) throw new Error(`El nodo ${to.id} ya tiene una entrada.`);
    incoming.add(to.id);
    const outputs = outgoing.get(from.id) ?? [];
    outputs.push({ from: from.id, to: to.id, port: edgePort(from, edge) });
    outgoing.set(from.id, outputs);
  }

  const visiting = new Set<string>();
  const visited = new Set<string>();
  function visit(id: string): void {
    if (visiting.has(id)) throw new Error(`Hay un ciclo que pasa por ${id}. Usa un nodo for para recorrer una lista.`);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const edge of outgoing.get(id) ?? []) visit(edge.to);
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of nodes.keys()) visit(id);
  return { nodes, outgoing };
}
