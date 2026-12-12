import { t } from "../../../../../core/i18n";
import { isRecord } from "../../../../../core/data/guards";
import {
  isDataEdgeRecord, readWorkflowGraph, workflowSource,
  type WorkflowDataEdge, type WorkflowEdge, type WorkflowGraph, type WorkflowPort,
} from "../../document/graph";
import { isPureNode } from "../../nodes/node-pins";
import { patchCardText, replaceCardSource } from "../../document/rewrite";
import { parseWorkflowDocument, serializeWorkflowDocument, type WorkflowDocument } from "../../document/format";
import type { WorkflowNode } from "../../nodes/types";
import { callDestinationList } from "../../nodes/families/call/presentation";
import { createNodeText, nextNodeId, nodeFamilies } from "../../nodes/library";
import type { NodeChoice } from "../../palette/node-picker";

export type Parse = (source: string) => unknown;
export type Serialize = (config: Record<string, unknown>) => string;
export type Point = { x: number; y: number };
export type Card = { fileId: string; settings: string; position: Point; node: WorkflowNode };
export type Draft = { document: WorkflowDocument; graph: WorkflowGraph; cards: Map<string, Card> };

function isCallDestination(type: unknown): boolean {
  return typeof type === "string" && (callDestinationList as string[]).includes(type);
}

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

/** Identificador de workflow que declaran los eventos del documento, si es único. */
function ownWorkflowId(draft: Draft): string | undefined {
  const ids = new Set<string>();
  for (const node of draft.graph.nodes.values()) {
    if (node.type === "event" && node.workflow) ids.add(node.workflow);
  }
  return ids.size === 1 ? [...ids][0] : undefined;
}

export function addNode(draft: Draft, choice: NodeChoice, point: Point): { document: WorkflowDocument; id: string } {
  const { definition, tool, workflow, event, data } = choice;
  const taken = new Set(draft.cards.keys());
  for (const raw of draft.document.nodes) if (isRecord(raw) && typeof raw.id === "string") taken.add(raw.id);
  const id = nextNodeId(definition.type, taken);
  // Un evento nuevo hereda el `workflow` de los eventos que ya hay: sin él no se registra (P244).
  const target = definition.type === "event" ? ownWorkflowId(draft) : workflow;
  const text = createNodeText(definition.type, id, tool, target, event, data);
  return {
    id,
    document: {
      ...draft.document,
      nodes: [...draft.document.nodes, {
        id, type: "text", x: Math.round(point.x), y: Math.round(point.y), ...definition.size,
        color: nodeFamilies[definition.family].canvas, text,
      }],
    },
  };
}

export function patchNode(
  draft: Draft, id: string, patch: Record<string, unknown>, parse: Parse, stringify: Serialize,
): WorkflowDocument {
  const card = draft.cards.get(id);
  if (!card) throw new Error(t("wf.editor.chooseNode"));
  if ("id" in patch && patch.id !== id) {
    // Renombrar (P249): el id es solo del YAML de la tarjeta; las aristas usan el id del Canvas.
    const next = typeof patch.id === "string" ? patch.id.trim() : "";
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(next)) throw new Error(t("wfe.nodeIdInvalid"));
    if (draft.cards.has(next)) throw new Error(t("wf.details.idTaken", { id: next }));
  }
  if ("type" in patch && patch.type !== card.node.type
    && (!isCallDestination(card.node.type) || !isCallDestination(patch.type))) {
    throw new Error(t("wf.editor.fixedNode"));
  }
  const yaml = { parse, stringify: (value: unknown) => stringify(value as Record<string, unknown>) };
  return replaceCardText(draft, card.fileId, (text) => patchCardText(text, id, patch, yaml));
}

/**
 * Identificador del workflow en todos sus eventos a la vez (P250): es el que
 * registra el workflow y el que usan `call` y los disparos automáticos.
 */
export function setWorkflowId(draft: Draft, workflow: string | undefined, parse: Parse, stringify: Serialize): WorkflowDocument {
  const yaml = { parse, stringify: (value: unknown) => stringify(value as Record<string, unknown>) };
  let document = draft.document;
  for (const card of draft.cards.values()) {
    if (card.node.type !== "event") continue;
    document = replaceCardText({ ...draft, document }, card.fileId, (text) => patchCardText(text, card.node.id, { workflow }, yaml));
  }
  return document;
}

export function editNode(draft: Draft, id: string, source: string, parse: Parse): WorkflowDocument {
  const card = draft.cards.get(id);
  if (!card) throw new Error(t("wf.editor.chooseNode"));
  const updated = parse(source);
  const previous = parse(card.settings);
  if (!isRecord(updated) || !isRecord(previous) || updated.id !== previous.id) {
    throw new Error(t("wf.editor.fixedNode"));
  }
  if (updated.type !== previous.type
    && (!isCallDestination(previous.type) || !isCallDestination(updated.type))) {
    throw new Error(t("wf.editor.fixedNode"));
  }
  return replaceCardText(draft, card.fileId, (text) => replaceCardSource(text, source));
}

function replaceCardText(draft: Draft, fileId: string, replace: (text: string) => string): WorkflowDocument {
  let changed = false;
  const nodes = draft.document.nodes.map((raw) => {
    if (!isRecord(raw) || raw.id !== fileId || typeof raw.text !== "string") return raw;
    const text = replace(raw.text);
    if (text === raw.text) return raw;
    changed = true;
    return { ...raw, text };
  });
  return changed ? { ...draft.document, nodes } : draft.document;
}

export function connectFlow(draft: Draft, from: string, port: WorkflowPort, to: string): WorkflowDocument {
  const source = draft.cards.get(from);
  const target = draft.cards.get(to);
  if (!source || !target || from === to) throw new Error(t("wf.editor.differentNodes"));
  const conditional = source.node.type === "if";
  if (source.node.type === "print" || target.node.type === "event" || conditional === (port === "next")) {
    throw new Error(t("wf.editor.invalidFlow"));
  }
  const duplicates = (draft.graph.outgoing.get(from) ?? []).some((link) => link.to === to && link.port === port);
  if (duplicates) throw new Error(t("wf.editor.duplicate"));
  const label = conditional ? { label: port === "true" ? "Sí" : "No" } : {};
  const edge = {
    id: identifier(draft, "conexion"), fromNode: source.fileId, fromSide: "right",
    toNode: target.fileId, toSide: "left", toEnd: "arrow", ...label,
  };
  return { ...draft.document, edges: [...(draft.document.edges ?? []), edge] };
}

function connected(draft: Draft, start: string, target: string): boolean {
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
    throw new Error(t("wf.editor.numberTarget"));
  }
  if (!connected(draft, from, to)) throw new Error(t("wf.editor.needRoute"));
  const previous = parse(target.settings);
  if (!isRecord(previous)) throw new Error(t("wf.editor.invalidSettings"));
  if (target.node.op === "exists") throw new Error(t("wf.editor.exists"));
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
  if (!from || !to) return draft.document;
  const labels = edge.port === "next"
    ? undefined
    : edge.port === "true" ? new Set(["true", "sí", "si"]) : new Set(["false", "no"]);
  const edges = draft.document.edges?.filter((raw) => {
    if (!isRecord(raw) || raw.fromNode !== from || raw.toNode !== to || isDataEdgeRecord(raw)) return true;
    if (!labels) return false;
    const label = typeof raw.label === "string" ? raw.label.trim().toLowerCase() : "";
    return !labels.has(label);
  });
  return { ...draft.document, edges };
}

/**
 * Cable de datos explícito (P256) de un pin de salida a un pin de entrada.
 * Una entrada solo admite un cable. Si el origen es un nodo de ejecución,
 * tiene que llegar antes por el flujo al destino (su valor ya existe).
 */
export function connectData(
  draft: Draft, source: { node: string; key: string }, target: { node: string; key: string },
): WorkflowDocument {
  const from = draft.cards.get(source.node);
  const to = draft.cards.get(target.node);
  if (!from || !to || source.node === target.node) throw new Error(t("wf.editor.differentNodes"));
  if (draft.graph.data.some((edge) => edge.to === target.node && edge.toPin === target.key)) {
    throw new Error(t("wfe.dataPinWired", { id: target.node, pin: target.key }));
  }
  if (!isPureNode(from.node) && !connected(draft, source.node, target.node)) throw new Error(t("wf.editor.needRoute"));
  const edge = {
    id: identifier(draft, "dato"), fromNode: from.fileId, fromSide: "right", fromPin: source.key,
    toNode: to.fileId, toSide: "left", toPin: target.key,
  };
  return { ...draft.document, edges: [...(draft.document.edges ?? []), edge] };
}

export function disconnectData(draft: Draft, edge: WorkflowDataEdge): WorkflowDocument {
  const from = draft.cards.get(edge.from)?.fileId;
  const to = draft.cards.get(edge.to)?.fileId;
  if (!from || !to) return draft.document;
  const edges = draft.document.edges?.filter((raw) => !isDataEdgeRecord(raw)
    || raw.fromNode !== from || raw.toNode !== to || raw.fromPin !== edge.fromPin || raw.toPin !== edge.toPin);
  return { ...draft.document, edges };
}

export function unbindNumber(draft: Draft, from: string, key: string, to: string, parse: Parse, stringify: Serialize) {
  const event = draft.cards.get(from)?.node;
  const condition = draft.cards.get(to);
  const parameter = event?.type === "event" ? event.inputs?.[key] : undefined;
  const config = condition ? parse(condition.settings) : undefined;
  if (parameter?.type !== "number" || !isRecord(config)) throw new Error(t("wf.editor.numberMissing"));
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
