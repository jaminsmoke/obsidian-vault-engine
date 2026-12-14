/**
 * Tipos neutros de una ejecución (P240): los comparten el motor, los nodos,
 * la persistencia y la interfaz sin que ninguno dependa de `engine/`.
 */
import type { WorkflowPort } from "./kismet/document/graph";
import type { ReturnNode, WorkflowNode } from "./kismet/nodes/types";

export type TraceOutput = { port: WorkflowPort; size?: number; preview: unknown };

export type WorkflowTrace = {
  input: unknown;
  /** Argumentos resueltos con los que se llamó a una herramienta. */
  args?: unknown;
  /** Variables asignadas tras un nodo `set`, con las claves sensibles ocultas. */
  vars?: unknown;
  outputs: TraceOutput[];
  ms: number;
  truncated: boolean;
  nested?: NestedTrace[];
};

type NestedNode = {
  id: string;
  label?: string;
  type: WorkflowNode["type"];
  error?: string;
  trace?: WorkflowTrace;
};

export type NestedTrace = {
  workflow: string;
  params: unknown;
  error?: string;
  nodes: NestedNode[];
  /** Nodos totales cuando la lista visible se recorta. */
  totalNodes?: number;
};

export type WorkflowResult = { node: ReturnNode; data: unknown };

export type WorkflowNodeState =
  | { status: "running" | "skipped" }
  | { status: "error"; message: string; trace?: WorkflowTrace }
  | { status: "done"; count?: number; result?: { node: WorkflowNode; data: unknown }; trace?: WorkflowTrace; warning?: string };
