import { isRecord } from "../../blocks/helpers";

/** Carpeta raíz de workspaces en el vault. */
export const WORKSPACES_ROOT = "Workspaces";

/** Nombre fijo del manifiesto de un workspace. */
export const WORKSPACE_MANIFEST_NAME = "workspace.json";

/** Versión del documento `workspace.json`. */
export const WORKSPACE_FORMAT_VERSION = 1;

export type WorkspaceManifest = {
  composioWorkspaceVersion: number;
  id: string;
  title: string;
  family?: string;
  workflow: string;
  workpage?: string;
  base?: string;
};

function posix(path: string): string {
  return path.replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "");
}

function optionalText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text || undefined;
}

function requiredText(value: unknown, field: string): string {
  const text = optionalText(value);
  if (!text) throw new Error(`workspace.json: falta ${field}.`);
  return text;
}

/** True si la ruta es el archivo manifiesto de un workspace. */
export function isWorkspaceManifestPath(path: string): boolean {
  const parts = posix(path).split("/");
  return parts.length >= 2 && parts[parts.length - 1] === WORKSPACE_MANIFEST_NAME;
}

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

/**
 * Una carpeta es un workspace válido si está a profundidad 1 o 2 bajo Workspaces/
 * y (en profundidad 2) la family no lleva manifiesto.
 */
export function isWorkspaceFolder(
  folderPath: string,
  hasManifestAt: (folder: string) => boolean,
): boolean {
  const segments = workspaceDepthSegments(folderPath);
  if (!segments || (segments.length !== 1 && segments.length !== 2)) return false;
  if (!hasManifestAt(posix(folderPath))) return false;
  if (segments.length === 2) {
    const familyFolder = `${WORKSPACES_ROOT}/${segments[0]}`;
    if (hasManifestAt(familyFolder)) return false;
  }
  return true;
}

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

/**
 * Si `filePath` vive dentro de un workspace válido, devuelve la carpeta del workspace.
 */
export function workspaceFolderForFile(
  filePath: string,
  hasManifestAt: (folder: string) => boolean,
): string | undefined {
  const folder = enclosingFolder(filePath);
  if (!folder) return undefined;
  if (isWorkspaceFolder(folder, hasManifestAt)) return posix(folder);
  return undefined;
}

export function parseWorkspaceManifest(raw: string): WorkspaceManifest {
  let data: unknown;
  try {
    data = JSON.parse(raw) as unknown;
  } catch {
    throw new Error("workspace.json no es JSON válido.");
  }
  if (!isRecord(data)) throw new Error("workspace.json debe ser un objeto.");

  const version = data.composioWorkspaceVersion;
  if (version !== WORKSPACE_FORMAT_VERSION) {
    throw new Error(`workspace.json: composioWorkspaceVersion debe ser ${WORKSPACE_FORMAT_VERSION}.`);
  }

  const workflow = requiredText(data.workflow, "workflow");
  if (workflow.includes("/") || workflow.includes("\\") || workflow.includes("..")) {
    throw new Error("workspace.json: workflow debe ser un nombre de archivo en la carpeta.");
  }
  if (!workflow.endsWith(".workflow")) {
    throw new Error("workspace.json: workflow debe terminar en .workflow.");
  }

  const workpage = optionalText(data.workpage);
  if (workpage && (workpage.includes("/") || workpage.includes("..") || !workpage.endsWith(".workpage"))) {
    throw new Error("workspace.json: workpage debe ser un .workpage en la carpeta.");
  }

  const base = optionalText(data.base);
  if (base && (base.includes("/") || base.includes("..") || !base.endsWith(".base"))) {
    throw new Error("workspace.json: base debe ser un .base en la carpeta.");
  }

  return {
    composioWorkspaceVersion: WORKSPACE_FORMAT_VERSION,
    id: requiredText(data.id, "id"),
    title: requiredText(data.title, "title"),
    family: optionalText(data.family),
    workflow,
    workpage,
    base,
  };
}

export function serializeWorkspaceManifest(doc: WorkspaceManifest): string {
  const body: Record<string, unknown> = {
    composioWorkspaceVersion: WORKSPACE_FORMAT_VERSION,
    id: doc.id,
    title: doc.title,
  };
  if (doc.family) body.family = doc.family;
  body.workflow = doc.workflow;
  if (doc.workpage) body.workpage = doc.workpage;
  if (doc.base) body.base = doc.base;
  return `${JSON.stringify(body, null, "\t")}\n`;
}
