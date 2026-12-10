import { t, type MessageKey } from "../../../../core/i18n";
import {
  WORKFLOW_FILE_EXTENSION,
  WORKPAGE_FILE_EXTENSION,
} from "../../workflows/shared/extensions";

/** Workspaces activos: interruptor + Project API key configurada. */
export function canUseWorkspaces(settings: {
  workspacesEnabled: boolean;
  projectApiKey: string;
}): boolean {
  return settings.workspacesEnabled && Boolean(settings.projectApiKey.trim());
}

export function slugifyWorkspaceName(name: string): string {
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
  errors: { required: MessageKey; invalid: MessageKey },
): string {
  let name = title.trim();
  if (!name) throw new Error(t(errors.required));
  const suffix = `.${extension}`;
  if (name.toLowerCase().endsWith(suffix)) {
    name = name.slice(0, -suffix.length).trim();
  }
  const slug = slugifyWorkspaceName(name);
  if (!slug) throw new Error(t(errors.invalid));
  return `${slug}.${extension}`;
}

/** Nombre de archivo `.workflow` a partir del título del modal. */
export function workflowFileFromTitle(title: string): string {
  return fileFromTitle(title, WORKFLOW_FILE_EXTENSION, {
    required: "wsn.workflowNameRequired",
    invalid: "wsn.workflowNameInvalid",
  });
}

/**
 * Identificador del nodo start: el del manifiesto si es el primario;
 * si no, `manifiesto.slug-del-archivo`.
 */
export function workflowIdForFile(
  manifestId: string,
  workflowFile: string,
  isPrimary: boolean,
): string {
  const slug = workflowFile.replace(
    new RegExp(`\\.${WORKFLOW_FILE_EXTENSION}$`, "i"),
    "",
  );
  if (isPrimary) return manifestId;
  return `${manifestId}.${slug}`;
}

/** Nombre de archivo `.workpage` a partir del título del modal. */
export function workpageFileFromTitle(title: string): string {
  return fileFromTitle(title, WORKPAGE_FILE_EXTENSION, {
    required: "wsn.workpageNameRequired",
    invalid: "wsn.workpageNameInvalid",
  });
}
