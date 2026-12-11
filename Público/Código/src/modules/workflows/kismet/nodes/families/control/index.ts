import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";

const forEach: NodeDefinition = {
  type: "for", family: "control", icon: "repeat", glyph: "for", accent: typePalette.for.accent, prefix: "recorrer",
  get title() { return t("wf.node.for.title"); },
  get help() { return t("wf.node.for.help"); },
  size: { width: 300, height: 195 },
  body: () => [],
};

const branch: NodeDefinition = {
  type: "if", family: "control", icon: "git-branch", glyph: "if", accent: typePalette.if.accent, prefix: "condicion",
  get title() { return t("wf.node.if.title"); },
  get help() { return t("wf.node.if.help"); },
  size: { width: 300, height: 195 },
  body: () => ["op: exists"],
};

export const controlFamily: FamilyDefinition = {
  id: "control",
  get label() { return t("wf.family.control"); },
  ...familyPalette.control,
  nodes: [forEach, branch],
};
