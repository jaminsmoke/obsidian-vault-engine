import { describe, expect, test } from "bun:test";
import { DiskCache, loadCacheItems, type DiskAdapter } from "../src/lib/disk-cache";

function fakeAdapter(files: Map<string, string>): DiskAdapter {
  return {
    read: async (path) => {
      const value = files.get(path);
      if (value === undefined) throw new Error("ENOENT");
      return value;
    },
    write: async (path, data) => {
      files.set(path, data);
    },
    readBinary: async () => {
      throw new Error("ENOENT");
    },
    writeBinary: async () => {
      throw new Error("sin binario");
    },
    remove: async (path) => {
      if (!files.delete(path)) throw new Error("ENOENT");
    },
    stat: async (path) => {
      const value = files.get(path);
      return value === undefined ? null : { size: value.length };
    },
  };
}

describe("DiskCache", () => {
  test("escribe, lee, mide y borra un JSON plano", async () => {
    const files = new Map<string, string>();
    const cache = new DiskCache(fakeAdapter(files), "plugin", "toolkits-cache.json");
    await cache.write('{"a":1}');
    expect(files.get("plugin/toolkits-cache.json")).toBe('{"a":1}');
    expect(await cache.read()).toBe('{"a":1}');
    expect(await cache.size()).toBe(7);
    await cache.remove();
    expect(files.size).toBe(0);
    expect(await cache.read()).toBeNull();
    expect(await cache.size()).toBe(0);
  });

  test("sin carpeta no hace nada", async () => {
    const files = new Map<string, string>();
    const cache = new DiskCache(fakeAdapter(files), undefined, "x.json", true);
    await cache.write("{}");
    expect(files.size).toBe(0);
    expect(await cache.read()).toBeNull();
    expect(cache.paths()).toEqual([]);
  });

  test("con gzip sin zlib cae al JSON antiguo", async () => {
    const files = new Map<string, string>();
    const cache = new DiskCache(fakeAdapter(files), "plugin", "tools-cache.json", true);
    expect(cache.paths()).toEqual(["plugin/tools-cache.json.gz", "plugin/tools-cache.json"]);
    await cache.write('{"b":2}');
    expect(files.get("plugin/tools-cache.json")).toBe('{"b":2}');
    expect(await cache.read()).toBe('{"b":2}');
  });
});

describe("loadCacheItems", () => {
  const now = 1_000_000;
  const cacheWith = async (payload: unknown): Promise<DiskCache> => {
    const files = new Map([["d/c.json", JSON.stringify(payload)]]);
    return new DiskCache(fakeAdapter(files), "d", "c.json");
  };

  test("devuelve los elementos vigentes que acepta la cabecera", async () => {
    const cache = await cacheWith({ at: now - 10, key: "k", items: [1, 2] });
    const loaded = await loadCacheItems<number, { at?: number; key?: string; items?: number[] }>(
      cache,
      100,
      (meta) => meta.key === "k",
      now,
    );
    expect(loaded).toEqual({ at: now - 10, items: [1, 2] });
  });

  test("descarta caducadas, rechazadas, vacías o ilegibles", async () => {
    const accept = () => true;
    expect(await loadCacheItems(await cacheWith({ at: now - 100, items: [1] }), 100, accept, now)).toBeNull();
    expect(await loadCacheItems(await cacheWith({ at: now, items: [1] }), 100, () => false, now)).toBeNull();
    expect(await loadCacheItems(await cacheWith({ at: now, items: [] }), 100, accept, now)).toBeNull();
    expect(await loadCacheItems(await cacheWith({ at: now }), 100, accept, now)).toBeNull();
    const empty = new DiskCache(fakeAdapter(new Map()), "d", "c.json");
    expect(await loadCacheItems(empty, 100, accept, now)).toBeNull();
  });
});
