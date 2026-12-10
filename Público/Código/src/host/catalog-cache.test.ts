import { describe, expect, mock, test } from "bun:test";
import type { ComposioTool, ComposioToolkitStatus } from "../integrations/others/composio/client";
import type { DiskAdapter } from "../core/runtime/cache/disk-cache";
import { DISK_CACHE_TTL_MS } from "../core/runtime/time/limits";
import type ComposioToolsPlugin from "../main";
import {
  clearCaches,
  getCacheInfo,
  invalidateToolkits,
  invalidateTools,
  loadToolkitsCache,
  loadToolsCache,
  persistToolkits,
  persistTools,
} from "./catalog-cache";

const tool: ComposioTool = {
  slug: "GMAIL_GET",
  name: "GMAIL_GET",
  description: "Perfil",
  tags: ["readOnlyHint"],
};
const toolkit: ComposioToolkitStatus = { slug: "gmail", name: "Gmail" };

function fakeAdapter(): DiskAdapter {
  const files = new Map<string, string | ArrayBuffer>();
  return {
    read: async (path) => {
      const value = files.get(path);
      if (typeof value !== "string") throw new Error("no existe");
      return value;
    },
    write: async (path, data) => {
      files.set(path, data);
    },
    readBinary: async (path) => {
      const value = files.get(path);
      if (!(value instanceof ArrayBuffer)) throw new Error("no existe");
      return value;
    },
    writeBinary: async (path, data) => {
      files.set(path, data);
    },
    remove: async (path) => {
      files.delete(path);
    },
    stat: async (path) => {
      const value = files.get(path);
      return value === undefined ? null : { size: value instanceof ArrayBuffer ? value.byteLength : value.length };
    },
  };
}

function fakePlugin(adapter: DiskAdapter) {
  const notifyToolsChanged = mock(() => {});
  const notifyToolkitsChanged = mock(() => {});
  const plugin = {
    app: { vault: { adapter } },
    manifest: { dir: "plugins/composio" },
    settings: { projectId: "proj", userId: "yo", toolkits: "github", sessionId: "s1" },
    tools: [] as ComposioTool[],
    toolsLoaded: false,
    toolsAt: 0,
    toolkits: [] as ComposioToolkitStatus[],
    toolkitsLoaded: false,
    toolkitsAt: 0,
    notifyToolsChanged,
    notifyToolkitsChanged,
  } as unknown as ComposioToolsPlugin & {
    tools: ComposioTool[];
    toolsLoaded: boolean;
    toolsAt: number;
    toolkits: ComposioToolkitStatus[];
    toolkitsLoaded: boolean;
    toolkitsAt: number;
  };
  return { plugin, notifyToolsChanged, notifyToolkitsChanged };
}

const toolsPath = "plugins/composio/tools-cache.json";
const toolkitsPath = "plugins/composio/toolkits-cache.json";

describe("caché de tools", () => {
  test("persiste y recupera los tools", async () => {
    const adapter = fakeAdapter();
    const fake = fakePlugin(adapter);
    const { plugin } = fake;
    plugin.tools = [tool];
    plugin.toolsAt = Date.now();

    await persistTools.call(plugin);
    plugin.tools = [];
    plugin.toolsLoaded = false;
    plugin.toolsAt = 0;
    await loadToolsCache.call(plugin);

    expect(plugin.tools).toEqual([tool]);
    expect(plugin.toolsLoaded).toBe(true);
    expect(plugin.toolsAt).toBeGreaterThan(0);
    expect(fake.notifyToolsChanged).toHaveBeenCalledTimes(1);
  });

  test("rechaza una caché de otra huella", async () => {
    const adapter = fakeAdapter();
    const { plugin } = fakePlugin(adapter);
    plugin.tools = [tool];
    plugin.toolsAt = Date.now();
    await persistTools.call(plugin);

    plugin.settings.userId = "otra";
    plugin.tools = [];
    plugin.toolsLoaded = false;
    await loadToolsCache.call(plugin);

    expect(plugin.tools).toEqual([]);
    expect(plugin.toolsLoaded).toBe(false);
  });

  test("separa la caché por URL, clave y filtro", async () => {
    const { plugin } = fakePlugin(fakeAdapter());
    plugin.settings.baseUrl = "https://example.test/api";
    plugin.settings.keyRevision = 1;
    for (const [field, value] of [["baseUrl", "https://other.example.test/api"], ["keyRevision", 2], ["toolkits", "notion"]] as const) {
      plugin.tools = [tool];
      plugin.toolsAt = Date.now();
      await persistTools.call(plugin);
      Object.assign(plugin.settings, { [field]: value });
      plugin.tools = [];
      await loadToolsCache.call(plugin);
      expect(plugin.tools).toEqual([]);
    }
  });

  test("rechaza una caché caducada", async () => {
    const adapter = fakeAdapter();
    const old = Date.now() - DISK_CACHE_TTL_MS - 1;
    await adapter.write(
      toolsPath,
      JSON.stringify({
        shape: 1,
        at: old,
        key: "proj|yo|github",
        items: [tool],
      }),
    );
    const { plugin } = fakePlugin(adapter);
    await loadToolsCache.call(plugin);
    expect(plugin.tools).toEqual([]);
  });

  test("invalida la caché en memoria y en disco", async () => {
    const adapter = fakeAdapter();
    await adapter.write(toolsPath, "{}");
    const { plugin } = fakePlugin(adapter);
    plugin.toolsLoaded = true;
    plugin.toolsAt = 99;

    invalidateTools.call(plugin);
    expect(plugin.toolsLoaded).toBe(false);
    expect(plugin.toolsAt).toBe(0);
    await Bun.sleep(0);
    expect(await adapter.stat(toolsPath)).toBeNull();
  });
});

describe("caché de toolkits", () => {
  test("persiste y recupera si la sesión coincide", async () => {
    const adapter = fakeAdapter();
    const fake = fakePlugin(adapter);
    const { plugin } = fake;
    plugin.toolkits = [toolkit];
    plugin.toolkitsAt = Date.now();

    await persistToolkits.call(plugin);
    plugin.toolkits = [];
    plugin.toolkitsLoaded = false;
    plugin.toolkitsAt = 0;
    await loadToolkitsCache.call(plugin);

    expect(plugin.toolkits).toEqual([toolkit]);
    expect(plugin.toolkitsLoaded).toBe(true);
    expect(fake.notifyToolkitsChanged).toHaveBeenCalledTimes(1);
  });

  test("rechaza la caché de otra sesión", async () => {
    const adapter = fakeAdapter();
    const { plugin } = fakePlugin(adapter);
    plugin.toolkits = [toolkit];
    plugin.toolkitsAt = Date.now();
    await persistToolkits.call(plugin);

    plugin.settings.sessionId = "s2";
    plugin.toolkits = [];
    plugin.toolkitsLoaded = false;
    await loadToolkitsCache.call(plugin);

    expect(plugin.toolkits).toEqual([]);
  });

  test("invalida y notifica", async () => {
    const adapter = fakeAdapter();
    await adapter.write(toolkitsPath, "{}");
    const fake = fakePlugin(adapter);
    const { plugin } = fake;
    plugin.toolkitsLoaded = true;
    plugin.toolkitsAt = 5;

    invalidateToolkits.call(plugin);
    expect(plugin.toolkitsLoaded).toBe(false);
    expect(plugin.toolkitsAt).toBe(0);
    expect(fake.notifyToolkitsChanged).toHaveBeenCalledTimes(1);
  });
});

describe("tamaño y borrado", () => {
  test("informa del tamaño y de las fechas", async () => {
    const adapter = fakeAdapter();
    await adapter.write(toolsPath, "12345");
    await adapter.write(toolkitsPath, "123");
    const { plugin } = fakePlugin(adapter);
    plugin.toolsAt = 7;
    plugin.toolkitsAt = 8;

    expect(await getCacheInfo.call(plugin)).toEqual({
      toolsBytes: 5,
      toolkitsBytes: 3,
      toolsAt: 7,
      toolkitsAt: 8,
    });
  });

  test("clearCaches borra las dos copias", async () => {
    const adapter = fakeAdapter();
    await adapter.write(toolsPath, "{}");
    await adapter.write(toolkitsPath, "{}");
    const { plugin } = fakePlugin(adapter);
    plugin.toolsAt = 1;
    plugin.toolkitsAt = 2;

    await clearCaches.call(plugin);
    expect(plugin.toolsAt).toBe(0);
    expect(plugin.toolkitsAt).toBe(0);
    expect(await adapter.stat(toolsPath)).toBeNull();
    expect(await adapter.stat(toolkitsPath)).toBeNull();
  });
});
