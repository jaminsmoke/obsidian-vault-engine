import { isRecord } from "../../../src/core/data/guards";
import { readWorkflowGraph, workflowSource, type WorkflowEdge, type WorkflowGraph, type WorkflowPort } from "../../../src/modules/workspaces/workflows/canvas/graph";
import { parseWorkflowDocument, serializeWorkflowDocument, type WorkflowDocument } from "../../../src/modules/workspaces/workflows/canvas/format";
import type { WorkflowNode } from "../../../src/modules/workspaces/workflows/nodes/types";
import { catalog } from "./catalog";

export type Parse = (source: string) => unknown;
export type Serialize = (config: Record<string, unknown>) => string;
export type Point = { x: number; y: number };
export type Card = { fileId: string; settings: string; position: Point; node: WorkflowNode };
export type Draft = { document: WorkflowDocument; graph: WorkflowGraph; cards: Map<string, Card> };

export function inspect(document: WorkflowDocument, parse: Parse): Draft {
  const graph = readWorkflowGraph(document, parse);
  const cards = new Map<string, Card>();
  for (const raw of document.nodes) {
    if (!isRecord(raw) || raw.type !== "text" || typeof raw.id !== "string" || typeof raw.text !== "string") continue;
    const source = workflowSource(raw.text);
    if (source === undefined) continue;
    const config = parse(source);
    if (!isRecord(config) || typeof config.id !== "string") continue;
    const node = graph.nodes.get(config.id.trim());
    if (!node) continue;
    cards.set(node.id, {
      fileId: raw.id, settings: source, node,
      position: { x: typeof raw.x === "number" ? raw.x : 0, y: typeof raw.y === "number" ? raw.y : 0 },
    });
  }
  return { document, graph, cards };
}

export function read(source: string, parse: Parse) {
  return inspect(parseWorkflowDocument(source), parse);
}

function identifier(draft: Draft, prefix: string) {
  const used = new Set([...draft.document.nodes, ...(draft.document.edges ?? [])]
    .flatMap((raw) => isRecord(raw) && typeof raw.id === "string" ? [raw.id] : []));
  for (const id of draft.cards.keys()) used.add(id);
  let index = 1;
  while (used.has(prefix + "-" + index)) index++;
  return prefix + "-" + index;
}

function fenced(source: string) {
  return ["```composio-workflow", source.trimEnd(), "```"].join("\n");
}

export function addNode(draft: Draft, type: WorkflowNode["type"], point: Point, stringify: Serialize): WorkflowDocument {
  const id = identifier(draft, type);
  const category = catalog[type];
  const text = fenced(stringify({ id, type, label: category.label, ...category.defaults(id) }));
  return {
    ...draft.document,
    nodes: [...draft.document.nodes, { id, type: "text", x: point.x, y: point.y, width: 244, height: 190, text }],
  };
}

export function editNode(draft: Draft, id: string, source: string, parse: Parse): WorkflowDocument {
  const card = draft.cards.get(id);
  if (!card) throw new Error("Selecciona un nodo.");
  const updated = parse(source);
  const previous = parse(card.settings);
  if (!isRecord(updated) || !isRecord(previous) || updated.id !== previous.id || updated.type !== previous.type) {
    throw new Error("El identificador y el tipo se fijan al crear el nodo.");
  }
  return { ...draft.document, nodes: draft.document.nodes.map((raw) => (
    isRecord(raw) && raw.id === card.fileId ? { ...raw, text: fenced(source) } : raw
  )) };
}

export function connectFlow(draft: Draft, from: string, port: WorkflowPort, to: string): WorkflowDocument {
  const source = draft.cards.get(from);
  const target = draft.cards.get(to);
  if (!source || !target || from === to) throw new Error("Elige dos nodos distintos.");
  const conditional = source.node.type === "if";
  if (source.node.type === "print" || target.node.type === "event" || conditional === (port === "next")) {
    throw new Error("Estos puertos de ejecución son incompatibles.");
  }
  const duplicates = (draft.graph.outgoing.get(from) ?? []).some((link) => link.to === to && link.port === port);
  if (duplicates) throw new Error("La conexión ya existe.");
  const label = conditional ? { label: port === "true" ? "Sí" : "No" } : {};
  const edge = {
    id: identifier(draft, "conexion"), fromNode: source.fileId, fromSide: "right",
    toNode: target.fileId, toSide: "left", toEnd: "arrow", ...label,
  };
  return { ...draft.document, edges: [...(draft.document.edges ?? []), edge] };
}

export function connected(draft: Draft, start: string, target: string): boolean {
  const next = [start];
  const seen = new Set<string>();
  while (next.length) {
    const id = next.pop()!;
    if (id === target) return true;
    if (seen.has(id)) continue;
    seen.add(id);
    for (const edge of draft.graph.outgoing.get(id) ?? []) next.push(edge.to);
  }
  return false;
}

export function bindNumber(draft: Draft, from: string, key: string, to: string, parse: Parse, stringify: Serialize) {
  const source = draft.cards.get(from)?.node;
  const target = draft.cards.get(to);
  if (source?.type !== "event" || source.inputs?.[key]?.type !== "number" || target?.node.type !== "if") {
    throw new Error("Conecta un parámetro numérico del evento al umbral de una condición.");
  }
  if (!connected(draft, from, to)) throw new Error("Conecta antes la ruta de ejecución desde el evento.");
  const previous = parse(target.settings);
  if (!isRecord(previous)) throw new Error("La configuración de la condición no es válida.");
  if (target.node.op === "exists") throw new Error("La operación «existe» no admite un valor.");
  return editNode(draft, to, stringify({ ...previous, value: "{{input." + key + "}}" }), parse);
}

export function deleteNode(draft: Draft, id: string): WorkflowDocument {
  const card = draft.cards.get(id);
  if (!card) return draft.document;
  return {
    ...draft.document,
    nodes: draft.document.nodes.filter((raw) => !isRecord(raw) || raw.id !== card.fileId),
    edges: draft.document.edges?.filter((raw) => !isRecord(raw) || (raw.fromNode !== card.fileId && raw.toNode !== card.fileId)),
  };
}

export function disconnectFlow(draft: Draft, edge: WorkflowEdge): WorkflowDocument {
  const from = draft.cards.get(edge.from)?.fileId;
  const to = draft.cards.get(edge.to)?.fileId;
  const edges = draft.document.edges?.filter((raw) => !isRecord(raw) || raw.fromNode !== from || raw.toNode !== to);
  return { ...draft.document, edges };
}

export function unbindNumber(draft: Draft, from: string, key: string, to: string, parse: Parse, stringify: Serialize) {
  const event = draft.cards.get(from)?.node;
  const condition = draft.cards.get(to);
  const parameter = event?.type === "event" ? event.inputs?.[key] : undefined;
  const config = condition ? parse(condition.settings) : undefined;
  if (parameter?.type !== "number" || !isRecord(config)) throw new Error("No se encuentra el enlace numérico.");
  return editNode(draft, to, stringify({ ...config, value: parameter.default ?? parameter.min ?? 0 }), parse);
}

export function move(draft: Draft, byNode: Map<string, Point>) {
  const byFile = new Map([...byNode].flatMap(([id, point]) => {
    const card = draft.cards.get(id);
    if (!card || (card.position.x === point.x && card.position.y === point.y)) return [];
    return [[card.fileId, point] as const];
  }));
  if (byFile.size === 0) return draft.document;
  return { ...draft.document, nodes: draft.document.nodes.map((raw) => {
    if (!isRecord(raw) || typeof raw.id !== "string") return raw;
    const point = byFile.get(raw.id);
    return point ? { ...raw, ...point } : raw;
  }) };
}

export const serialize = (draft: Draft) => serializeWorkflowDocument(draft.document);

export function workflowPath(raw: string): string {
  const cleaned = raw.trim().replace(/\\/g, "/");
  const segments = cleaned.split("/");
  if (!cleaned || segments.some((segment) => !segment || segment === "." || segment === ".."
    || segment.startsWith(".") || /[<>:"|?*#\u0000-\u001f]/.test(segment))) {
    throw new Error("Indica un nombre de workflow dentro de la bóveda.");
  }
  return cleaned.toLowerCase().endsWith(".workflow") ? cleaned : cleaned + ".workflow";
}
