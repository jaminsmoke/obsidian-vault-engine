import { posix } from "../../../core/data/paths/posix";
import { isPathInside } from "../../../core/data/paths/inside";

/** Diferencias que la higiene introduciría en `configDir/app.json` (P191). */
export type HygieneChanges = {
  filtersAdded: string[];
  showUnsupportedFiles: boolean;
};

/** Filtros que un Project Vault en un repo de código suele querer excluir. */
export const PROJECT_VAULT_IGNORE_FILTERS = [
  "node_modules",
  ".git",
  ".github",
  ".githooks",
  ".agents",
  ".freebuff",
] as const;

/** Clave de Obsidian: Files and links → Detect all file extensions. */
export const SHOW_UNSUPPORTED_FILES_CONFIG_KEY = "showUnsupportedFiles";

/** True si aún hay que activar «Detect all file extensions». */
export function needsShowUnsupportedFiles(current: unknown): boolean {
  return current !== true;
}

/** Une filtros existentes con los del Project Vault (sin duplicar). */
export function mergeIgnoreFilters(
  current: readonly string[] | undefined,
  extras: readonly string[] = PROJECT_VAULT_IGNORE_FILTERS,
): string[] {
  const merged = new Set<string>();
  for (const filter of current ?? []) {
    const text = filter.trim();
    if (text) merged.add(text);
  }
  for (const filter of extras) merged.add(filter);
  return [...merged];
}

/**
 * Rutas de ruido típicas de un monorepo / repo de plugin abiertas como bóveda.
 * Respaldo si el caché de Obsidian aún no marca el path como user-ignored.
 */
export function isBuildNoisePath(path: string): boolean {
  const normalized = posix(path);
  return PROJECT_VAULT_IGNORE_FILTERS.some((filter) => isPathInside(normalized, filter));
}

/**
 * Quita del mapa de unresolved las entradas cuyo archivo origen está ignorado.
 * Devuelve cuántas fuentes se eliminaron.
 */
export function pruneIgnoredUnresolvedLinks(
  unresolved: Record<string, Record<string, number>>,
  isIgnored: (path: string) => boolean = isBuildNoisePath,
): number {
  let removed = 0;
  for (const path of Object.keys(unresolved)) {
    if (!isIgnored(path)) continue;
    delete unresolved[path];
    removed += 1;
  }
  return removed;
}
