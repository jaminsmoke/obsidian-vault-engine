import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";
import { DEFAULT_DELAY_MS, MAX_DELAY_MS } from "./parse";

/** `for`: las tarjetas nuevas son `ForEach` explícito (P260); sin `mode` sigue el modo lote. */
const forEach: NodeDefinition = {
  type: "for", family: "control", icon: "repeat", glyph: "for", accent: typePalette.for.accent, prefix: "recorrer",
  get title() { return t("wf.node.for.title"); },
  get help() { return t("wf.node.for.help"); },
  size: { width: 300, height: 195 },
  body: () => ["mode: each"],
};

const branch: NodeDefinition = {
  type: "if", family: "control", icon: "git-branch", glyph: "if", accent: typePalette.if.accent, prefix: "condicion",
  get title() { return t("wf.node.if.title"); },
  get help() { return t("wf.node.if.help"); },
  size: { width: 300, height: 195 },
  body: () => ["op: exists"],
};

const switchNode: NodeDefinition = {
  type: "switch", family: "control", icon: "split", glyph: "switch", accent: typePalette.switch.accent, prefix: "segun",
  get title() { return t("wf.node.switch.title"); },
  get help() { return t("wf.node.switch.help"); },
  size: { width: 300, height: 195 },
  body: () => ["cases: [a, b]"],
};

const sequence: NodeDefinition = {
  type: "sequence", family: "control", icon: "list-ordered", glyph: "sequence", accent: typePalette.sequence.accent, prefix: "secuencia",
  get title() { return t("wf.node.sequence.title"); },
  get help() { return t("wf.node.sequence.help"); },
  size: { width: 260, height: 160 },
  body: () => ["count: 2"],
  defaults: { count: 2 },
};

const delay: NodeDefinition = {
  type: "delay", family: "control", icon: "hourglass", glyph: "delay", accent: typePalette.delay.accent, prefix: "esperar",
  get title() { return t("wf.node.delay.title"); },
  get help() { return t("wf.node.delay.help", { max: MAX_DELAY_MS }); },
  size: { width: 260, height: 160 },
  body: () => [`ms: ${DEFAULT_DELAY_MS}`],
  defaults: { ms: DEFAULT_DELAY_MS },
};

const breakNode: NodeDefinition = {
  type: "break", family: "control", icon: "square-x", glyph: "break", accent: typePalette.break.accent, prefix: "salir",
  get title() { return t("wf.node.break.title"); },
  get help() { return t("wf.node.break.help"); },
  size: { width: 220, height: 120 },
  body: () => [],
};

const continueNode: NodeDefinition = {
  type: "continue", family: "control", icon: "skip-forward", glyph: "continue", accent: typePalette.continue.accent, prefix: "siguiente",
  get title() { return t("wf.node.continue.title"); },
  get help() { return t("wf.node.continue.help"); },
  size: { width: 220, height: 120 },
  body: () => [],
};

const tryNode: NodeDefinition = {
  type: "try", family: "control", icon: "shield-alert", glyph: "try", accent: typePalette.try.accent, prefix: "intentar",
  get title() { return t("wf.node.try.title"); },
  get help() { return t("wf.node.try.help"); },
  size: { width: 280, height: 180 },
  body: () => [],
};

export const controlFamily: FamilyDefinition = {
  id: "control",
  get label() { return t("wf.family.control"); },
  ...familyPalette.control,
  nodes: [forEach, branch, switchNode, sequence, delay, breakNode, continueNode, tryNode],
};
