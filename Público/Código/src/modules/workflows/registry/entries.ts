import { isRecord } from "../../../core/data/guards";
import { isInvalidWorkflowGraphError, parseWorkflowDocument } from "../kismet/document/format";
import { workflowSource } from "../kismet/document/graph";
import { parseWorkflowNode } from "../kismet/nodes/parse";
import type { EventKind, Weekday } from "../kismet/nodes/types";

export type WorkflowTarget = { path: string; event: string; kind: EventKind };
export type WorkflowEntry = WorkflowTarget & {
  workflow: string;
  name?: string;
  match?: string;
  /** `file-modify`: espera en ms. */
  debounce?: number;
  /** `interval`: periodo en ms. */
  every?: number;
  /** `schedule`: hora `HH:MM` y días (sin días = todos). */
  time?: string;
  days?: Weekday[];
};

export function extractWorkflowEntries(path: string, raw: string, parseYaml: (source: string) => unknown): WorkflowEntry[] {
  let nodes: unknown[];
  try {
    nodes = parseWorkflowDocument(raw).nodes;
  } catch (error) {
    if (error instanceof SyntaxError || isInvalidWorkflowGraphError(error)) return [];
    throw error;
  }
  const entries: WorkflowEntry[] = [];
  for (const card of nodes) {
    if (!isRecord(card) || card.type !== "text" || typeof card.id !== "string" || typeof card.text !== "string") continue;
    try {
      const source = workflowSource(card.text);
      if (source === undefined) continue;
      const config = parseYaml(source);
      if (!isRecord(config) || (config.type !== "event" && config.type !== "start")) continue;
      const node = parseWorkflowNode(config);
      if (node.type === "event" && node.workflow) {
        entries.push({
          workflow: node.workflow,
          event: node.id,
          path,
          kind: node.event,
          name: node.name,
          match: node.match,
          debounce: node.debounce,
          every: node.every,
          time: node.time,
          days: node.days,
        });
      }
    } catch {
      // Un nodo a medio editar no debe ocultar eventos válidos de otros archivos.
    }
  }
  return entries;
}
