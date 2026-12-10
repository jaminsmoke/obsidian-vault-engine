import type { ComposioTool, ComposioToolkitStatus } from "../integrations/others/composio/client";
import { DiskCache, loadCacheItems } from "../core/runtime/cache/disk-cache";
import { DISK_CACHE_TTL_MS } from "../core/runtime/time/limits";
import { TOOL_CACHE_SHAPE, compactTool } from "../integrations/others/composio/tools/tool-cache";
import { connectionKey, toolCatalogKey } from "../integrations/others/composio/tools/catalog-key";
import type ComposioToolsPlugin from "../main";
import { catalogRequests } from "./catalog-requests";

type ToolsMeta = { shape?: number; at?: number; key?: string; items?: ComposioTool[] };
type ToolkitsMeta = { at?: number; sessionId?: string; key?: string; items?: ComposioToolkitStatus[] };

type CacheSpec<T, M extends { at?: number; items?: T[] }> = {
  disk: (plugin: ComposioToolsPlugin) => DiskCache;
  accepts: (plugin: ComposioToolsPlugin, meta: M) => boolean;
  apply: (plugin: ComposioToolsPlugin, items: T[], at: number) => void;
  build: (plugin: ComposioToolsPlugin) => M;
  reset: (plugin: ComposioToolsPlugin) => void;
  notify: (plugin: ComposioToolsPlugin) => void;
  changes: WeakMap<ComposioToolsPlugin, Promise<void>>;
};

function toolsDisk(plugin: ComposioToolsPlugin): DiskCache {
  return new DiskCache(plugin.app.vault.adapter, plugin.manifest.dir, "tools-cache.json", true);
}

function toolkitsDisk(plugin: ComposioToolsPlugin): DiskCache {
  return new DiskCache(plugin.app.vault.adapter, plugin.manifest.dir, "toolkits-cache.json");
}

const toolsCache: CacheSpec<ComposioTool, ToolsMeta> = {
  disk: toolsDisk,
  changes: new WeakMap(),
  accepts: (plugin, meta) =>
    meta.shape === TOOL_CACHE_SHAPE && meta.key === toolCatalogKey(plugin.settings),
  apply: (plugin, items, at) => {
    plugin.tools = items;
    plugin.toolsLoaded = true;
    plugin.toolsAt = at;
  },
  build: (plugin) => ({
    shape: TOOL_CACHE_SHAPE,
    at: plugin.toolsAt,
    key: toolCatalogKey(plugin.settings),
    items: plugin.tools.map(compactTool),
  }),
  reset: (plugin) => {
    plugin.tools = [];
    plugin.toolsLoaded = false;
    plugin.toolsAt = 0;
  },
  notify: (plugin) => plugin.notifyToolsChanged(),
};

const toolkitsCache: CacheSpec<ComposioToolkitStatus, ToolkitsMeta> = {
  disk: toolkitsDisk,
  changes: new WeakMap(),
  accepts: (plugin, meta) =>
    Boolean(meta.sessionId) && meta.sessionId === plugin.settings.sessionId
    && meta.key === connectionKey(plugin.settings),
  apply: (plugin, items, at) => {
    plugin.toolkits = items;
    plugin.toolkitsLoaded = true;
    plugin.toolkitsAt = at;
  },
  build: (plugin) => ({
    at: plugin.toolkitsAt,
    sessionId: plugin.settings.sessionId,
    key: connectionKey(plugin.settings),
    items: plugin.toolkits,
  }),
  reset: (plugin) => {
    plugin.toolkits = [];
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

function persistCache<T, M extends { at?: number; items?: T[] }>(
  plugin: ComposioToolsPlugin,
  spec: CacheSpec<T, M>,
): Promise<void> {
  const document = JSON.stringify(spec.build(plugin));
  return queueDiskChange(plugin, spec, (disk) => disk.write(document));
}

function queueDiskChange<T, M extends { at?: number; items?: T[] }>(
  plugin: ComposioToolsPlugin,
  spec: CacheSpec<T, M>,
  change: (disk: DiskCache) => Promise<void>,
): Promise<void> {
  const disk = spec.disk(plugin);
  const next = (spec.changes.get(plugin) ?? Promise.resolve()).then(() => change(disk));
  spec.changes.set(plugin, next);
  return next;
}

export async function loadToolsCache(this: ComposioToolsPlugin): Promise<void> {
  await loadCache(this, toolsCache);
}

export async function persistTools(this: ComposioToolsPlugin): Promise<void> {
  await persistCache(this, toolsCache);
}

export function invalidateTools(this: ComposioToolsPlugin): void {
  catalogRequests(this).tools.invalidate();
  toolsCache.reset(this);
  void queueDiskChange(this, toolsCache, (disk) => disk.remove());
  toolsCache.notify(this);
}

export async function loadToolkitsCache(this: ComposioToolsPlugin): Promise<void> {
  await loadCache(this, toolkitsCache);
}

export async function persistToolkits(this: ComposioToolsPlugin): Promise<void> {
  await persistCache(this, toolkitsCache);
}

export function invalidateToolkits(this: ComposioToolsPlugin): void {
  catalogRequests(this).toolkits.invalidate();
  toolkitsCache.reset(this);
  void queueDiskChange(this, toolkitsCache, (disk) => disk.remove());
  toolkitsCache.notify(this);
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
  const pending = catalogRequests(this);
  pending.tools.invalidate();
  pending.toolkits.invalidate();
  this.toolkitsAt = 0;
  this.toolsAt = 0;
  await Promise.all([
    queueDiskChange(this, toolkitsCache, (disk) => disk.remove()),
    queueDiskChange(this, toolsCache, (disk) => disk.remove()),
  ]);
}
