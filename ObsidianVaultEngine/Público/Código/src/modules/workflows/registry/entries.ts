import { isRecord } from "../../../core/data/guards";
import { isInvalidWorkflowGraphError, parseWorkflowDocument } from "../kismet/document/format";
import { workflowSource } from "../kismet/document/graph";
import {
  parseWorkflowSubscriptions,
  type SubscriptionAction, type SubscriptionEvent, type SubscriptionReference, type WorkflowSubscriptions,
} from "../kismet/document/subscriptions";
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

/**
 * Suscripción de un workflow (P266): evento del Vault, referencia y acción. No
 * es un evento del grafo: la acción `run` necesita el evento que ejecuta, que se
 * resuelve aquí (`eventId`), y la `custom` lanza el evento por nombre.
 */
export type SubscriptionEntry = {
  path: string;
  /** Posición en la lista del documento (1 en adelante). */
  index: number;
  event: SubscriptionEvent;
  reference: SubscriptionReference;
  action: SubscriptionAction;
  /** Evento del grafo que ejecuta la acción `run`; vacío si no se pudo elegir. */
  eventId?: string;
  /** Id de workflow de ese evento. */
  workflow?: string;
};

export type DocumentScan = {
  entries: WorkflowEntry[];
  subscriptions: SubscriptionEntry[];
};

type ScannedEvent = { id: string; workflow?: string };

/**
 * Elige el evento que ejecuta una acción `run`: el nombrado, o el único del
 * workflow. Con varios eventos y sin nombre, la suscripción no dispara y el
 * panel Details lo avisa.
 */
function pickEvent(named: string | undefined, events: readonly ScannedEvent[]): ScannedEvent | undefined {
  if (named) return events.find((event) => event.id === named);
  return events.length === 1 ? events[0] : undefined;
}

/**
 * Eventos y suscripciones de un `.workflow` en una sola pasada (P266). Un nodo
 * a medio editar no debe ocultar eventos ni suscripciones válidas de otros
 * archivos, así que los errores de tarjeta se ignoran uno a uno.
 */
export function extractDocumentEntries(
  path: string, raw: string, parseYaml: (source: string) => unknown,
): DocumentScan {
  let nodes: unknown[];
  let subscriptionsRaw: unknown;
  try {
    const document = parseWorkflowDocument(raw);
    nodes = document.nodes;
    subscriptionsRaw = document.subscriptions;
  } catch (error) {
    if (error instanceof SyntaxError || isInvalidWorkflowGraphError(error)) return { entries: [], subscriptions: [] };
    throw error;
  }
  const entries: WorkflowEntry[] = [];
  const events: ScannedEvent[] = [];
  for (const card of nodes) {
    if (!isRecord(card) || card.type !== "text" || typeof card.id !== "string" || typeof card.text !== "string") continue;
    try {
      const source = workflowSource(card.text);
      if (source === undefined) continue;
      const config = parseYaml(source);
      if (!isRecord(config) || (config.type !== "event" && config.type !== "start")) continue;
      const node = parseWorkflowNode(config);
      if (node.type !== "event") continue;
      events.push(node.workflow ? { id: node.id, workflow: node.workflow } : { id: node.id });
      if (!node.workflow) continue;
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
    } catch {
      // Un nodo a medio editar no debe ocultar eventos válidos de otros archivos.
    }
  }
  return { entries, subscriptions: readSubscriptions(path, subscriptionsRaw, events) };
}

function readSubscriptions(
  path: string, raw: unknown, events: readonly ScannedEvent[],
): SubscriptionEntry[] {
  let subscriptions: WorkflowSubscriptions;
  try {
    subscriptions = parseWorkflowSubscriptions(raw);
  } catch {
    // Una lista a medio editar se ignora: el panel Details muestra el error.
    return [];
  }
  return subscriptions.map((subscription, position) => {
    const target = subscription.action.kind === "run" ? pickEvent(subscription.action.event, events) : undefined;
    return {
      path,
      index: position + 1,
      event: subscription.event,
      reference: subscription.reference,
      action: subscription.action,
      eventId: target?.id,
      workflow: target?.workflow,
    };
  });
}

export function extractWorkflowEntries(path: string, raw: string, parseYaml: (source: string) => unknown): WorkflowEntry[] {
  return extractDocumentEntries(path, raw, parseYaml).entries;
}
