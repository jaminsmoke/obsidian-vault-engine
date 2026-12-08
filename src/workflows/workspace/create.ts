import { TFile, normalizePath, type App } from "obsidian";
import { t } from "../../i18n";
import { WORKFLOW_FORMAT_VERSION, serializeWorkflowDocument } from "../canvas/format";
import {
  WORKPAGE_FORMAT_VERSION,
  serializeWorkpageDocument,
} from "../workpage/format";
import {
  WORKSPACE_FORMAT_VERSION,
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  parseWorkspaceManifest,
  serializeWorkspaceManifest,
} from "./format";
import {
  canUseWorkspaces,
  slugifyWorkspaceName,
  workpageFileFromTitle,
  workflowFileFromTitle,
  workflowIdForFile,
} from "./gates";

export {
  canUseWorkspaces,
  slugifyWorkspaceName,
  workpageFileFromTitle,
  workflowFileFromTitle,
  workflowIdForFile,
};

export async function ensureWorkspacesRoot(app: App): Promise<string> {
  const path = normalizePath(WORKSPACES_ROOT);
  if (!app.vault.getAbstractFileByPath(path)) await app.vault.createFolder(path);
  return path;
}

async function ensureFolder(app: App, path: string): Promise<void> {
  const normalized = normalizePath(path);
  if (app.vault.getAbstractFileByPath(normalized)) return;
  const parent = normalized.includes("/") ? normalized.slice(0, normalized.lastIndexOf("/")) : "";
  if (parent) await ensureFolder(app, parent);
  if (!app.vault.getAbstractFileByPath(normalized)) await app.vault.createFolder(normalized);
}

function minimalWorkflow(id: string): string {
  return serializeWorkflowDocument({
    composioWorkflowVersion: WORKFLOW_FORMAT_VERSION,
    nodes: [
      {
        id: "inicio-card",
        type: "text",
        x: 0,
        y: 0,
        width: 260,
        height: 120,
        text: "```composio-workflow\ntype: start\nid: inicio\nworkflow: "
          + id
          + `\nlabel: ${t("wf.node.start.title")}\n` + "```",
      },
    ],
    edges: [],
  });
}

function minimalWorkpage(title: string): string {
  return serializeWorkpageDocument({
    composioWorkpageVersion: WORKPAGE_FORMAT_VERSION,
    title: title.trim(),
    workflows: [],
  });
}

/** Crea una family vacía bajo Workspaces/. */
export async function createWorkspaceFamily(app: App, name: string): Promise<string> {
  const folderName = name.trim();
  if (!folderName) throw new Error(t("wsn.familyNameRequired"));
  if (!slugifyWorkspaceName(folderName)) throw new Error(t("wsn.familyInvalid"));
  const path = normalizePath(`${WORKSPACES_ROOT}/${folderName}`);
  if (app.vault.getAbstractFileByPath(path)) throw new Error(t("wsn.alreadyExists", { path }));
  await ensureWorkspacesRoot(app);
  await ensureFolder(app, path);
  return path;
}

export type CreateWorkspaceOptions = {
  title: string;
  /** Nombre de carpeta family; vacío = workspace en la raíz. */
  family?: string;
};

/** Crea un workspace mínimo: carpeta + Flujo.workflow + workspace.json. */
export async function createWorkspacePackage(
  app: App,
  options: CreateWorkspaceOptions,
): Promise<{ folder: string; workflowPath: string }> {
  const folderName = options.title.trim();
  if (!folderName) throw new Error(t("wsn.workspaceNameRequired"));
  const slug = slugifyWorkspaceName(folderName);
  if (!slug) throw new Error(t("wsn.nameNoId"));

  const family = options.family?.trim() ?? "";
  const familySlug = family ? slugifyWorkspaceName(family) : "";
  if (family && !familySlug) throw new Error(t("wsn.familyInvalid"));

  const familyFolder = family ? normalizePath(`${WORKSPACES_ROOT}/${family}`) : "";
  const workspaceFolder = normalizePath(
    familyFolder ? `${familyFolder}/${folderName}` : `${WORKSPACES_ROOT}/${folderName}`,
  );
  if (app.vault.getAbstractFileByPath(workspaceFolder)) {
    throw new Error(t("wsn.alreadyExists", { path: workspaceFolder }));
  }

  await ensureWorkspacesRoot(app);
  if (familyFolder) await ensureFolder(app, familyFolder);
  await ensureFolder(app, workspaceFolder);

  const workflowId = familySlug ? `${familySlug}.${slug}` : slug;
  const workflowFile = "Flujo.workflow";
  const workflowPath = normalizePath(`${workspaceFolder}/${workflowFile}`);
  await app.vault.create(workflowPath, minimalWorkflow(workflowId));
  await app.vault.create(
    normalizePath(`${workspaceFolder}/${WORKSPACE_MANIFEST_NAME}`),
    serializeWorkspaceManifest({
      composioWorkspaceVersion: WORKSPACE_FORMAT_VERSION,
      id: workflowId,
      title: folderName,
      family: family || undefined,
      workflow: workflowFile,
    }),
  );
  return { folder: workspaceFolder, workflowPath };
}

export async function openCreatedWorkflow(app: App, workflowPath: string): Promise<void> {
  await openCreatedFile(app, workflowPath);
}

export async function openCreatedFile(app: App, path: string): Promise<void> {
  const file = app.vault.getAbstractFileByPath(path);
  if (file instanceof TFile) await app.workspace.getLeaf(true).openFile(file);
}

/**
 * Añade un `.workflow` mínimo dentro de un workspace existente.
 * Solo reescribe `workspace.json` → `workflow` si el primario apuntado no existe.
 */
export async function createWorkspaceWorkflow(
  app: App,
  workspaceFolder: string,
  title: string,
): Promise<{ workflowPath: string; updatedManifest: boolean }> {
  const folder = normalizePath(workspaceFolder.trim());
  if (!folder.startsWith(`${WORKSPACES_ROOT}/`)) {
    throw new Error(t("wsn.workflowInRoot"));
  }
  const manifestPath = normalizePath(`${folder}/${WORKSPACE_MANIFEST_NAME}`);
  const manifestFile = app.vault.getAbstractFileByPath(manifestPath);
  if (!(manifestFile instanceof TFile)) {
    throw new Error(t("wsn.noManifest", { manifest: WORKSPACE_MANIFEST_NAME, folder }));
  }

  const manifest = parseWorkspaceManifest(await app.vault.read(manifestFile));
  const workflowFile = workflowFileFromTitle(title);
  const workflowPath = normalizePath(`${folder}/${workflowFile}`);
  if (app.vault.getAbstractFileByPath(workflowPath)) {
    throw new Error(t("wsn.alreadyExists", { path: workflowPath }));
  }

  const primaryPath = normalizePath(`${folder}/${manifest.workflow}`);
  const primaryExists = Boolean(app.vault.getAbstractFileByPath(primaryPath));
  const isPrimary = !primaryExists;
  const workflowId = workflowIdForFile(manifest.id, workflowFile, isPrimary);

  await app.vault.create(workflowPath, minimalWorkflow(workflowId));

  let updatedManifest = false;
  if (isPrimary) {
    await app.vault.modify(
      manifestFile,
      serializeWorkspaceManifest({ ...manifest, workflow: workflowFile }),
    );
    updatedManifest = true;
  }

  return { workflowPath, updatedManifest };
}

/**
 * Añade un `.workpage` JSON mínimo dentro de un workspace existente.
 * Solo reescribe `workspace.json` → `workpage` si no hay primario o el archivo falta.
 */
export async function createWorkspaceWorkpage(
  app: App,
  workspaceFolder: string,
  title: string,
): Promise<{ workpagePath: string; updatedManifest: boolean }> {
  const folder = normalizePath(workspaceFolder.trim());
  if (!folder.startsWith(`${WORKSPACES_ROOT}/`)) {
    throw new Error(t("wsn.workpageInRoot"));
  }
  const manifestPath = normalizePath(`${folder}/${WORKSPACE_MANIFEST_NAME}`);
  const manifestFile = app.vault.getAbstractFileByPath(manifestPath);
  if (!(manifestFile instanceof TFile)) {
    throw new Error(t("wsn.noManifest", { manifest: WORKSPACE_MANIFEST_NAME, folder }));
  }

  const pageTitle = title.trim();
  if (!pageTitle) throw new Error(t("wsn.workpageNameRequired"));

  const manifest = parseWorkspaceManifest(await app.vault.read(manifestFile));
  const workpageFile = workpageFileFromTitle(pageTitle);
  const workpagePath = normalizePath(`${folder}/${workpageFile}`);
  if (app.vault.getAbstractFileByPath(workpagePath)) {
    throw new Error(t("wsn.alreadyExists", { path: workpagePath }));
  }

  const primary = manifest.workpage?.trim();
  const primaryExists = primary
    ? Boolean(app.vault.getAbstractFileByPath(normalizePath(`${folder}/${primary}`)))
    : false;
  const isPrimary = !primaryExists;

  await app.vault.create(workpagePath, minimalWorkpage(pageTitle));

  let updatedManifest = false;
  if (isPrimary) {
    await app.vault.modify(
      manifestFile,
      serializeWorkspaceManifest({ ...manifest, workpage: workpageFile }),
    );
    updatedManifest = true;
  }

  return { workpagePath, updatedManifest };
}
