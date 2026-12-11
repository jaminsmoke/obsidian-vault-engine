import {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  ZONE_FOLDER,
  subvaultFolder,
} from "../../modules/vault-system/model/paths";
import type { VaultType, VaultZone } from "../../modules/vault-system/model/types";
import { hasIntegrationConsent } from "./plugins";

/** Id de comunidad de Iconic (sustituto mantenido de Iconize). */
export const ICONIC_PLUGIN_ID = "iconic";

export type FolderIconSpec = {
  path: string;
  icon: string;
};

export type IconicConsent = { integrations: Record<string, boolean> };

type FileIconEntry = { icon?: string; color?: string };

type IconicFileItem = {
  id: string;
  icon?: string | null;
  color?: string | null;
};

type IconicPlugin = {
  getFileItem?: (fileId: string) => IconicFileItem;
  saveFileIcon?: (file: IconicFileItem, icon: string | null, color: string | null) => void;
  settings?: { fileIcons?: Record<string, FileIconEntry> };
  saveSettings?: () => Promise<void> | void;
};

type AppWithPlugins = {
  plugins?: {
    plugins?: Record<string, unknown>;
  };
};

const ZONE_ICONS: Record<VaultZone, string> = {
  public: "lucide-globe",
  private: "lucide-lock",
};

const TYPE_ICONS: Record<VaultType, string> = {
  documental: "lucide-library",
  codigo: "lucide-code",
  logica: "lucide-workflow",
};

/**
 * Mapa de carpetas del Project Vault → icono Lucide de Iconic.
 * Zonas y subbóvedas tipadas (Documental · Código · Lógica).
 */
export function projectVaultFolderIcons(): FolderIconSpec[] {
  const out: FolderIconSpec[] = [];
  for (const zone of ALL_VAULT_ZONES) {
    out.push({ path: ZONE_FOLDER[zone], icon: ZONE_ICONS[zone] });
    for (const type of ALL_VAULT_TYPES) {
      out.push({ path: subvaultFolder(zone, type), icon: TYPE_ICONS[type] });
    }
  }
  return out;
}

function iconicOf(app: unknown): IconicPlugin | null {
  if (typeof app !== "object" || app === null) return null;
  const plugin = (app as AppWithPlugins).plugins?.plugins?.[ICONIC_PLUGIN_ID];
  if (typeof plugin !== "object" || plugin === null) return null;
  return plugin;
}

function readIcon(plugin: IconicPlugin, path: string): string | null {
  if (typeof plugin.getFileItem === "function") {
    const item = plugin.getFileItem(path);
    if (typeof item?.icon === "string" && item.icon.length > 0) return item.icon;
  }
  const fromSettings = plugin.settings?.fileIcons?.[path]?.icon;
  if (typeof fromSettings === "string" && fromSettings.length > 0) return fromSettings;
  return null;
}

function writeIcon(plugin: IconicPlugin, path: string, icon: string): boolean {
  if (typeof plugin.saveFileIcon === "function") {
    // Solo hace falta el id; getFileItem puede devolver el árbol entero.
    plugin.saveFileIcon({ id: path }, icon, null);
    return true;
  }
  if (!plugin.settings || typeof plugin.settings !== "object") return false;
  const fileIcons = plugin.settings.fileIcons ?? (plugin.settings.fileIcons = {});
  fileIcons[path] = { ...(fileIcons[path] ?? {}), icon };
  if (typeof plugin.saveSettings === "function") {
    void Reflect.apply(plugin.saveSettings, plugin, []);
  }
  return true;
}

/**
 * Estado de los iconos sin escribir: cuántos faltan y si Iconic aplica.
 * `applicable: false` = sin plugin o sin consentimiento (no es un fallo).
 */
export function projectVaultIconStatus(
  app: unknown,
  settings: IconicConsent,
): { applicable: boolean; pending: number } {
  if (!hasIntegrationConsent(settings, ICONIC_PLUGIN_ID)) {
    return { applicable: false, pending: 0 };
  }
  const plugin = iconicOf(app);
  if (!plugin) return { applicable: false, pending: 0 };
  let pending = 0;
  for (const { path, icon } of projectVaultFolderIcons()) {
    if (readIcon(plugin, path) !== icon) pending += 1;
  }
  return { applicable: true, pending };
}

/**
 * Aplica iconos de zona/subbóveda vía Iconic si hay consentimiento y plugin.
 * Por defecto no pisa iconos que el usuario ya haya puesto.
 */
export function syncProjectVaultIcons(
  app: unknown,
  settings: IconicConsent,
  options: { overwrite?: boolean } = {},
): { applied: number; skipped: number; ok: boolean } {
  if (!hasIntegrationConsent(settings, ICONIC_PLUGIN_ID)) {
    return { applied: 0, skipped: 0, ok: false };
  }
  const plugin = iconicOf(app);
  if (!plugin) return { applied: 0, skipped: 0, ok: false };

  let applied = 0;
  let skipped = 0;
  for (const { path, icon } of projectVaultFolderIcons()) {
    const current = readIcon(plugin, path);
    if (current === icon) {
      skipped += 1;
      continue;
    }
    if (current && !options.overwrite) {
      skipped += 1;
      continue;
    }
    if (!writeIcon(plugin, path, icon)) {
      skipped += 1;
      continue;
    }
    applied += 1;
  }
  return { applied, skipped, ok: true };
}
