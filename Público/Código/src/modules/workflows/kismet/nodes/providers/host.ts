import type { ProviderHost } from "./types";

/** Lo que el host necesita exponer para saber qué proveedores están listos. */
type PluginHost = { tools: readonly unknown[]; app: unknown };

/** Obsidian no declara `app.plugins` en sus tipos; se lee con cuidado. */
function enabledPlugins(app: unknown): Set<string> | undefined {
  const plugins = (app as { plugins?: { enabledPlugins?: Set<string> } }).plugins;
  return plugins?.enabledPlugins;
}

/** Estado del host para el registro de proveedores (P269). */
export function providerHost(plugin: PluginHost): ProviderHost {
  const enabled = enabledPlugins(plugin.app);
  return {
    composioReady: plugin.tools.length > 0,
    dataview: enabled?.has("dataview") === true,
    templater: enabled?.has("templater-obsidian") === true,
  };
}
