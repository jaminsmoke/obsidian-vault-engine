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

/** Diferencias que la higiene introduciría en `configDir/app.json` (P191). */
export type HygieneChanges = {
  filtersAdded: string[];
  showUnsupportedFiles: boolean;
};

export type HygieneResult = {
  filters: string[];
  pruned: number;
  showUnsupportedFiles: boolean;
  changes: HygieneChanges;
};

function readIgnoreFilters(vault: VaultConfigApi): string[] {
  if (Array.isArray(vault.config?.userIgnoreFilters)) {
    return vault.config.userIgnoreFilters.filter((filter): filter is string => typeof filter === "string");
  }
  const fromGet = vault.getConfig?.("userIgnoreFilters");
  if (!Array.isArray(fromGet)) return [];
  return fromGet.filter((filter): filter is string => typeof filter === "string");
}

function readShowUnsupported(vault: VaultConfigApi): unknown {
  return (
    vault.config?.showUnsupportedFiles
    ?? vault.getConfig?.(SHOW_UNSUPPORTED_FILES_CONFIG_KEY)
  );
}

function sameFilters(left: readonly string[], right: readonly string[]): boolean {
  if (left.length !== right.length) return false;
  const set = new Set(left);
  return right.every((filter) => set.has(filter));
}

/** Cambios que faltan, sin escribir nada. Solo lectura. */
export function pendingProjectVaultHygiene(app: App): HygieneChanges {
  const vault = app.vault as typeof app.vault & VaultConfigApi;
  const current = readIgnoreFilters(vault);
  const filters = mergeIgnoreFilters(current, PROJECT_VAULT_IGNORE_FILTERS);
  return {
    filtersAdded: filters.filter((filter) => !current.includes(filter)),
    showUnsupportedFiles: needsShowUnsupportedFiles(readShowUnsupported(vault)),
  };
}

/**
 * Asegura filtros de ruido de repo, lista todas las extensiones en el explorador
 * y limpia unresolved de orígenes ignorados.
 * Pensado para Project Vaults que son también raíz de código (node_modules, .git, …).
 * Con `syncFilters: false` no escribe ajustes; solo refresca el caché.
 */
export function applyProjectVaultHygiene(
  app: App,
  options: { syncFilters?: boolean } = {},
): HygieneResult {
  const syncFilters = options.syncFilters !== false;
  const vault = app.vault as typeof app.vault & VaultConfigApi;
  const current = readIgnoreFilters(vault);
  const filters = mergeIgnoreFilters(current, PROJECT_VAULT_IGNORE_FILTERS);
  const filtersAdded = syncFilters
    ? filters.filter((filter) => !current.includes(filter))
    : [];
  if (syncFilters && !sameFilters(current, filters)) {
    vault.setConfig?.("userIgnoreFilters", filters);
  }

  const currentShow = readShowUnsupported(vault);
  const showUnsupportedFiles = syncFilters && needsShowUnsupportedFiles(currentShow);
  if (showUnsupportedFiles) {
    vault.setConfig?.(SHOW_UNSUPPORTED_FILES_CONFIG_KEY, true);
  }

  const cache = app.metadataCache as typeof app.metadataCache & MetadataCacheHygiene;
  cache.updateUserIgnoreFilters?.();

  const isIgnored = (path: string): boolean =>
    cache.isUserIgnored?.(path) === true || isBuildNoisePath(path);

  const pruned = pruneIgnoredUnresolvedLinks(cache.unresolvedLinks, isIgnored);
  const showUnsupportedNow =
    vault.config?.showUnsupportedFiles === true
    || vault.getConfig?.(SHOW_UNSUPPORTED_FILES_CONFIG_KEY) === true;
  return {
    filters,
    pruned,
    showUnsupportedFiles: showUnsupportedNow,
    changes: { filtersAdded, showUnsupportedFiles },
  };
}
