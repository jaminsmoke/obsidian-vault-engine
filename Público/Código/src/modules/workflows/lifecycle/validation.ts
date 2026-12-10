import { t } from "../../../core/i18n";
import { logicalRoot } from "../../vault-system/logical";
import type { VaultZone } from "../../vault-system/model/types";
import { WORKFLOW_FILE_EXTENSION, WORKPAGE_FILE_EXTENSION } from "../shared/extensions";

function fileFromTitle(
  title: string,
  extension: string,
  requiredKey: "wsn.workflowNameRequired" | "wsn.workpageNameRequired",
  invalidKey: "wsn.workflowNameInvalid" | "wsn.workpageNameInvalid",
): string {
  let name = title.trim();
  if (!name) throw new Error(t(requiredKey));
  const suffix = `.${extension}`;
  if (name.toLowerCase().endsWith(suffix)) name = name.slice(0, -suffix.length).trim();
  const slug = name.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/\s+/g, "-").replace(/[^a-z0-9._-]/g, "")
    .replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!/[a-z0-9]/.test(slug)) throw new Error(t(invalidKey));
  return `${slug}.${extension}`;
}

export function workflowFileFromTitle(title: string): string {
  return fileFromTitle(title, WORKFLOW_FILE_EXTENSION, "wsn.workflowNameRequired", "wsn.workflowNameInvalid");
}

/** Nombre de archivo resultante, o null si el título no produce uno válido. */
export function workflowFilePreview(title: string): string | null {
  try {
    return workflowFileFromTitle(title);
  } catch {
    return null;
  }
}

/** True si normalizar cambia el texto escrito (sin extensión). */
export function workflowTitleChanges(title: string, fileName: string): boolean {
  const typed = title.trim().replace(/\.workflow$/i, "").trim();
  const saved = fileName.replace(/\.workflow$/i, "");
  return typed !== "" && typed.toLowerCase() !== saved;
}

export function workpageFileFromTitle(title: string): string {
  return fileFromTitle(title, WORKPAGE_FILE_EXTENSION, "wsn.workpageNameRequired", "wsn.workpageNameInvalid");
}

/** Acepta únicamente segmentos relativos de carpeta y conserva la zona elegida. */
export function resolveLogicalFolder(zone: VaultZone, folder?: string): string {
  const root = logicalRoot(zone);
  const extra = folder?.trim() ?? "";
  if (!extra) return root;
  const parts = extra.split("/");
  if (extra.includes("\\") || parts.some((part) => !part || part === "." || part === ".."
    || part !== part.trim() || /[:*?"<>|]/.test(part)
    || Array.from(part).some((character) => character.charCodeAt(0) < 32))) {
    throw new Error(t("wsn.folderInvalid"));
  }
  return `${root}/${parts.join("/")}`;
}

export async function validateWorkflowCreation(
  options: { title: string; zone?: VaultZone; folder?: string },
  exists: (path: string) => Promise<boolean>,
): Promise<{ folder: string; workflowFile: string; workflowPath: string }> {
  const workflowFile = workflowFileFromTitle(options.title);
  const folder = resolveLogicalFolder(options.zone ?? "public", options.folder);
  const workflowPath = `${folder}/${workflowFile}`;
  if (await exists(workflowPath)) throw new Error(t("wsn.alreadyExists", { path: workflowPath }));
  return { folder, workflowFile, workflowPath };
}
