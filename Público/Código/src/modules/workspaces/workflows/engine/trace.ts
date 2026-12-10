import type { WorkflowPort } from "../document/graph";
import type { WorkflowNode } from "../nodes/types";

/** Límites de lo que se guarda de una ejecución en memoria. */
export const previewLimits = { items: 20, depth: 4, chars: 4000 };

const secretNames = ["token", "secret", "password", "authorization", "apikey"];
const hidden = "••••";

export type Preview = { value: unknown; truncated: boolean };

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

export type NestedNode = {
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

/** Nodos que muestra el inspector por cada flujo llamado. */
export const maxNestedNodes = 40;

/** Recorta los nodos visibles de una traza anidada y conserva el total para avisar. */
export function trimNestedNodes<T>(nodes: T[]): { nodes: T[]; totalNodes?: number } {
  if (nodes.length <= maxNestedNodes) return { nodes };
  return { nodes: nodes.slice(0, maxNestedNodes), totalNodes: nodes.length };
}

/** Fallo de un flujo llamado que conserva lo que alcanzó a ejecutar. */
export class NestedCallError extends Error {
  constructor(message: string, readonly trace: NestedTrace) {
    super(message);
    this.name = "NestedCallError";
  }
}

function isSecret(name: string): boolean {
  const key = name.toLowerCase().replace(/[^a-z]/g, "");
  return secretNames.some((secret) => key === secret || key.endsWith(secret));
}

function cut(value: unknown, depth: number, state: { truncated: boolean }): unknown {
  if (typeof value === "string") {
    if (value.length <= 400) return value;
    state.truncated = true;
    return `${value.slice(0, 400)}…`;
  }
  if (typeof value !== "object" || value === null) return value;
  if (Array.isArray(value)) {
    if (depth >= previewLimits.depth) {
      state.truncated = true;
      return "[…]";
    }
    const rows = value.slice(0, previewLimits.items).map((item) => cut(item, depth + 1, state));
    if (value.length > previewLimits.items) state.truncated = true;
    return rows;
  }
  if (depth >= previewLimits.depth) {
    state.truncated = true;
    return "{…}";
  }
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    out[key] = isSecret(key) ? hidden : cut(item, depth + 1, state);
  }
  return out;
}

/**
 * Vista previa de un dato para el inspector: recorta listas, profundidad y tamaño,
 * y sustituye por `••••` cualquier valor cuya clave huela a credencial.
 */
export function preview(data: unknown): Preview {
  const state = { truncated: false };
  const value = cut(data, 0, state);
  let text: string;
  try {
    text = JSON.stringify(value) ?? "";
  } catch {
    return { value: String(data), truncated: true };
  }
  if (text.length > previewLimits.chars) {
    return { value: `${text.slice(0, previewLimits.chars)}…`, truncated: true };
  }
  return { value, truncated: state.truncated };
}
