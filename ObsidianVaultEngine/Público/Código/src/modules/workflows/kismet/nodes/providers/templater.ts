import { t } from "../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../definition";
import { familyPalette, typePalette } from "../node-palette";
import type { ProviderDefinition } from "./types";

const templater: NodeDefinition = {
  type: "templater", family: "templater", icon: "file-plus", glyph: "templater", accent: typePalette.templater.accent,
  prefix: "plantilla",
  get title() { return t("wf.node.templater.title"); },
  get help() { return t("wf.node.templater.help"); },
  size: { width: 400, height: 220 },
  body: () => ['template: "Plantillas/Nota.md"'],
  defaults: { open: false },
};

const templaterFamily: FamilyDefinition = {
  id: "templater",
  get label() { return t("wf.family.templater"); },
  ...familyPalette.templater,
  nodes: [templater],
};

/** Proveedor Templater (P269): crea notas desde una plantilla. */
export const templaterProvider: ProviderDefinition = {
  id: "templater",
  get title() { return t("wf.family.templater"); },
  family: templaterFamily,
  availability: (host) => host.templater
    ? { available: true }
    : { available: false, reason: "wf.provider.needsTemplater" },
};
