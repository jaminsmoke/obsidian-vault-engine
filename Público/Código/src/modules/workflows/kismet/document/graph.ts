import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { dataPins, isPureNode } from "../nodes/node-pins";
import { parseWorkflowNode } from "../nodes/parse";
import { parseWorkflowVariables, type WorkflowVariables } from "./variables";
import { parseWorkflowSubscriptions, type WorkflowSubscriptions } from "./subscriptions";
import type { WorkflowNode } from "../nodes/types";
import { flowOutputs, isForEach, portForLabel, type WorkflowPort } from "../nodes/flow-ports";
import { WORKFLOW_FENCE_BODY_RE } from "../../shared/fence";

export type { WorkflowPort } from "../nodes/flow-ports";
export type WorkflowEdge = { from: string; to: string; port: WorkflowPort };

/**
 * Cable de datos explícito (P256): de un pin de salida a un pin de entrada.
 * En el archivo es una arista con `fromPin` y `toPin`; no cuenta como flujo.
 */
export type WorkflowDataEdge = { from: string; fromPin: string; to: string; toPin: string };

export type WorkflowGraph = {
  nodes: Map<string, WorkflowNode>;
  outgoing: Map<string, WorkflowEdge[]>;
  /** Cables de datos explícitos, aditivos al dato implícito del flujo. */
  data: WorkflowDataEdge[];
  /** Variables declaradas en el documento (P257); las `vars` de los eventos siguen en cada evento. */
  variables: WorkflowVariables;
  /** Suscripciones del documento (P266): reacciones a eventos del Vault. */
  subscriptions?: WorkflowSubscriptions;
};

/** La arista del documento es un cable de datos (lleva `fromPin` y `toPin`). */
export function isDataEdgeRecord(edge: unknown): edge is Record<string, unknown> & { fromPin: string; toPin: string } {
  return isRecord(edge) && typeof edge.fromPin === "string" && typeof edge.toPin === "string";
}

function toolKeepsPin(node: WorkflowNode, pin: string): boolean {
  if (node.type !== "tool") return false;
  return pin === "account" || node.promoted?.includes(pin) === true || pin in node.args;
}

/** `result.<campo>` de una acción (P268): el contrato no está en el documento. */
function toolFieldPin(node: WorkflowNode, pin: string): boolean {
  return node.type === "tool" && /^result\.[a-zA-Z0-9_]+$/.test(pin);
}

function readDataEdge(from: WorkflowNode, to: WorkflowNode, edge: { fromPin: string; toPin: string }): WorkflowDataEdge {
  // Los tipos (lista o no) no cambian qué claves existen; basta con el contexto vacío.
  const output = dataPins(from, { listOutput: true }).find((pin) => pin.direction === "output" && pin.key === edge.fromPin)
    ?? (toolFieldPin(from, edge.fromPin) ? { key: edge.fromPin } : undefined);
  const input = dataPins(to, { listInput: true }).find((pin) => pin.direction === "input" && pin.key === edge.toPin);
  // Sin catálogo, un cable a un parámetro se conserva si el nodo ya guardó ese argumento o lo promovió (P264).
  const dynamicToolPin = !input && toolKeepsPin(to, edge.toPin);
  if (!output || (!input && !dynamicToolPin)) {
    throw new Error(t("wfe.dataPinMissing", { from: from.id, fromPin: edge.fromPin, to: to.id, toPin: edge.toPin }));
  }
  return { from: from.id, fromPin: edge.fromPin, to: to.id, toPin: edge.toPin };
}

export function workflowSource(text: string): string | undefined {
  const found = [...text.matchAll(WORKFLOW_FENCE_BODY_RE)];
  if (found.length > 1) throw new Error(t("wfe.oneNodePerCard"));
  return found[0]?.[1];
}

export function existingNodeIds(data: unknown, parse: (source: string) => unknown): Set<string> {
  const ids = new Set<string>();
  if (!isRecord(data) || !Array.isArray(data.nodes)) return ids;
  for (const card of data.nodes as unknown[]) {
    if (!isRecord(card) || card.type !== "text" || typeof card.text !== "string") continue;
    try {
      const source = workflowSource(card.text);
      if (source === undefined) continue;
      const config = parse(source);
      if (isRecord(config) && typeof config.id === "string") ids.add(config.id.trim());
    } catch {
      // Se puede añadir un nodo mientras otra tarjeta está a medio editar.
    }
  }
  return ids;
}

function edgePort(node: WorkflowNode, edge: Record<string, unknown>): WorkflowPort {
  const port = portForLabel(node, edge.label);
  if (port) return port;
  if (node.type === "if") throw new Error(t("wfe.ifArrowLabel", { node: node.label ?? node.id }));
  const ports = flowOutputs(node).map((output) => output.port).join(", ");
  throw new Error(t("wfe.portLabel", { node: node.label ?? node.id, ports }));
}

/**
 * `Break` y `Continue` solo valen dentro del cuerpo de un `ForEach` (P260):
 * subiendo por su única entrada de flujo hay que pasar por un `body`.
 */
function assertInsideLoop(node: WorkflowNode, parents: Map<string, WorkflowEdge>, nodes: Map<string, WorkflowNode>): void {
  let edge = parents.get(node.id);
  // Suelto (sin flujo de entrada) no se ejecuta nunca: el editor lo admite mientras se conecta.
  if (!edge) return;
  while (edge) {
    const from = nodes.get(edge.from);
    if (from && isForEach(from) && edge.port === "body") return;
    edge = parents.get(edge.from);
  }
  throw new Error(t("wfe.loopOnly", { id: node.label ?? node.id }));
}

export function readWorkflowGraph(canvas: unknown, parseYaml: (source: string) => unknown): WorkflowGraph {
  if (!isRecord(canvas) || !Array.isArray(canvas.nodes)) throw new Error(t("wfe.canvasEmpty"));
  const variables = parseWorkflowVariables(canvas.variables);
  const subscriptions = parseWorkflowSubscriptions(canvas.subscriptions);
  const nodes = new Map<string, WorkflowNode>();
  const byCard = new Map<string, WorkflowNode>();
  const outputNames = new Set<string>();
  for (const card of canvas.nodes as unknown[]) {
    if (!isRecord(card) || card.type !== "text" || typeof card.id !== "string" || typeof card.text !== "string") continue;
    const source = workflowSource(card.text);
    if (source === undefined) continue;
    const node = parseWorkflowNode(parseYaml(source));
    if (nodes.has(node.id) || byCard.has(card.id)) throw new Error(t("wfe.duplicateNode", { id: node.id }));
    if (node.type === "return") {
      if (outputNames.has(node.name)) throw new Error(t("wfe.outputDuplicated", { name: node.name }));
      outputNames.add(node.name);
    }
    nodes.set(node.id, node);
    byCard.set(card.id, node);
  }
  if (nodes.size > 64) throw new Error(t("wfe.maxNodes"));

  const outgoing = new Map<string, WorkflowEdge[]>();
  const incoming = new Set<string>();
  const data: WorkflowDataEdge[] = [];
  const wired = new Set<string>();
  for (const edge of Array.isArray(canvas.edges) ? canvas.edges as unknown[] : []) {
    if (!isRecord(edge) || typeof edge.fromNode !== "string" || typeof edge.toNode !== "string") continue;
    const from = byCard.get(edge.fromNode);
    const to = byCard.get(edge.toNode);
    if (!from && !to) continue;
    if (!from || !to) throw new Error(t("wfe.edgeNoNode"));
    if (isDataEdgeRecord(edge)) {
      if (from.id === to.id) throw new Error(t("wfe.invalidConnection", { from: from.id, to: to.id }));
      const link = readDataEdge(from, to, edge);
      const target = `${link.to}:${link.toPin}`;
      if (wired.has(target)) throw new Error(t("wfe.dataPinWired", { id: link.to, pin: link.toPin }));
      wired.add(target);
      data.push(link);
      continue;
    }
    if (isPureNode(from) || isPureNode(to)) {
      throw new Error(t("wfe.pureNoFlow", { id: isPureNode(from) ? from.id : to.id }));
    }
    if (!flowOutputs(from).length || to.type === "event") {
      throw new Error(t("wfe.invalidConnection", { from: from.id, to: to.id }));
    }
    if (incoming.has(to.id)) throw new Error(t("wfe.nodeHasInput", { id: to.id }));
    incoming.add(to.id);
    const outputs = outgoing.get(from.id) ?? [];
    outputs.push({ from: from.id, to: to.id, port: edgePort(from, edge) });
    outgoing.set(from.id, outputs);
  }

  const visiting = new Set<string>();
  const visited = new Set<string>();
  function visit(id: string): void {
    if (visiting.has(id)) throw new Error(t("wfe.cycle", { id }));
    if (visited.has(id)) return;
    visiting.add(id);
    for (const edge of outgoing.get(id) ?? []) visit(edge.to);
    visiting.delete(id);
    visited.add(id);
  }
  for (const id of nodes.keys()) visit(id);
  const parents = new Map([...outgoing.values()].flat().map((edge) => [edge.to, edge]));
  for (const node of nodes.values()) {
    if (node.type === "break" || node.type === "continue") assertInsideLoop(node, parents, nodes);
  }
  // `set` sin `value` escrito necesita un cable a su pin `value` (P257).
  for (const node of nodes.values()) {
    if (node.type === "set" && node.value === undefined && !wired.has(`${node.id}:value`)) {
      throw new Error(t("wfe.setValue", { id: node.id }));
    }
  }
  return { nodes, outgoing, data, variables, subscriptions };
}
