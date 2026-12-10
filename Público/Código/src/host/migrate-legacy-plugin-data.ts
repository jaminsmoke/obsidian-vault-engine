import { LEGACY_PLUGIN_ID, PLUGIN_ID } from "../core/plugin-identity";
import { isRecord } from "../core/data/guards";
import type ComposioToolsPlugin from "../main";

/**
 * Si `vault-engine` aún no tiene data.json y queda el de `composio-tools`,
 * copia los ajustes al plugin nuevo (una sola vez).
 */
export async function migrateLegacyPluginData(plugin: ComposioToolsPlugin): Promise<boolean> {
  const current: unknown = await plugin.loadData();
  if (isRecord(current) && Object.keys(current).length > 0) return false;

  const adapter = plugin.app.vault.adapter;
  const configDir = plugin.app.vault.configDir;
  const legacyPath = `${configDir}/plugins/${LEGACY_PLUGIN_ID}/data.json`;
  try {
    const exists = await adapter.exists(legacyPath);
    if (!exists) return false;
    const raw = await adapter.read(legacyPath);
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || Object.keys(parsed).length === 0) return false;
    await plugin.saveData(parsed);
    return true;
  } catch {
    return false;
  }
}

/** Ruta de instalación documentada; pasa `app.vault.configDir` en runtime. */
export function pluginInstallDir(configDir: string): string {
  return `${configDir}/plugins/${PLUGIN_ID}`;
}
