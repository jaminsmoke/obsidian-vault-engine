import { t } from "../../../../../core/i18n";
import type { ProviderDefinition } from "./types";

/** Composio: necesita clave válida y catálogo cargado para ofrecer acciones. */
export const composioProvider: ProviderDefinition = {
  id: "composio",
  get title() { return t("wf.family.composio"); },
  nodes: ["tool", "account"],
  availability: (host) => host.composioReady
    ? { available: true }
    : { available: false, reason: "wf.provider.needsCatalog" },
};

/** Dataview: consultas DQL con el plugin de Obsidian. */
export const dataviewProvider: ProviderDefinition = {
  id: "dataview",
  get title() { return t("wf.family.dataview"); },
  nodes: ["dataview"],
  availability: (host) => host.dataview
    ? { available: true }
    : { available: false, reason: "wf.provider.needsDataview" },
};

/** Templater: crea notas desde una plantilla. */
export const templaterProvider: ProviderDefinition = {
  id: "templater",
  get title() { return t("wf.family.templater"); },
  nodes: ["templater"],
  availability: (host) => host.templater
    ? { available: true }
    : { available: false, reason: "wf.provider.needsTemplater" },
};
