import { posix } from "../../../core/data/paths/posix";
import {
  WORKSPACES_ROOT,
  enclosingFolder,
  workspaceDepthSegments,
} from "../paths";
import { isWorkspaceFolder } from "../packages/manifest/format";

/** True si la carpeta es family (profundidad 1, sin manifiesto). */
export function isFamilyFolder(
  folderPath: string,
  hasManifestAt: (folder: string) => boolean,
): boolean {
  const segments = workspaceDepthSegments(folderPath);
  if (!segments || segments.length !== 1) return false;
  return !hasManifestAt(posix(folderPath));
}

/** Rol de una carpeta en el árbol de Workspaces (para etiquetas del explorador). */
export type WorkspaceTreeRole = "root" | "family" | "workspace";

/** Etiqueta corta en el file explorer (como canvas / workflow). */
export function workspaceTreeLabel(role: WorkspaceTreeRole): string {
  switch (role) {
    case "root":
      return "workspaces";
    case "family":
      return "family";
    case "workspace":
      return "workspace";
    default: {
      const _exhaustive: never = role;
      return _exhaustive;
    }
  }
}

/**
 * Clasifica una carpeta del vault para el árbol.
 * Fuera de Workspaces/ o rutas inválidas → undefined (sin etiqueta).
 */
export function classifyWorkspaceFolder(
  folderPath: string,
  hasManifestAt: (folder: string) => boolean,
): WorkspaceTreeRole | undefined {
  const folder = posix(folderPath);
  if (folder === WORKSPACES_ROOT) return "root";
  if (isWorkspaceFolder(folder, hasManifestAt)) return "workspace";
  if (isFamilyFolder(folder, hasManifestAt)) return "family";
  return undefined;
}

/**
 * True si un archivo cuelga directamente de la raíz Workspaces/ o de una family
 * (fuera de un workspace): el plugin lo ignora; no forma parte del contrato.
 */
export function isLooseUnderWorkspaces(
  filePath: string,
  hasManifestAt: (folder: string) => boolean,
): boolean {
  const folder = enclosingFolder(filePath);
  if (!folder) return false;
  if (folder === WORKSPACES_ROOT) return true;
  if (isFamilyFolder(folder, hasManifestAt)) return true;
  return false;
}
