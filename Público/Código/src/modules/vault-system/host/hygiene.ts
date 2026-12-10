import type { App } from "obsidian";
import {
  isBuildNoisePath,
  mergeIgnoreFilters,
  needsShowUnsupportedFiles,
  pruneIgnoredUnresolvedLinks,
  PROJECT_VAULT_IGNORE_FILTERS,
  SHOW_UNSUPPORTED_FILES_CONFIG_KEY,
} from "../hygiene/hygiene";

type VaultConfigApi = {
  getConfig?: (key: string) => unknown;
  setConfig?: (key: string, value: unknown) => void;
  config?: { userIgnoreFilters?: string[]; showUnsupportedFiles?: boolean };
};

type MetadataCacheHygiene = {
  updateUserIgnoreFilters?: () => void;
  isUserIgnored?: (path: string) => boolean;
  unresolvedLinks: Record<string, Record<string, number>>;
};

function readIgnoreFilters(vault: VaultConfigApi): string[] {
  if (Array.isArray(vault.config?.userIgnoreFilters)) {
    return vault.config.userIgnoreFilters.filter((filter): filter is string => typeof filter === "string");
  }
  const fromGet = vault.getConfig?.("userIgnoreFilters");
  if (!Array.isArray(fromGet)) return [];
  return fromGet.filter((filter): filter is string => typeof filter === "string");
}

function sameFilters(left: readonly string[], right: readonly string[]): boolean {
  if (left.length !== right.length) return false;
  const set = new Set(left);
  return right.every((filter) => set.has(filter));
}

/**
 * Asegura filtros de ruido de repo, lista todas las extensiones en el explorador
 * y limpia unresolved de orígenes ignorados.
 * Pensado para Project Vaults que son también raíz de código (node_modules, .git, …).
 */
export function applyProjectVaultHygiene(
  app: App,
  options: { syncFilters?: boolean } = {},
): { filters: string[]; pruned: number; showUnsupportedFiles: boolean } {
  const syncFilters = options.syncFilters !== false;
  const vault = app.vault as typeof app.vault & VaultConfigApi;
  const current = readIgnoreFilters(vault);
  const filters = mergeIgnoreFilters(current, PROJECT_VAULT_IGNORE_FILTERS);
  if (syncFilters && !sameFilters(current, filters)) {
    vault.setConfig?.("userIgnoreFilters", filters);
  }

  const currentShow =
    vault.config?.showUnsupportedFiles ?? vault.getConfig?.(SHOW_UNSUPPORTED_FILES_CONFIG_KEY);
  if (syncFilters && needsShowUnsupportedFiles(currentShow)) {
    vault.setConfig?.(SHOW_UNSUPPORTED_FILES_CONFIG_KEY, true);
  }

  const cache = app.metadataCache as typeof app.metadataCache & MetadataCacheHygiene;
  cache.updateUserIgnoreFilters?.();

  const isIgnored = (path: string): boolean =>
    cache.isUserIgnored?.(path) === true || isBuildNoisePath(path);

  const pruned = pruneIgnoredUnresolvedLinks(cache.unresolvedLinks, isIgnored);
  const showUnsupportedFiles =
    vault.config?.showUnsupportedFiles === true
    || vault.getConfig?.(SHOW_UNSUPPORTED_FILES_CONFIG_KEY) === true;
  return { filters, pruned, showUnsupportedFiles };
}
