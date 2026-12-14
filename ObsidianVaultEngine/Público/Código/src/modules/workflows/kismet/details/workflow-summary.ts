import { t } from "../../../../core/i18n";
import { eventKinds, isAutomaticEventKind } from "../nodes/families/event/presentation";
import { formatDuration } from "../nodes/families/event/schedule";
import type { EventNode, WorkflowNode } from "../nodes/types";
import type { WorkflowGraph } from "../document/graph";

/** Resumen de una fila de «Eventos» (P250): subtipo y lo que lo dispara. */
export function eventTrigger(node: EventNode): string {
  const parts = [eventKinds[node.event].title];
  if ((node.event === "custom" || node.event === "command") && node.name) parts.push(node.name);
  if ((node.event === "file-open" || node.event === "file-modify") && node.match) parts.push(node.match);
  if (node.event === "file-modify" && node.debounce !== undefined) parts.push(formatDuration(node.debounce));
  if (node.event === "interval" && node.every !== undefined) parts.push(t("wf.details.every", { every: formatDuration(node.every) }));
  if (node.event === "schedule") {
    parts.push([node.time, node.days?.map((day) => t(`wf.day.${day}`)).join(" ")].filter(Boolean).join(" "));
  }
  const inputs = Object.keys(node.inputs ?? {});
  if (inputs.length) parts.push(t("wf.summary.eventInputs", { names: inputs.join(", ") }));
  return parts.filter(Boolean).join(" · ");
}

/** Un evento automático, custom o command sin `workflow` no se registra (P244, P267). */
export function eventNeedsWorkflow(node: EventNode): boolean {
  return (isAutomaticEventKind(node.event) || node.event === "custom" || node.event === "command") && !node.workflow;
}

export function eventsOf(graph: WorkflowGraph): EventNode[] {
  return [...graph.nodes.values()].filter((node): node is EventNode => node.type === "event");
}

export function outputsOf(graph: WorkflowGraph): Array<Extract<WorkflowNode, { type: "return" }>> {
  return [...graph.nodes.values()].filter((node): node is Extract<WorkflowNode, { type: "return" }> => node.type === "return");
}

/** Id común de los eventos; `undefined` si no hay o si no coinciden. */
export function sharedWorkflowId(graph: WorkflowGraph): string | undefined {
  const ids = new Set(eventsOf(graph).map((node) => node.workflow).filter(Boolean));
  return ids.size === 1 ? [...ids][0] : undefined;
}
