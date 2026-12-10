import { posix } from "../../core/data/paths/posix";

/** Carpeta raíz de workspaces en el vault (subbóveda Lógica pública). */
export const WORKSPACES_ROOT = "Público/Lógica/Workspaces";

/**
 * Carpeta candidata a workspace que contiene el archivo (padre inmediato).
 * No valida manifiesto ni profundidad.
 */
export function enclosingFolder(path: string): string {
  const normalized = posix(path);
  const index = normalized.lastIndexOf("/");
  return index <= 0 ? "" : normalized.slice(0, index);
}

/**
 * Segmentos bajo `Workspaces/` de una carpeta.
 * `Workspaces/a` → ["a"]; `Workspaces/GitHub/a` → ["GitHub","a"].
 */
export function workspaceDepthSegments(folderPath: string): string[] | null {
  const folder = posix(folderPath);
  if (folder === WORKSPACES_ROOT) return [];
  const prefix = `${WORKSPACES_ROOT}/`;
  if (!folder.startsWith(prefix)) return null;
  const rest = folder.slice(prefix.length);
  if (!rest || rest.split("/").includes("..")) return null;
  return rest.split("/");
}
