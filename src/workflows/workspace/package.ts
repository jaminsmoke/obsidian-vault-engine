import { TFile, TFolder, type Vault } from "obsidian";
import {
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  isWorkspaceFolder,
  workspaceFolderForFile,
} from "./format";

function posix(path: string): string {
  return path.replace(/\\/g, "/");
}

/** Recorre carpetas bajo Workspaces/ y recoge las que tienen `workspace.json`. */
function collectManifestFolders(folder: TFolder, out: Set<string>): void {
  const path = posix(folder.path);
  for (const child of folder.children) {
    if (child instanceof TFile && child.name === WORKSPACE_MANIFEST_NAME) {
      out.add(path);
    } else if (child instanceof TFolder) {
      collectManifestFolders(child, out);
    }
  }
}

/** Carpetas bajo Workspaces/ que tienen `workspace.json`. */
export function workspaceManifestFolders(vault: Vault): Set<string> {
  const folders = new Set<string>();
  const root = vault.getAbstractFileByPath(WORKSPACES_ROOT);
  if (root instanceof TFolder) collectManifestFolders(root, folders);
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

/** True si el archivo vive dentro de un workspace válido. */
export function isUnderWorkspacePackage(vault: Vault, filePath: string): boolean {
  return Boolean(workspaceFolderForFile(filePath, hasManifestAt(workspaceManifestFolders(vault))));
}

export function workspaceCheck(vault: Vault): (folder: string) => boolean {
  return hasManifestAt(workspaceManifestFolders(vault));
}
