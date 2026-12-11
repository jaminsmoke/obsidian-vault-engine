import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { parseWorkflowNode } from "../nodes/parse";
import type { WorkflowNode } from "../nodes/types";
import { WORKFLOW_FENCE_BODY_RE } from "../../shared/fence";

export type WorkflowPort = "next" | "true" | "false";
export type WorkflowEdge = { from: string; to: string; port: WorkflowPort };

export type WorkflowGraph = {
  nodes: Map<string, WorkflowNode>;
  outgoing: Map<string, WorkflowEdge[]>;
};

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
  if (node.type !== "if") return "next";
  const label = typeof edge.label === "string" ? edge.label.trim().toLowerCase() : undefined;
  if (label === "true" || label === "sí" || label === "si" || label === "yes") return "true";
  if (label === "false" || label === "no") return "false";
  throw new Error(t("wfe.ifArrowLabel", { node: node.label ?? node.id }));
}

export function readWorkflowGraph(canvas: unknown, parseYaml: (source: string) => unknown): WorkflowGraph {
  if (!isRecord(canvas) || !Array.isArray(canvas.nodes)) throw new Error(t("wfe.canvasEmpty"));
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
  for (const edge of Array.isArray(canvas.edges) ? canvas.edges as unknown[] : []) {
    if (!isRecord(edge) || typeof edge.fromNode !== "string" || typeof edge.toNode !== "string") continue;
    const from = byCard.get(edge.fromNode);
    const to = byCard.get(edge.toNode);
    if (!from && !to) continue;
    if (!from || !to) throw new Error(t("wfe.edgeNoNode"));
    if (from.type === "print" || to.type === "event") {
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
  return { nodes, outgoing };
}
