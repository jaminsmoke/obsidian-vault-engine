import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowGraph } from "../document/graph";
import { subscriptionsRecord, type WorkflowSubscription } from "../document/subscriptions";
import type { EventNode } from "../nodes/types";
import { detailInfo } from "./ui/row";
import { el } from "./ui/dom";
import { detailSection } from "./ui/section";
import type { SectionMemory } from "./ui/state";
import { eventTrigger } from "./workflow-summary";

type Lockable = { setDisabled(disabled: boolean): void };

/** Eventos antiguos que la suscripción puede sustituir (P266). */
const LEGACY_KINDS = ["page-open", "file-open", "file-modify"] as const;

function legacySubscription(node: EventNode): WorkflowSubscription | undefined {
  if (!node.match) return undefined;
  if (!(LEGACY_KINDS as readonly string[]).includes(node.event)) return undefined;
  return {
    event: node.event as WorkflowSubscription["event"],
    reference: { kind: "match", value: node.match },
    action: { kind: "run", event: node.id },
  };
}

/** Texto de la acción: ejecuta el workflow o lanza un evento custom. */
function actionText(subscription: WorkflowSubscription): string {
  return subscription.action.kind === "custom"
    ? t("wf.details.subscriptionCustom", { name: subscription.action.name })
    : t("wf.details.subscriptionRun");
}

/**
 * Sección «Suscripciones» (P266): lista de solo lectura de lo que reacciona a
 * eventos del Vault y botón para migrar cada evento antiguo (`page-open`,
 * `file-open`, `file-modify`) a una suscripción equivalente. Nada se migra
 * solo: los workflows existentes siguen funcionando tal cual.
 */
export function renderSubscriptions(
  parent: HTMLElement, events: readonly EventNode[], graph: WorkflowGraph, memory: SectionMemory,
  save: (subscriptions: unknown[]) => Promise<void>,
): Lockable[] {
  const current = graph.subscriptions ?? [];
  const legacy = events.map((node) => ({ node, subscription: legacySubscription(node) }))
    .filter((entry): entry is { node: EventNode; subscription: WorkflowSubscription } => entry.subscription !== undefined);
  const section = detailSection(parent, {
    key: "workflow:subscriptions",
    title: t("wf.details.section.subscriptions"),
    count: current.length,
    open: current.length > 0,
    memory,
  });
  for (const [position, subscription] of current.entries()) {
    detailInfo(section.body, {
      key: `workflow:subs:${position}`,
      label: t(`wf.subs.event.${subscription.event}`),
      text: [t(`wf.subs.reference.${subscription.reference.kind}`, { value: subscription.reference.value }), actionText(subscription)].join(" · "),
    });
  }
  if (!current.length) {
    detailInfo(section.body, {
      key: "workflow:subs:empty",
      label: t("wf.details.section.subscriptions"),
      text: t("wf.details.noSubscriptions"),
      help: t("wf.details.subscriptionsHelp"),
    });
  }

  for (const { node, subscription } of legacy) {
    const row = detailInfo(section.body, {
      key: `workflow:subs:legacy:${node.id}`,
      label: node.label ?? node.id,
      text: eventTrigger(node),
      help: t("wf.details.legacySubscription"),
    });
    const button = el(row.value, "button", {
      cls: "ve-details-row-link", text: t("wf.details.migrateSubscription"), attr: { type: "button" },
    });
    button.addEventListener("click", () => {
      row.setError();
      button.disabled = true;
      void save(subscriptionsRecord([...current, subscription])).catch((failure: unknown) => {
        button.disabled = false;
        row.setError(errorMessage(failure));
      });
    });
  }
  return [];
}
