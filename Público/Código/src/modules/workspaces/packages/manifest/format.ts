import { isRecord, optionalText } from "../../../../core/data/guards";
import { posix } from "../../../../core/data/paths/posix";
import { t } from "../../../../core/i18n";
import {
  BASE_FILE_EXTENSION,
  WORKFLOW_FILE_EXTENSION,
  WORKPAGE_FILE_EXTENSION,
  pathHasExtension,
} from "../../workflows/shared/extensions";
import {
  WORKSPACES_ROOT,
  enclosingFolder,
  workspaceDepthSegments,
} from "../../paths";

export { WORKSPACES_ROOT, enclosingFolder, workspaceDepthSegments };

/** Nombre fijo del manifiesto de un workspace. */
export const WORKSPACE_MANIFEST_NAME = "workspace.json";

/** Workflow primario por defecto al crear un workspace. */
export const DEFAULT_WORKSPACE_WORKFLOW_FILE = `Flujo.${WORKFLOW_FILE_EXTENSION}`;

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

function requiredText(value: unknown, field: string): string {
  const text = optionalText(value);
  if (!text) throw new Error(t("wsm.missingField", { field }));
  return text;
}

/** True si la ruta es el archivo manifiesto de un workspace. */
export function isWorkspaceManifestPath(path: string): boolean {
  const parts = posix(path).split("/");
  return parts.length >= 2 && parts[parts.length - 1] === WORKSPACE_MANIFEST_NAME;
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
    throw new Error(t("wsm.invalidJson"));
  }
  if (!isRecord(data)) throw new Error(t("wsm.notObject"));

  const version = data.composioWorkspaceVersion;
  if (version !== WORKSPACE_FORMAT_VERSION) {
    throw new Error(t("wsm.version", { version: WORKSPACE_FORMAT_VERSION }));
  }

  const workflow = requiredText(data.workflow, "workflow");
  if (workflow.includes("/") || workflow.includes("\\") || workflow.includes("..")) {
    throw new Error(t("wsm.workflowName"));
  }
  if (!pathHasExtension(workflow, WORKFLOW_FILE_EXTENSION)) {
    throw new Error(t("wsm.workflowExt"));
  }

  const workpage = optionalText(data.workpage);
  if (
    workpage &&
    (workpage.includes("/") ||
      workpage.includes("..") ||
      !pathHasExtension(workpage, WORKPAGE_FILE_EXTENSION))
  ) {
    throw new Error(t("wsm.workpageName"));
  }

  const base = optionalText(data.base);
  if (
    base &&
    (base.includes("/") ||
      base.includes("..") ||
      !pathHasExtension(base, BASE_FILE_EXTENSION))
  ) {
    throw new Error(t("wsm.baseName"));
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
