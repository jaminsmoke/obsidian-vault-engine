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
