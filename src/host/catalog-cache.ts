import type { ComposioTool, ComposioToolkitStatus } from "../core/composio/client";
import { DiskCache, loadCacheItems } from "../core/runtime/cache/disk-cache";
import { DISK_CACHE_TTL_MS } from "../core/runtime/time/limits";
import { TOOL_CACHE_SHAPE, compactTool } from "../core/composio/tools/tool-cache";
import type ComposioToolsPlugin from "../main";

type ToolsMeta = { shape?: number; at?: number; key?: string; items?: ComposioTool[] };
type ToolkitsMeta = { at?: number; sessionId?: string; items?: ComposioToolkitStatus[] };

type CacheSpec<T, M extends { at?: number; items?: T[] }> = {
  disk: (plugin: ComposioToolsPlugin) => DiskCache;
  accepts: (plugin: ComposioToolsPlugin, meta: M) => boolean;
  apply: (plugin: ComposioToolsPlugin, items: T[], at: number) => void;
  build: (plugin: ComposioToolsPlugin) => M;
  reset: (plugin: ComposioToolsPlugin) => void;
  notify: (plugin: ComposioToolsPlugin) => void;
};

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

const toolsCache: CacheSpec<ComposioTool, ToolsMeta> = {
  disk: toolsDisk,
  accepts: (plugin, meta) =>
    meta.shape === TOOL_CACHE_SHAPE && meta.key === toolsFingerprint(plugin),
  apply: (plugin, items, at) => {
    plugin.tools = items;
    plugin.toolsLoaded = true;
    plugin.toolsAt = at;
  },
  build: (plugin) => ({
    shape: TOOL_CACHE_SHAPE,
    at: plugin.toolsAt,
    key: toolsFingerprint(plugin),
    items: plugin.tools.map(compactTool),
  }),
  reset: (plugin) => {
    plugin.toolsLoaded = false;
    plugin.toolsAt = 0;
  },
  notify: (plugin) => plugin.notifyToolsChanged(),
};

const toolkitsCache: CacheSpec<ComposioToolkitStatus, ToolkitsMeta> = {
  disk: toolkitsDisk,
  accepts: (plugin, meta) =>
    Boolean(meta.sessionId) && meta.sessionId === plugin.settings.sessionId,
  apply: (plugin, items, at) => {
    plugin.toolkits = items;
    plugin.toolkitsLoaded = true;
    plugin.toolkitsAt = at;
  },
  build: (plugin) => ({
    at: plugin.toolkitsAt,
    sessionId: plugin.settings.sessionId,
    items: plugin.toolkits,
  }),
  reset: (plugin) => {
    plugin.toolkitsLoaded = false;
    plugin.toolkitsAt = 0;
  },
  notify: (plugin) => plugin.notifyToolkitsChanged(),
};

async function loadCache<T, M extends { at?: number; items?: T[] }>(
  plugin: ComposioToolsPlugin,
  spec: CacheSpec<T, M>,
): Promise<void> {
  const cached = await loadCacheItems<T, M>(
    spec.disk(plugin),
    DISK_CACHE_TTL_MS,
    (meta: M) => spec.accepts(plugin, meta),
  );
  if (!cached) return;
  spec.apply(plugin, cached.items, cached.at);
  spec.notify(plugin);
}

async function persistCache<T, M extends { at?: number; items?: T[] }>(
  plugin: ComposioToolsPlugin,
  spec: CacheSpec<T, M>,
): Promise<void> {
  await spec.disk(plugin).write(JSON.stringify(spec.build(plugin)));
}

function invalidateCache<T, M extends { at?: number; items?: T[] }>(
  plugin: ComposioToolsPlugin,
  spec: CacheSpec<T, M>,
  notify = false,
): void {
  spec.reset(plugin);
  void spec.disk(plugin).remove();
  if (notify) spec.notify(plugin);
}

export async function loadToolsCache(this: ComposioToolsPlugin): Promise<void> {
  await loadCache(this, toolsCache);
}

export async function persistTools(this: ComposioToolsPlugin): Promise<void> {
  await persistCache(this, toolsCache);
}

export function invalidateTools(this: ComposioToolsPlugin): void {
  invalidateCache(this, toolsCache);
}

export async function loadToolkitsCache(this: ComposioToolsPlugin): Promise<void> {
  await loadCache(this, toolkitsCache);
}

export async function persistToolkits(this: ComposioToolsPlugin): Promise<void> {
  await persistCache(this, toolkitsCache);
}

export function invalidateToolkits(this: ComposioToolsPlugin): void {
  invalidateCache(this, toolkitsCache, true);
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
