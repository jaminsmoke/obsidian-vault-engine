import { normalizePath, type TAbstractFile, type Vault } from "obsidian";
import { posix } from "../data/paths/posix";

export { posix };

/** Carpeta de Obsidian: tiene `children` (TFile no). */
function isFolder(item: TAbstractFile | null): boolean {
  return Boolean(item && "children" in item);
}

/**
 * Crea la carpeta y sus padres si no existen.
 * Si ya hay algo en la ruta, no hace nada (mismo comportamiento que el create de workspaces).
 */
export async function ensureFolderTree(vault: Vault, path: string): Promise<void> {
  const normalized = normalizePath(path);
  if (vault.getAbstractFileByPath(normalized)) return;
  const parent = normalized.includes("/")
    ? normalized.slice(0, normalized.lastIndexOf("/"))
    : "";
  if (parent) await ensureFolderTree(vault, parent);
  if (!vault.getAbstractFileByPath(normalized)) await vault.createFolder(normalized);
}

/**
 * Crea solo esa carpeta. Si la ruta existe y no es carpeta, lanza `onConflict`.
 * (Publicación de Bases: no crea padres en cascada.)
 */
export async function ensureLeafFolder(
  vault: Vault,
  path: string,
  onConflict: (path: string) => Error,
): Promise<void> {
  const item = vault.getAbstractFileByPath(path);
  if (isFolder(item)) return;
  if (item) throw onConflict(path);
  await vault.createFolder(path);
}
