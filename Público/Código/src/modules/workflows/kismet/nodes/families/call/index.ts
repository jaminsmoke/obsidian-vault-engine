import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";

const tool: NodeDefinition = {
  type: "tool", family: "call", icon: "plug", glyph: "tool", accent: typePalette.tool.accent, prefix: "herramienta",
  get title() { return t("wf.node.tool.title"); },
  get help() { return t("wf.node.tool.help"); },
  size: { width: 350, height: 195 },
  body: ({ tool }) => {
    if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool.slug)) throw new Error(t("wf.chooseTool"));
    return [`tool: ${tool.slug}`, `label: ${JSON.stringify(tool.name || tool.slug)}`, "args: {}"];
  },
};

const dataview: NodeDefinition = {
  type: "dataview", family: "call", icon: "database", glyph: "dataview", accent: typePalette.dataview.accent,
  prefix: "consulta",
  get title() { return t("wf.node.dataview.title"); },
  get help() { return t("wf.node.dataview.help"); },
  size: { width: 400, height: 210 },
  body: () => ["query: LIST"],
};

const templater: NodeDefinition = {
  type: "templater", family: "call", icon: "file-plus", glyph: "templater", accent: typePalette.templater.accent,
  prefix: "plantilla",
  get title() { return t("wf.node.templater.title"); },
  get help() { return t("wf.node.templater.help"); },
  size: { width: 400, height: 220 },
  body: () => ['template: "Plantillas/Nota.md"'],
};

const call: NodeDefinition = {
  type: "call", family: "call", icon: "workflow", glyph: "call", accent: typePalette.call.accent, prefix: "llamar",
  get title() { return t("wf.node.call.title"); },
  get help() { return t("wf.node.call.help"); },
  size: { width: 340, height: 200 },
  body: ({ workflow }) => {
    if (!workflow) throw new Error(t("wf.chooseWorkflow"));
    return [`workflow: ${workflow}`, "with: {}"];
  },
};

export const callFamily: FamilyDefinition = {
  id: "call",
  get label() { return t("wf.family.call"); },
  ...familyPalette.call,
  nodes: [tool, dataview, templater, call],
};
