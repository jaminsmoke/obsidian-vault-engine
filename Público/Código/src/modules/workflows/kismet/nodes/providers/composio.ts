import { t } from "../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../definition";
import { familyPalette, typePalette } from "../node-palette";
import type { ProviderDefinition } from "./types";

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

const account: NodeDefinition = {
  type: "account", family: "composio", icon: "user-round", glyph: "account", accent: typePalette.account.accent,
  prefix: "cuenta",
  get title() { return t("wf.node.account.title"); },
  get help() { return t("wf.node.account.help"); },
  size: { width: 280, height: 120 },
  body: () => ["toolkit: github"],
  pure: { cacheable: true },
};

const composioFamily: FamilyDefinition = {
  id: "composio",
  get label() { return t("wf.family.composio"); },
  ...familyPalette.composio,
  nodes: [tool, account],
};

/** Proveedor Composio (P269): acciones de tus apps con una cuenta conectada. */
export const composioProvider: ProviderDefinition = {
  id: "composio",
  get title() { return t("wf.family.composio"); },
  family: composioFamily,
  availability: (host) => host.composioReady
    ? { available: true }
    : { available: false, reason: "wf.provider.needsCatalog" },
};
