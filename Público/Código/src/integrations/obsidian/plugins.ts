import type { MessageKey } from "../../core/i18n";

export type RecommendedPluginId =
  | "editing-toolbar"
  | "dataview"
  | "templater-obsidian"
  | "iconic"
  // TEMPORAL (prueba P185/P187): se retira al terminar la verificación.
  | "obsidian-excalidraw-plugin";

export const TEMPLATER_PLUGIN_ID = "templater-obsidian";

export type IntegrationConsent = { integrations: Record<string, boolean> };

/** Solo un consentimiento explícito autoriza el uso de la integración. */
export function hasIntegrationConsent(settings: IntegrationConsent, id: RecommendedPluginId): boolean {
  return settings.integrations?.[id] === true;
}

export function setIntegrationConsent(settings: IntegrationConsent, id: RecommendedPluginId, value: boolean): void {
  settings.integrations[id] = value;
}

/** Migra la clave histórica sin sobrescribir una decisión explícita más reciente. */
export function migrateTemplaterConsent(settings: IntegrationConsent): boolean {
  const integrations = settings.integrations;
  if (!Object.prototype.hasOwnProperty.call(integrations, "templater")) return false;
  if (!Object.prototype.hasOwnProperty.call(integrations, TEMPLATER_PLUGIN_ID) && integrations.templater === true) {
    integrations[TEMPLATER_PLUGIN_ID] = true;
  }
  delete integrations.templater;
  return true;
}

export type PluginState = "enabled" | "disabled" | "missing";

export type RecommendedPlugin = {
  id: RecommendedPluginId;
  /** Repositorio oficial del release. */
  repo: string;
  /** Clave de i18n con el nombre visible. */
  nameKey: MessageKey;
  /** Clave de i18n con la explicación de para qué se usaría. */
  descKey: MessageKey;
  /** Dependencia funcional: se ofrece en el primer aviso y en Integraciones. */
  required?: boolean;
};

export const RECOMMENDED_PLUGINS: readonly RecommendedPlugin[] = [
  {
    id: "editing-toolbar",
    repo: "PKM-er/obsidian-editing-toolbar",
    nameKey: "integrations.editingToolbarName",
    descKey: "integrations.editingToolbarDesc",
    required: true,
  },
  {
    id: "dataview",
    repo: "blacksmithgu/obsidian-dataview",
    nameKey: "integrations.dataviewName",
    descKey: "integrations.dataviewDesc",
  },
  {
    id: TEMPLATER_PLUGIN_ID,
    repo: "silentvoid13/Templater",
    nameKey: "integrations.templaterName",
    descKey: "integrations.templaterDesc",
  },
  {
    id: "iconic",
    repo: "gfxholo/iconic",
    nameKey: "integrations.iconicName",
    descKey: "integrations.iconicDesc",
  },
  // TEMPORAL (prueba P185/P187): se retira al terminar la verificación.
  {
    id: "obsidian-excalidraw-plugin",
    repo: "zsviczian/obsidian-excalidraw-plugin",
    nameKey: "integrations.excalidrawName",
    descKey: "integrations.excalidrawDesc",
  },
];

type PluginsHost = {
  enabledPlugins?: Set<string> | readonly string[];
  plugins?: Record<string, unknown>;
  manifests?: Record<string, unknown>;
};

function hostOf(app: unknown): PluginsHost | null {
  if (typeof app !== "object" || app === null) return null;
  const plugins = (app as { plugins?: unknown }).plugins;
  if (typeof plugins !== "object" || plugins === null) return null;
  return plugins;
}

function listed(list: PluginsHost["enabledPlugins"], id: string): boolean {
  if (!list) return false;
  if (typeof (list as Set<string>).has === "function") {
    return (list as Set<string>).has(id);
  }
  return Array.isArray(list) && (list as readonly string[]).includes(id);
}

/**
 * Estado de un complemento recomendado. `app.plugins` es interno de Obsidian,
 * así que se lee de forma defensiva y cualquier forma inesperada cae a `missing`.
 */
export function pluginState(app: unknown, id: string): PluginState {
  const host = hostOf(app);
  if (!host) return "missing";
  if (host.plugins && id in host.plugins) return "enabled";
  if (listed(host.enabledPlugins, id)) return "enabled";
  if (host.manifests && id in host.manifests) return "disabled";
  return "missing";
}

/** URI oficial para abrir la ficha de un complemento en Obsidian. */
export function pluginSettingsUri(id: string): string {
  return `obsidian://show-plugin?id=${encodeURIComponent(id)}`;
}
