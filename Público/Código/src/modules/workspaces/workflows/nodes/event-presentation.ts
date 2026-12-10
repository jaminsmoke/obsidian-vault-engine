import { t } from "../../../../core/i18n";
import type { EventKind, EventNode } from "./types";

type EventPresentation = { title: string; help: string; icon: string };

export const eventKinds: Record<EventKind, EventPresentation> = {
  manual: {
    get title() { return t("wf.event.manual"); },
    get help() { return t("wf.event.manualHelp"); },
    icon: "zap",
  },
  "page-open": {
    get title() { return t("wf.event.pageOpen"); },
    get help() { return t("wf.event.pageOpenHelp"); },
    icon: "file-clock",
  },
  "file-open": {
    get title() { return t("wf.event.fileOpen"); },
    get help() { return t("wf.event.fileOpenHelp"); },
    icon: "file-input",
  },
  custom: {
    get title() { return t("wf.event.custom"); },
    get help() { return t("wf.event.customHelp"); },
    icon: "radio",
  },
};

export const eventKindList = Object.keys(eventKinds) as EventKind[];

export function describeEvent(node: EventNode) {
  const { title, icon } = eventKinds[node.event];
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
