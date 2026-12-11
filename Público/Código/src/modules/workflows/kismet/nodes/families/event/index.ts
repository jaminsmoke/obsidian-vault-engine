import { t } from "../../../../../../core/i18n";
import type { EventSubtypeDefinition, FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";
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
  custom: {
    kind: "custom", icon: "radio", glyph: "radio", accent,
    get title() { return t("wf.event.custom"); },
    get help() { return t("wf.event.customHelp"); },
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
    return [`event: ${kind}`, ...eventSubtypes[kind].body(creation)];
  },
};

export const eventFamily: FamilyDefinition = {
  id: "event",
  get label() { return t("wf.family.event"); },
  ...familyPalette.event,
  nodes: [event],
};
