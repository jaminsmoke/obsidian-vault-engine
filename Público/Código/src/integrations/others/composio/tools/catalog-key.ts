import type { VaultEngineSettings } from "../../../../core/plugin-settings";

type Connection = Pick<VaultEngineSettings, "baseUrl" | "projectId" | "keyRevision" | "userId">;

export function connectionKey(settings: Connection): string {
  return JSON.stringify([settings.baseUrl, settings.projectId, settings.keyRevision, settings.userId.trim() || "obsidian-user"]);
}

export function toolCatalogKey(settings: Connection & Pick<VaultEngineSettings, "toolkits">): string {
  return JSON.stringify([connectionKey(settings), toolCatalogFilter(settings.toolkits)]);
}

export function toolCatalogFilter(filter: string): string[] {
  return filter.split(",").map((slug) => slug.trim()).filter(Boolean);
}
