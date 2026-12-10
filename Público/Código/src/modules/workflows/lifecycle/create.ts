import { TFile, normalizePath, type App } from "obsidian";
import { t } from "../../../core/i18n";
import { ensureFolderTree } from "../../../core/runtime/vault-path";
import {
  canUseLogicalWorkflows,
  enclosingFolder,
  isUnderLogical,
  logicalRoot,
} from "../../vault-system/logical";
import type { VaultZone } from "../../vault-system/model/types";
import {
  WORKPAGE_FORMAT_VERSION,
  serializeWorkpageDocument,
} from "../../workpages/format";
import {
  buildWorkflowTemplate,
  type WorkflowTemplateId,
} from "../templates/catalog";
import { WORKFLOW_FILE_EXTENSION, WORKPAGE_FILE_EXTENSION } from "../shared/extensions";

export { canUseLogicalWorkflows };
export type { WorkflowTemplateId };

function slugifyName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9._-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function fileFromTitle(
  title: string,
  extension: string,
  requiredKey: "wsn.workflowNameRequired" | "wsn.workpageNameRequired",
  invalidKey: "wsn.workflowNameInvalid" | "wsn.workpageNameInvalid",
): string {
  let name = title.trim();
  if (!name) throw new Error(t(requiredKey));
  const suffix = `.${extension}`;
  if (name.toLowerCase().endsWith(suffix)) {
    name = name.slice(0, -suffix.length).trim();
  }
  const slug = slugifyName(name);
  if (!slug) throw new Error(t(invalidKey));
  return `${slug}.${extension}`;
}

export function workflowFileFromTitle(title: string): string {
  return fileFromTitle(title, WORKFLOW_FILE_EXTENSION, "wsn.workflowNameRequired", "wsn.workflowNameInvalid");
}

export function workpageFileFromTitle(title: string): string {
  return fileFromTitle(title, WORKPAGE_FILE_EXTENSION, "wsn.workpageNameRequired", "wsn.workpageNameInvalid");
}

function workflowIdFromFile(workflowFile: string): string {
  return workflowFile.replace(new RegExp(`\\.${WORKFLOW_FILE_EXTENSION}$`, "i"), "");
}

function resolveFolder(zone: VaultZone, folder?: string): string {
  const root = logicalRoot(zone);
  const extra = folder?.trim().replace(/^\/+|\/+$/g, "") ?? "";
  if (!extra) return root;
  const path = normalizePath(`${root}/${extra}`);
  if (!isUnderLogical(path)) throw new Error(t("wsn.workflowInRoot"));
  return path;
}

export async function openCreatedFile(app: App, path: string): Promise<void> {
  const file = app.vault.getAbstractFileByPath(path);
  if (file instanceof TFile) await app.workspace.getLeaf(true).openFile(file);
}

export async function openCreatedWorkflow(app: App, workflowPath: string): Promise<void> {
  await openCreatedFile(app, workflowPath);
}

/** Crea un `.workflow` bajo Lógica (carpeta libre opcional). */
export async function createLogicalWorkflow(
  app: App,
  options: {
    title: string;
    zone?: VaultZone;
    folder?: string;
    template?: WorkflowTemplateId;
  },
): Promise<{ workflowPath: string }> {
  const zone = options.zone ?? "public";
  const folder = resolveFolder(zone, options.folder);
  await ensureFolderTree(app.vault, folder);
  const workflowFile = workflowFileFromTitle(options.title);
  const workflowPath = normalizePath(`${folder}/${workflowFile}`);
  if (app.vault.getAbstractFileByPath(workflowPath)) {
    throw new Error(t("wsn.alreadyExists", { path: workflowPath }));
  }
  const id = workflowIdFromFile(workflowFile);
  const body = buildWorkflowTemplate(options.template ?? "blank", id);
  await app.vault.create(workflowPath, body);
  return { workflowPath };
}

/** Crea un `.workpage` bajo Lógica (carpeta libre opcional). */
export async function createLogicalWorkpage(
  app: App,
  options: {
    title: string;
    zone?: VaultZone;
    folder?: string;
  },
): Promise<{ workpagePath: string }> {
  const zone = options.zone ?? "public";
  const folder = resolveFolder(zone, options.folder);
  await ensureFolderTree(app.vault, folder);
  const pageTitle = options.title.trim();
  if (!pageTitle) throw new Error(t("wsn.workpageNameRequired"));
  const workpageFile = workpageFileFromTitle(pageTitle);
  const workpagePath = normalizePath(`${folder}/${workpageFile}`);
  if (app.vault.getAbstractFileByPath(workpagePath)) {
    throw new Error(t("wsn.alreadyExists", { path: workpagePath }));
  }
  const body = serializeWorkpageDocument({
    composioWorkpageVersion: WORKPAGE_FORMAT_VERSION,
    title: pageTitle,
    workflows: [],
  });
  await app.vault.create(workpagePath, body);
  return { workpagePath };
}

/** Si la selección actual está bajo Lógica, usa esa carpeta; si no, la raíz pública. */
export function defaultLogicalFolder(app: App): { zone: VaultZone; folder: string } {
  const file = app.workspace.getActiveFile();
  const path = file?.path ?? "";
  if (isUnderLogical(path)) {
    const folder = file && !path.endsWith("/") ? enclosingFolder(path) : path;
    const zone = path.startsWith(logicalRoot("private")) ? "private" : "public";
    const root = logicalRoot(zone);
    const relative = folder === root ? "" : folder.slice(root.length + 1);
    return { zone, folder: relative };
  }
  return { zone: "public", folder: "" };
}
