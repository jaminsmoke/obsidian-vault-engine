import { setIcon } from "obsidian";
import { asText } from "../../blocks/helpers";
import type { WorkflowNodeState } from "../engine/run";
import { nodeFamilies, nodeLibrary } from "../nodes/library";
import type { WorkflowNode } from "../nodes/types";

export function renderNodeHeading(root: HTMLElement, node: WorkflowNode): void {
  const definition = nodeLibrary[node.type];
  const header = root.createDiv({ cls: "composio-workflow-node-heading" });
  const icon = header.createSpan({ cls: "composio-workflow-icon", attr: { "aria-hidden": "true" } });
  setIcon(icon, definition.icon);
  const title = header.createDiv();
  title.createDiv({ cls: "composio-workflow-family", text: nodeFamilies[definition.family].label });
  title.createEl("h3", { text: node.label ?? definition.title });
}

export function renderNodePorts(root: HTMLElement, node: WorkflowNode): void {
  const ports = root.createDiv({ cls: "composio-workflow-ports", attr: { role: "group", "aria-label": "Conexiones del nodo" } });
  if (node.type !== "start") ports.createSpan({ cls: "composio-workflow-port", text: "Entrada" });
  if (node.type === "if") {
    ports.createSpan({ cls: "composio-workflow-port is-yes", text: "Sí", attr: { "aria-label": "Salida Sí" } });
    ports.createSpan({ cls: "composio-workflow-port is-no", text: "No", attr: { "aria-label": "Salida No" } });
  } else if (node.type !== "print") {
    ports.createSpan({ cls: "composio-workflow-port", text: "Salida" });
  }
}

export function nodeDetail(node: WorkflowNode): string | undefined {
  switch (node.type) {
    case "tool": return node.account ? `${node.tool} · ${node.account}` : node.tool;
    case "call": return node.output ? `${node.workflow} · ${node.output}` : node.workflow;
    case "for": return node.path ? `Recorre ${node.path}` : "Pasa cada elemento de la lista.";
    case "return": return `Salida ${node.name}${node.base ? " · Base" : ""}`;
    case "if": return node.op === "older-than-days"
      ? `${node.path ?? "Fecha"} · al menos ${asText(node.value)} días`
      : [node.path, node.op, asText(node.value)].filter(Boolean).join(" ");
    default: return undefined;
  }
}

export function describeNodeState(node: WorkflowNode, state: WorkflowNodeState | undefined): string {
  if (!state) return "Por ejecutar";
  switch (state.status) {
    case "running": return "Ejecutando…";
    case "error": return state.message;
    case "skipped": return "Sin datos en esta rama";
    case "done":
      if (state.count === undefined) return "Completado";
      if (node.type === "if") return `${state.count} cumplen la condición`;
      return `${state.count} elementos`;
  }
}
