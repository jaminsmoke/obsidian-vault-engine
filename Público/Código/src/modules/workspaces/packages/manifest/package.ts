import type { Vault } from "obsidian";
import { isRecord } from "../../../../core/data/guards";
import { posix } from "../../../../core/data/paths/posix";
import {
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  isWorkspaceFolder,
} from "./format";

type FolderLike = { path: string; children: readonly unknown[] };

function isFolderLike(item: unknown): item is FolderLike {
  return isRecord(item) && typeof item.path === "string" && Array.isArray(item.children);
}

function isManifestFile(item: unknown): boolean {
  return isRecord(item) && item.name === WORKSPACE_MANIFEST_NAME;
}

/** Carpetas del árbol que contienen un `workspace.json`, sin depender de Obsidian. */
export function manifestFoldersInTree(root: unknown): Set<string> {
  const out = new Set<string>();
  const walk = (folder: FolderLike): void => {
    const path = posix(folder.path);
    for (const child of folder.children) {
      if (isManifestFile(child)) out.add(path);
      else if (isFolderLike(child)) walk(child);
    }
  };
  if (isFolderLike(root)) walk(root);
  return out;
}

/** Carpetas bajo Workspaces/ que tienen `workspace.json`. */
export function workspaceManifestFolders(vault: Vault): Set<string> {
  const folders = manifestFoldersInTree(vault.getAbstractFileByPath(WORKSPACES_ROOT));
  // Respaldo: por si algún cliente no lista bien los hijos aún.
  for (const file of vault.getFiles()) {
    if (file.name !== WORKSPACE_MANIFEST_NAME) continue;
    if (!file.path.startsWith(`${WORKSPACES_ROOT}/`)) continue;
    const folder = file.parent?.path;
    if (folder) folders.add(posix(folder));
  }
  return folders;
}

function hasManifestAt(folders: Set<string>): (folder: string) => boolean {
  return (folder) => folders.has(posix(folder));
}

/** True si la carpeta es un workspace reconocido (ruta + manifiesto). */
export function isWorkspacePackageFolder(vault: Vault, folderPath: string): boolean {
  return isWorkspaceFolder(folderPath, hasManifestAt(workspaceManifestFolders(vault)));
}

export function workspaceCheck(vault: Vault): (folder: string) => boolean {
  return hasManifestAt(workspaceManifestFolders(vault));
}
