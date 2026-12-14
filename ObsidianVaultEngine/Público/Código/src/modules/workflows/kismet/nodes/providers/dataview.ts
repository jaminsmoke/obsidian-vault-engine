import { t } from "../../../../../core/i18n";
import { DEFAULT_DATAVIEW_LIMIT } from "../../../../../core/runtime/time/limits";
import type { FamilyDefinition, NodeDefinition } from "../definition";
import { familyPalette, typePalette } from "../node-palette";
import type { ProviderDefinition } from "./types";

const dataview: NodeDefinition = {
  // Puro en la definición (solo lee). isPureNode lo deja en el flujo para no romper
  // los workflows que ya lo encadenan (P263).
  type: "dataview", family: "dataview", icon: "database", glyph: "dataview", accent: typePalette.dataview.accent,
  prefix: "consulta", pure: { cacheable: true },
  get title() { return t("wf.node.dataview.title"); },
  get help() { return t("wf.node.dataview.help"); },
  size: { width: 400, height: 210 },
  body: () => ["query: LIST"],
  defaults: { limit: DEFAULT_DATAVIEW_LIMIT },
};

const dataviewFamily: FamilyDefinition = {
  id: "dataview",
  get label() { return t("wf.family.dataview"); },
  ...familyPalette.dataview,
  nodes: [dataview],
};

/** Proveedor Dataview (P269): consultas DQL con el plugin de Obsidian. */
export const dataviewProvider: ProviderDefinition = {
  id: "dataview",
  get title() { return t("wf.family.dataview"); },
  family: dataviewFamily,
  availability: (host) => host.dataview
    ? { available: true }
    : { available: false, reason: "wf.provider.needsDataview" },
};
