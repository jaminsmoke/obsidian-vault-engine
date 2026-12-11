import { t } from "../../../../../../core/i18n";
import { eventSubtypes } from "./index";
import type { EventKind, EventNode } from "../../types";

/** Subtipos de Evento; se declaran en `families/event`. */
export const eventKinds = eventSubtypes;

export const eventKindList = Object.keys(eventKinds) as EventKind[];

/** Eventos que se disparan sin un clic del usuario. */
export const automaticEventKinds: readonly EventKind[] = ["page-open", "file-open", "file-modify", "interval", "schedule"];

export function isAutomaticEventKind(kind: EventKind): boolean {
  return automaticEventKinds.includes(kind);
}

export function isEventKind(value: string): value is EventKind {
  return (eventKindList as string[]).includes(value);
}

export function describeEvent(node: EventNode) {
  const { title, glyph: icon } = eventKinds[node.event];
  return {
    subtype: title,
    icon,
    legacy: node.legacyStart ? t("wf.event.legacy") : undefined,
  };
}

export function eventSettingsSummary(node: EventNode): string {
  const inputs = Object.keys(node.inputs ?? {});
  const params = inputs.length ? t("wf.summary.eventInputs", { names: inputs.join(", ") }) : undefined;
  return [params, node.workflow].filter(Boolean).join(" · ");
}
