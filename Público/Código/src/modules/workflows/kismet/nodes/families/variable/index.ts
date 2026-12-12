import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";

const set: NodeDefinition = {
  type: "set", family: "variable", icon: "variable", glyph: "set", accent: typePalette.set.accent, prefix: "variable",
  get title() { return t("wf.node.set.title"); },
  get help() { return t("wf.node.set.help"); },
  size: { width: 300, height: 190 },
  body: () => ["name: valor", "value: null"],
};

/** `Get Variable` (P257): nodo puro, sin flujo; se recalcula en cada lectura porque `set` lo cambia. */
const get: NodeDefinition = {
  type: "get", family: "variable", icon: "variable", glyph: "get", accent: typePalette.get.accent, prefix: "leer",
  get title() { return t("wf.node.get.title"); },
  get help() { return t("wf.node.get.help"); },
  size: { width: 240, height: 120 },
  body: () => ["name: valor"],
  pure: { cacheable: false },
};

export const variableFamily: FamilyDefinition = {
  id: "variable",
  get label() { return t("wf.family.variable"); },
  ...familyPalette.variable,
  nodes: [set, get],
};
