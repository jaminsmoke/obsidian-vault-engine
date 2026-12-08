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

/** Nombre de archivo `.workflow` a partir del título del modal. */
export function workflowFileFromTitle(title: string): string {
  let name = title.trim();
  if (!name) throw new Error("Indica un nombre para el workflow.");
  if (name.toLowerCase().endsWith(".workflow")) {
    name = name.slice(0, -".workflow".length).trim();
  }
  const slug = slugifyWorkspaceName(name);
  if (!slug) throw new Error("El nombre del workflow no es válido.");
  return `${slug}.workflow`;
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
  const slug = workflowFile.replace(/\.workflow$/i, "");
  if (isPrimary) return manifestId;
  return `${manifestId}.${slug}`;
}

/** Nombre de archivo `.workpage` a partir del título del modal. */
export function workpageFileFromTitle(title: string): string {
  let name = title.trim();
  if (!name) throw new Error("Indica un nombre para la work page.");
  if (name.toLowerCase().endsWith(".workpage")) {
    name = name.slice(0, -".workpage".length).trim();
  }
  const slug = slugifyWorkspaceName(name);
  if (!slug) throw new Error("El nombre de la work page no es válido.");
  return `${slug}.workpage`;
}
