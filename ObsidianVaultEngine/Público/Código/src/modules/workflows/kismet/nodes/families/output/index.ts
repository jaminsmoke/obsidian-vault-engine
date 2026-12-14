import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";

const print: NodeDefinition = {
  type: "print", family: "output", icon: "list-tree", glyph: "print", accent: typePalette.print.accent,
  prefix: "resultado",
  get title() { return t("wf.node.print.title"); },
  get help() { return t("wf.node.print.help"); },
  size: { width: 420, height: 340 },
  body: () => ["format: auto"],
  defaults: { format: "auto" },
};

const output: NodeDefinition = {
  type: "return", family: "output", icon: "log-out", glyph: "return", accent: typePalette.return.accent,
  prefix: "salida",
  get title() { return t("wf.node.return.title"); },
  get help() { return t("wf.node.return.help"); },
  size: { width: 310, height: 190 },
  body: ({ id }) => [`name: ${id}`],
};

/** `Notice` (P267): aviso de Obsidian; en disparos automáticos no muestra nada. */
const notice: NodeDefinition = {
  type: "notice", family: "output", icon: "bell", glyph: "notice", accent: typePalette.notice.accent,
  prefix: "aviso",
  get title() { return t("wf.node.notice.title"); },
  get help() { return t("wf.node.notice.help"); },
  size: { width: 320, height: 170 },
  body: () => [],
};

/** Nodo genérico de un proveedor (P272): el tipo y los campos los pone el proveedor. */
export const providerNode: NodeDefinition = {
  type: "provider", family: "output", icon: "plug", glyph: "notice", accent: typePalette.notice.accent,
  prefix: "proveedor", hidden: true,
  get title() { return t("wf.node.provider.title"); },
  get help() { return t("wf.node.provider.help"); },
  size: { width: 340, height: 190 },
  body: ({ id }) => [`provider: ${id}`, "op: "],
};

export const outputFamily: FamilyDefinition = {
  id: "output",
  get label() { return t("wf.family.output"); },
  ...familyPalette.output,
  nodes: [print, output, notice],
};
