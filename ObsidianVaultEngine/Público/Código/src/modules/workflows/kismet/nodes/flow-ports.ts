import { t } from "../../../../core/i18n";
import { vaultSpec } from "./families/vault/ops";
import type { WorkflowNode } from "./types";

/**
 * Puertos de salida de flujo (P260). `next` es el de siempre; `true`/`false`
 * del `if`; `body`/`completed` del `ForEach`; `case-<n>`/`default` del
 * `Switch`; `then-<n>` del `Sequence`; `try`/`catch`/`completed` del `Try`.
 */
export type WorkflowPort =
  | "next" | "true" | "false" | "body" | "completed" | "try" | "catch" | "default"
  | `case-${number}` | `then-${number}`;

/** Salida de flujo de un nodo: puerto, etiqueta visible y fila del cuerpo. */
export type FlowOutput = { port: WorkflowPort; label: string; row: number };

/** Máximo de salidas de `Switch` (casos) y `Sequence`. */
export const MAX_FLOW_BRANCHES = 16;

export function isForEach(node: WorkflowNode): boolean {
  return node.type === "for" && node.mode === "each";
}

/** Salidas de flujo de un nodo, en orden de ejecución (`Sequence`) y de dibujo. */
export function flowOutputs(node: WorkflowNode): FlowOutput[] {
  switch (node.type) {
    case "print":
    case "break":
    case "continue":
    case "data":
    case "get":
    case "account":
      return [];
    case "vault":
      if (vaultSpec(node.op).pure) return [];
      break;
    case "if":
      return [{ port: "true", label: t("wf.editor.yes"), row: 0 }, { port: "false", label: t("wf.editor.no"), row: 2 }];
    case "for":
      if (!isForEach(node)) break;
      return [{ port: "body", label: t("wf.port.body"), row: 0 }, { port: "completed", label: t("wf.port.completed"), row: 3 }];
    case "switch":
      return [
        ...node.cases.map((value, index) => ({ port: `case-${index}` as const, label: String(value), row: index })),
        { port: "default", label: t("wf.port.default"), row: node.cases.length },
      ];
    case "sequence":
      return Array.from({ length: node.count }, (_, index) => ({
        port: `then-${index}` as const, label: t("wf.port.then", { n: index + 1 }), row: index,
      }));
    case "try":
      return [
        { port: "try", label: t("wf.port.try"), row: 0 },
        { port: "catch", label: t("wf.port.catch"), row: 1 },
        { port: "completed", label: t("wf.port.completed"), row: 3 },
      ];
    default:
      break;
  }
  return [{ port: "next", label: t("wf.editor.output"), row: 0 }];
}

/** ¿Recibe flujo? Los puros y el evento no. */
export function hasFlowInput(node: WorkflowNode): boolean {
  if (node.type === "event" || node.type === "data" || node.type === "get" || node.type === "account") return false;
  if (node.type === "vault") return !vaultSpec(node.op).pure;
  return true;
}

const yes = new Set(["true", "sí", "si", "yes"]);
const no = new Set(["false", "no"]);
const aliases: Record<string, WorkflowPort> = {
  cuerpo: "body", completado: "completed", hecho: "completed", done: "completed",
  intentar: "try", error: "catch", otro: "default", other: "default",
};

/**
 * Puerto de una arista según su etiqueta. Con una sola salida (`next`) la
 * etiqueta no importa, como hasta ahora. `undefined` = etiqueta inválida.
 */
export function portForLabel(node: WorkflowNode, label: unknown): WorkflowPort | undefined {
  const ports = flowOutputs(node).map((output) => output.port);
  if (ports.length === 1 && ports[0] === "next") return "next";
  const text = typeof label === "string" ? label.trim().toLowerCase() : "";
  if (node.type === "if") return yes.has(text) ? "true" : no.has(text) ? "false" : undefined;
  // En `Switch` también vale el propio valor del caso como etiqueta.
  const byCase = node.type === "switch" ? node.cases.findIndex((entry) => String(entry).toLowerCase() === text) : -1;
  const port = (ports as string[]).includes(text) ? text as WorkflowPort
    : byCase >= 0 ? `case-${byCase}` as const : aliases[text];
  return port && ports.includes(port) ? port : undefined;
}

/** Etiqueta que se guarda en la arista del `.workflow` para un puerto. */
export function labelForPort(node: WorkflowNode, port: WorkflowPort): string | undefined {
  if (port === "next") return undefined;
  if (node.type === "if") return port === "true" ? "Sí" : "No";
  return port;
}
