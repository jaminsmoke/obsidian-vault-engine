import { isRecord } from "../../../../core/data/guards";
import { eventKinds } from "./families/event/presentation";
import { nodeLibrary } from "./library";
import type { WorkflowNode } from "./types";

/**
 * Valores por defecto de un nodo (P248): los del tipo y, en Evento, los de
 * su subtipo. Alimentan el `↩` del panel Details.
 */
export function nodeDefaults(node: WorkflowNode): Readonly<Record<string, unknown>> {
  const own = nodeLibrary[node.type].defaults ?? {};
  if (node.type !== "event") return own;
  return { ...own, ...eventKinds[node.event].defaults };
}

export function defaultValue(node: WorkflowNode, key: string): unknown {
  return nodeDefaults(node)[key];
}

/**
 * Patch para fijar un campo. `undefined` borra la clave del YAML. Las claves
 * con punto (`paginate.pageSize`) reescriben solo ese campo del objeto padre.
 */
export function patchForKey(node: object, key: string, value: unknown): Record<string, unknown> {
  const dot = key.indexOf(".");
  if (dot < 0) return { [key]: value };
  const parent = key.slice(0, dot);
  const child = key.slice(dot + 1);
  const current = (node as unknown as Record<string, unknown>)[parent];
  const next: Record<string, unknown> = { ...(isRecord(current) ? current : {}), [child]: value };
  if (value === undefined) delete next[child];
  return { [parent]: next };
}

/** Patch de `↩`: vuelve al valor por defecto, o vacía el campo si no tiene. */
export function resetPatch(node: WorkflowNode, key: string): Record<string, unknown> {
  return patchForKey(node, key, defaultValue(node, key));
}
