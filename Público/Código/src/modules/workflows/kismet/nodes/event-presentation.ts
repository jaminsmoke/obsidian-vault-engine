import { t } from "../../../../core/i18n";
import { eventSubtypes } from "./families/event";
import type { EventKind, EventNode } from "./types";

/** Subtipos de Evento; se declaran en `families/event`. */
export const eventKinds = eventSubtypes;

export const eventKindList = Object.keys(eventKinds) as EventKind[];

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
