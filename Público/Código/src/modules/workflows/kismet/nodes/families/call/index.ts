import { t } from "../../../../../../core/i18n";
import { DEFAULT_DATAVIEW_LIMIT } from "../../../../../../core/runtime/time/limits";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";

const tool: NodeDefinition = {
  type: "tool", family: "composio", icon: "plug", glyph: "tool", accent: typePalette.tool.accent, prefix: "herramienta",
  get title() { return t("wf.node.tool.title"); },
  get help() { return t("wf.node.tool.help"); },
  size: { width: 350, height: 195 },
  body: ({ tool }) => {
    if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool.slug)) throw new Error(t("wf.chooseTool"));
    return [`tool: ${tool.slug}`, `label: ${JSON.stringify(tool.name || tool.slug)}`, "args: {}"];
  },
  defaults: { "paginate.pageSize": 100, "paginate.maxPages": 20 },
};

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

const templater: NodeDefinition = {
  type: "templater", family: "templater", icon: "file-plus", glyph: "templater", accent: typePalette.templater.accent,
  prefix: "plantilla",
  get title() { return t("wf.node.templater.title"); },
  get help() { return t("wf.node.templater.help"); },
  size: { width: 400, height: 220 },
  body: () => ['template: "Plantillas/Nota.md"'],
  defaults: { open: false },
};

const call: NodeDefinition = {
  type: "call", family: "vault", icon: "workflow", glyph: "call", accent: typePalette.call.accent, prefix: "llamar",
  get title() { return t("wf.node.call.title"); },
  get help() { return t("wf.node.call.help"); },
  size: { width: 340, height: 200 },
  body: ({ workflow }) => {
    if (!workflow) throw new Error(t("wf.chooseWorkflow"));
    return [`workflow: ${workflow}`, "with: {}"];
  },
};

/** Ejecutar workflow vive en Vault; se declara aquí porque comparte el parser de Llamada. */
export const callNode = call;

const account: NodeDefinition = {
  type: "account", family: "composio", icon: "user-round", glyph: "account", accent: typePalette.account.accent,
  prefix: "cuenta",
  get title() { return t("wf.node.account.title"); },
  get help() { return t("wf.node.account.help"); },
  size: { width: 280, height: 120 },
  body: () => ["toolkit: github"],
  pure: { cacheable: true },
};

export const composioFamily: FamilyDefinition = {
  id: "composio",
  get label() { return t("wf.family.composio"); },
  ...familyPalette.composio,
  nodes: [tool, account],
};

export const dataviewFamily: FamilyDefinition = {
  id: "dataview",
  get label() { return t("wf.family.dataview"); },
  ...familyPalette.dataview,
  nodes: [dataview],
};

export const templaterFamily: FamilyDefinition = {
  id: "templater",
  get label() { return t("wf.family.templater"); },
  ...familyPalette.templater,
  nodes: [templater],
};
