import type { ComposioTool, ComposioToolkitStatus } from "../api/composio";
import { DiskCache, loadCacheItems } from "../lib/disk-cache";
import { DISK_CACHE_TTL_MS } from "../lib/limits";
import { TOOL_CACHE_SHAPE, compactTool } from "../lib/tool-cache";
import type ComposioToolsPlugin from "../main";

type ToolsMeta = { shape?: number; at?: number; key?: string; items?: ComposioTool[] };
type ToolkitsMeta = { at?: number; sessionId?: string; items?: ComposioToolkitStatus[] };

function toolsDisk(plugin: ComposioToolsPlugin): DiskCache {
  return new DiskCache(plugin.app.vault.adapter, plugin.manifest.dir, "tools-cache.json", true);
}

function toolkitsDisk(plugin: ComposioToolsPlugin): DiskCache {
  return new DiskCache(plugin.app.vault.adapter, plugin.manifest.dir, "toolkits-cache.json");
}

function toolsFingerprint(plugin: ComposioToolsPlugin): string {
  const { projectId, userId, toolkits } = plugin.settings;
  return `${projectId}|${userId}|${toolkits}`;
}

export async function loadToolsCache(this: ComposioToolsPlugin): Promise<void> {
  const cached = await loadCacheItems<ComposioTool, ToolsMeta>(
    toolsDisk(this),
    DISK_CACHE_TTL_MS,
    (meta) => meta.shape === TOOL_CACHE_SHAPE && meta.key === toolsFingerprint(this),
  );
  if (!cached) return;
  this.tools = cached.items;
  this.toolsLoaded = true;
  this.toolsAt = cached.at;
  this.notifyToolsChanged();
}

export async function persistTools(this: ComposioToolsPlugin): Promise<void> {
  await toolsDisk(this).write(
    JSON.stringify({
      shape: TOOL_CACHE_SHAPE,
      at: this.toolsAt,
      key: toolsFingerprint(this),
      items: this.tools.map(compactTool),
    }),
  );
}

export function invalidateTools(this: ComposioToolsPlugin): void {
  this.toolsLoaded = false;
  this.toolsAt = 0;
  void toolsDisk(this).remove();
}

export async function loadToolkitsCache(this: ComposioToolsPlugin): Promise<void> {
  const cached = await loadCacheItems<ComposioToolkitStatus, ToolkitsMeta>(
    toolkitsDisk(this),
    DISK_CACHE_TTL_MS,
    (meta) => Boolean(meta.sessionId) && meta.sessionId === this.settings.sessionId,
  );
  if (!cached) return;
  this.toolkits = cached.items;
  this.toolkitsLoaded = true;
  this.toolkitsAt = cached.at;
  this.notifyToolkitsChanged();
}

export async function persistToolkits(this: ComposioToolsPlugin): Promise<void> {
  await toolkitsDisk(this).write(
    JSON.stringify({
      at: this.toolkitsAt,
      sessionId: this.settings.sessionId,
      items: this.toolkits,
    }),
  );
}

export function invalidateToolkits(this: ComposioToolsPlugin): void {
  this.toolkitsLoaded = false;
  this.toolkitsAt = 0;
  void toolkitsDisk(this).remove();
  this.notifyToolkitsChanged();
}

export async function getCacheInfo(this: ComposioToolsPlugin): Promise<{
  toolkitsBytes: number;
  toolsBytes: number;
  toolkitsAt: number;
  toolsAt: number;
}> {
  return {
    toolkitsBytes: await toolkitsDisk(this).size(),
    toolsBytes: await toolsDisk(this).size(),
    toolkitsAt: this.toolkitsAt,
    toolsAt: this.toolsAt,
  };
}

/** Borra las copias en disco; la sesión del panel sigue en memoria. */
export async function clearCaches(this: ComposioToolsPlugin): Promise<void> {
  this.toolkitsAt = 0;
  this.toolsAt = 0;
  await Promise.all([toolkitsDisk(this).remove(), toolsDisk(this).remove()]);
}
