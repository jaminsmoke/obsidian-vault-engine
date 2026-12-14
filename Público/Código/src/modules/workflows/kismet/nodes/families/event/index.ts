import { t } from "../../../../../../core/i18n";
import type { EventSubtypeDefinition, FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";
import { DEBOUNCE_DEFAULT_MS, formatDuration, INTERVAL_DEFAULT_MS } from "./schedule";
import type { EventKind } from "../../types";

const accent = typePalette.event.accent;

/** Subtipos de Evento: cada uno con título, ayuda, icono y YAML inicial. */
export const eventSubtypes: Record<EventKind, EventSubtypeDefinition> = {
  manual: {
    kind: "manual", icon: "zap", glyph: "zap", accent,
    get title() { return t("wf.event.manual"); },
    get help() { return t("wf.event.manualHelp"); },
    body: () => [],
  },
  "page-open": {
    kind: "page-open", icon: "file-clock", glyph: "file-clock", accent,
    get title() { return t("wf.event.pageOpen"); },
    get help() { return t("wf.event.pageOpenHelp"); },
    body: () => [],
  },
  "file-open": {
    kind: "file-open", icon: "file-input", glyph: "file-input", accent,
    get title() { return t("wf.event.fileOpen"); },
    get help() { return t("wf.event.fileOpenHelp"); },
    body: () => ['match: "Notas/**"'],
  },
  "file-modify": {
    kind: "file-modify", icon: "file-pen", glyph: "file-pen", accent,
    get title() { return t("wf.event.fileModify"); },
    get help() { return t("wf.event.fileModifyHelp"); },
    body: () => ['match: "Notas/**"', `debounce: ${formatDuration(DEBOUNCE_DEFAULT_MS)}`],
    defaults: { debounce: formatDuration(DEBOUNCE_DEFAULT_MS) },
  },
  interval: {
    kind: "interval", icon: "timer", glyph: "timer", accent,
    get title() { return t("wf.event.interval"); },
    get help() { return t("wf.event.intervalHelp"); },
    body: () => [`every: ${formatDuration(INTERVAL_DEFAULT_MS)}`],
    defaults: { every: formatDuration(INTERVAL_DEFAULT_MS) },
  },
  schedule: {
    kind: "schedule", icon: "calendar-clock", glyph: "calendar-clock", accent,
    get title() { return t("wf.event.schedule"); },
    get help() { return t("wf.event.scheduleHelp"); },
    body: () => ['time: "09:00"'],
    defaults: { time: "09:00" },
  },
  custom: {
    kind: "custom", icon: "radio", glyph: "radio", accent,
    get title() { return t("wf.event.custom"); },
    get help() { return t("wf.event.customHelp"); },
    body: ({ id }) => [`name: ${id.toLowerCase()}`],
  },
  command: {
    kind: "command", icon: "terminal", glyph: "terminal", accent,
    get title() { return t("wf.event.command"); },
    get help() { return t("wf.event.commandHelp"); },
    body: ({ id }) => [`name: ${id.toLowerCase()}`],
  },
};

const event: NodeDefinition = {
  type: "event", family: "event", icon: "zap", glyph: "zap", accent, prefix: "evento",
  get title() { return t("wf.node.event.title"); },
  get help() { return t("wf.node.event.help"); },
  size: { width: 280, height: 190 },
  body: (creation) => {
    const kind = creation.eventKind ?? "manual";
    const workflow = creation.workflow ? [`workflow: ${creation.workflow}`] : [];
    return [`event: ${kind}`, ...eventSubtypes[kind].body(creation), ...workflow];
  },
};

export const eventFamily: FamilyDefinition = {
  id: "event",
  get label() { return t("wf.family.event"); },
  ...familyPalette.event,
  nodes: [event],
};
