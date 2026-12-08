import type { Vault } from "obsidian";
import {
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  isWorkspaceFolder,
  workspaceFolderForFile,
} from "./format";

/** Carpetas bajo Workspaces/ que tienen `workspace.json`. */
export function workspaceManifestFolders(vault: Vault): Set<string> {
  const folders = new Set<string>();
  for (const file of vault.getFiles()) {
    if (file.name !== WORKSPACE_MANIFEST_NAME) continue;
    if (!file.path.startsWith(`${WORKSPACES_ROOT}/`)) continue;
    const folder = file.parent?.path;
    if (folder) folders.add(folder.replace(/\\/g, "/"));
  }
  return folders;
}

function hasManifestAt(folders: Set<string>): (folder: string) => boolean {
  return (folder) => folders.has(folder.replace(/\\/g, "/"));
}

/** True si la carpeta es un workspace reconocido (ruta + manifiesto). */
export function isWorkspacePackageFolder(vault: Vault, folderPath: string): boolean {
  return isWorkspaceFolder(folderPath, hasManifestAt(workspaceManifestFolders(vault)));
}

/** True si el archivo vive dentro de un workspace válido. */
export function isUnderWorkspacePackage(vault: Vault, filePath: string): boolean {
  return Boolean(workspaceFolderForFile(filePath, hasManifestAt(workspaceManifestFolders(vault))));
}

export function workspaceCheck(vault: Vault): (folder: string) => boolean {
  return hasManifestAt(workspaceManifestFolders(vault));
}
