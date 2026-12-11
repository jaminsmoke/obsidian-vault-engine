import { isRecord } from "../../../../../core/data/guards";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import type { WorkflowGraph } from "../../document/graph";
import { eventSubtypes } from "../../nodes/families/event";
import { parseWorkflowNode } from "../../nodes/parse";
import { formatDuration } from "../../nodes/families/event/schedule";
import type { EventKind } from "../../nodes/types";

/** Configuración YAML del nodo tras aplicar el cambio (`undefined` borra la clave). */
export function applyPatch(raw: Record<string, unknown>, patch: Record<string, unknown>): Record<string, unknown> {
  const next: Record<string, unknown> = { ...raw };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) delete next[key];
    else next[key] = value;
  }
  return next;
}

/**
 * Valida el nodo resultante antes de guardar un campo (P249). Devuelve el
 * mensaje de error para enseñarlo en línea, o `undefined` si es válido.
 */
export function patchProblem(raw: Record<string, unknown>, patch: Record<string, unknown>): string | undefined {
  try {
    parseWorkflowNode(applyPatch(raw, patch));
    return undefined;
  } catch (error) {
    return errorMessage(error);
  }
}

/** Patch que deja la configuración igual a `next`: lo que falta se borra. */
export function replacementPatch(raw: Record<string, unknown>, next: Record<string, unknown>): Record<string, unknown> {
  const patch: Record<string, unknown> = { ...next };
  for (const key of Object.keys(raw)) if (!(key in next)) patch[key] = undefined;
  return patch;
}

/** Problema al renombrar un nodo: vacío, mal formado o ya usado en el workflow. */
export function nodeIdProblem(taken: Iterable<string>, current: string, next: string): string | undefined {
  const id = next.trim();
  if (id === current) return undefined;
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id)) return t("wfe.nodeIdInvalid");
  for (const other of taken) if (other === id) return t("wf.details.idTaken", { id });
  return undefined;
}

/** Texto de una duración tal como está en el YAML (`3s`), o formateada si era un número. */
export function durationText(raw: unknown, ms: number | undefined): string {
  if (typeof raw === "string") return raw;
  return ms === undefined ? "" : formatDuration(ms);
}

/** Lee el YAML como objeto; si no lo es, lanza el error indicado. */
export function yamlObject(source: string, parse: (source: string) => unknown, message: string): Record<string, unknown> | undefined {
  const text = source.trim();
  if (!text) return undefined;
  const value = parse(text);
  if (value === undefined || value === null) return undefined;
  if (!isRecord(value)) throw new Error(message);
  return value;
}

/**
 * Evento desde el que se ejecuta un nodo: él mismo si es un evento, o el
 * primero que llega a él siguiendo el flujo hacia atrás (P249).
 */
export function eventReaching(graph: WorkflowGraph, id: string): string | undefined {
  if (graph.nodes.get(id)?.type === "event") return id;
  const incoming = new Map<string, string[]>();
  for (const edges of graph.outgoing.values()) {
    for (const edge of edges) incoming.set(edge.to, [...(incoming.get(edge.to) ?? []), edge.from]);
  }
  const seen = new Set([id]);
  const queue = [id];
  while (queue.length) {
    const current = queue.shift() as string;
    for (const from of incoming.get(current) ?? []) {
      if (seen.has(from)) continue;
      if (graph.nodes.get(from)?.type === "event") return from;
      seen.add(from);
      queue.push(from);
    }
  }
  return undefined;
}

const subtypeKeys: Record<string, (kind: EventKind) => boolean> = {
  name: (kind) => kind === "custom",
  match: (kind) => kind === "file-open" || kind === "file-modify",
  debounce: (kind) => kind === "file-modify",
  every: (kind) => kind === "interval",
  time: (kind) => kind === "schedule",
  days: (kind) => kind === "schedule",
};

/**
 * Cambio de subtipo de Evento: quita los campos que el nuevo subtipo no usa y
 * añade los iniciales que le faltan (los mismos que al crear el nodo).
 */
export function eventKindPatch(
  raw: Record<string, unknown>, id: string, kind: EventKind, parse: (source: string) => unknown,
): Record<string, unknown> {
  const patch: Record<string, unknown> = { event: kind };
  if (raw.type === "start") patch.type = "event";
  for (const [key, used] of Object.entries(subtypeKeys)) if (!used(kind) && key in raw) patch[key] = undefined;
  const lines = eventSubtypes[kind].body({ id });
  const initial = lines.length ? parse(lines.join("\n")) : undefined;
  if (isRecord(initial)) {
    for (const [key, value] of Object.entries(initial)) if (raw[key] === undefined) patch[key] = value;
  }
  return patch;
}
