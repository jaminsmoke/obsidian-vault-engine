import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";

/**
 * Suscripciones del workflow (P266): reacciones a lo que pasa en el Vault,
 * ligadas a una referencia. Se declaran en el panel Details y se guardan en el
 * propio `.workflow`, en el campo de primer nivel `subscriptions`:
 * `{ "subscriptions": [{ "event": "file-modify", "reference": { "kind": "folder", "value": "Notas" }, "action": { "kind": "run" } }] }`.
 */
const SUBSCRIPTION_EVENTS = [
  "file-create", "file-modify", "file-delete", "file-rename", "file-open", "page-open",
] as const;
export type SubscriptionEvent = (typeof SUBSCRIPTION_EVENTS)[number];

/** Cómo se elige el archivo afectado. */
const REFERENCE_KINDS = ["file", "folder", "zone", "match"] as const;
type ReferenceKind = (typeof REFERENCE_KINDS)[number];

const SUBSCRIPTION_ZONES = ["Privado", "Público"] as const;

export const SUBSCRIPTIONS_MAX = 32;

const CUSTOM_NAME = /^[a-z][a-z0-9._-]*$/;

export type SubscriptionReference = { kind: ReferenceKind; value: string };

/** Ejecuta el workflow, o lanza un `Custom Event` por nombre. */
export type SubscriptionAction =
  | { kind: "run"; event?: string }
  | { kind: "custom"; name: string };

export type WorkflowSubscription = {
  event: SubscriptionEvent;
  reference: SubscriptionReference;
  action: SubscriptionAction;
};

export type WorkflowSubscriptions = readonly WorkflowSubscription[];

function isSubscriptionEvent(value: string): value is SubscriptionEvent {
  return (SUBSCRIPTION_EVENTS as readonly string[]).includes(value);
}

function isReferenceKind(value: string): value is ReferenceKind {
  return (REFERENCE_KINDS as readonly string[]).includes(value);
}

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

function parseReference(raw: unknown, index: number): SubscriptionReference {
  if (!isRecord(raw)) throw new Error(t("wfe.subs.reference", { index }));
  const kind = text(raw.kind);
  if (!isReferenceKind(kind)) throw new Error(t("wfe.subs.reference", { index }));
  const value = text(raw.value).replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "");
  if (!value) throw new Error(t("wfe.subs.value", { index }));
  if (kind === "zone" && !SUBSCRIPTION_ZONES.some((zone) => zone.toLowerCase() === value.toLowerCase())) {
    throw new Error(t("wfe.subs.zone", { index }));
  }
  return { kind, value };
}

function parseAction(raw: unknown, index: number): SubscriptionAction {
  if (!isRecord(raw)) throw new Error(t("wfe.subs.action", { index }));
  const kind = text(raw.kind);
  if (kind === "run") {
    const event = text(raw.event);
    return event ? { kind: "run", event } : { kind: "run" };
  }
  if (kind === "custom") {
    const name = text(raw.name);
    if (!CUSTOM_NAME.test(name) || name.length > 64) throw new Error(t("wfe.subs.customName", { index }));
    return { kind: "custom", name };
  }
  throw new Error(t("wfe.subs.action", { index }));
}

/** Lee `subscriptions` del documento; lanza con un mensaje claro si algo no encaja. */
export function parseWorkflowSubscriptions(raw: unknown): WorkflowSubscriptions {
  if (raw === undefined) return [];
  if (!Array.isArray(raw)) throw new Error(t("wfe.subs.notArray"));
  if (raw.length > SUBSCRIPTIONS_MAX) throw new Error(t("wfe.subs.max", { max: SUBSCRIPTIONS_MAX }));
  const seen = new Set<string>();
  const subscriptions: WorkflowSubscription[] = [];
  raw.forEach((entry, position) => {
    const index = position + 1;
    if (!isRecord(entry)) throw new Error(t("wfe.subs.entry", { index }));
    const event = text(entry.event);
    if (!isSubscriptionEvent(event)) throw new Error(t("wfe.subs.event", { index }));
    const reference = parseReference(entry.reference, index);
    const action = parseAction(entry.action, index);
    const key = JSON.stringify([event, reference.kind, reference.value.toLowerCase(), action]);
    if (seen.has(key)) throw new Error(t("wfe.subs.duplicated", { index }));
    seen.add(key);
    subscriptions.push({ event, reference, action });
  });
  return subscriptions;
}

/** Forma serializable, sin claves vacías. */
export function subscriptionsRecord(subscriptions: WorkflowSubscriptions): unknown[] {
  return subscriptions.map(({ event, reference, action }) => ({
    event,
    reference: { kind: reference.kind, value: reference.value },
    action: action.kind === "custom"
      ? { kind: "custom", name: action.name }
      : action.event ? { kind: "run", event: action.event } : { kind: "run" },
  }));
}

/** Texto de una fila de la sección «Suscripciones»: evento y a qué reacciona. */
export function subscriptionSummary(subscription: WorkflowSubscription): string {
  const where = t(`wf.subs.reference.${subscription.reference.kind}`, { value: subscription.reference.value });
  return `${t(`wf.subs.event.${subscription.event}`)} · ${where}`;
}
