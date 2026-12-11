import { describe, expect, test } from "bun:test";
import type { RuleEvalAdapter } from "./types";
import { walkFolders, type WalkSignal } from "./walk";

type Tree = Record<string, { files: string[]; folders: string[] }>;

function treeAdapter(tree: Tree, options: { configDir?: string; failOn?: string } = {}) {
  const listed: string[] = [];
  const adapter: RuleEvalAdapter = {
    list: async (path) => {
      listed.push(path);
      if (path === options.failOn) throw new Error(`no se puede listar ${path}`);
      return tree[path] ?? { files: [], folders: [] };
    },
    read: async () => "",
    ...(options.configDir !== undefined ? { getConfigDir: () => options.configDir as string } : {}),
  };
  return { adapter, listed };
}

const TREE: Tree = {
  "": { files: ["raiz.md"], folders: ["a", "b", "node_modules", ".obsidian", "dist"] },
  a: { files: ["a/1.md", "a/2.md"], folders: ["a/sub", "a/.git"] },
  b: { files: ["b/3.md"], folders: [] },
  "a/sub": { files: ["a/sub/4.md"], folders: [] },
  node_modules: { files: ["node_modules/x.js"], folders: [] },
  ".obsidian": { files: [".obsidian/app.json"], folders: [] },
  dist: { files: ["dist/main.js"], folders: [] },
  "a/.git": { files: ["a/.git/HEAD"], folders: [] },
};

async function collect(
  adapter: RuleEvalAdapter,
  scope: string,
  onFile?: (file: string, seen: string[]) => WalkSignal,
): Promise<{ seen: string[]; partial: boolean }> {
  const seen: string[] = [];
  const { partial } = await walkFolders(adapter, scope, {
    onFile: (file) => {
      seen.push(file);
      return onFile?.(file, seen);
    },
  });
  return { seen, partial };
}

describe("walkFolders (P231)", () => {
  test("recorre en BFS: archivos de cada carpeta antes que los de sus subcarpetas", async () => {
    const { adapter, listed } = treeAdapter(TREE, { configDir: ".obsidian" });
    const result = await collect(adapter, "");
    expect(result.seen).toEqual(["raiz.md", "a/1.md", "a/2.md", "b/3.md", "a/sub/4.md"]);
    expect(result.partial).toBe(false);
    expect(listed).toEqual(["", "a", "b", "a/sub"]);
  });

  test("salta carpetas de ruido en cualquier nivel y el configDir del adapter", async () => {
    const { adapter, listed } = treeAdapter(TREE, { configDir: ".obsidian" });
    await collect(adapter, "");
    for (const noise of ["node_modules", "dist", "a/.git", ".obsidian"]) {
      expect(listed).not.toContain(noise);
    }
  });

  test("sin configDir en el adapter, esa carpeta no es ruido", async () => {
    const { adapter } = treeAdapter(TREE);
    const { seen } = await collect(adapter, "");
    expect(seen).toContain(".obsidian/app.json");
  });

  test("empieza en el ámbito indicado", async () => {
    const { adapter, listed } = treeAdapter(TREE);
    const { seen, partial } = await collect(adapter, "a");
    expect(seen).toEqual(["a/1.md", "a/2.md", "a/sub/4.md"]);
    expect(partial).toBe(false);
    expect(listed[0]).toBe("a");
  });

  test('"stop" corta en seco y marca parcial', async () => {
    const { adapter, listed } = treeAdapter(TREE);
    const result = await collect(adapter, "", (_file, seen) => (seen.length >= 2 ? "stop" : undefined));
    expect(result.seen).toEqual(["raiz.md", "a/1.md"]);
    expect(result.partial).toBe(true);
    expect(listed).toEqual(["", "a"]);
  });

  test('"stop" en el último archivo también es parcial (el tope decide el evaluador)', async () => {
    const { adapter } = treeAdapter({ "": { files: ["uno.md"], folders: [] } });
    const result = await collect(adapter, "", () => "stop");
    expect(result).toEqual({ seen: ["uno.md"], partial: true });
  });

  test("una carpeta que no se puede listar corta y marca parcial", async () => {
    const { adapter, listed } = treeAdapter(TREE, { failOn: "a" });
    const result = await collect(adapter, "");
    expect(result.seen).toEqual(["raiz.md"]);
    expect(result.partial).toBe(true);
    expect(listed).toEqual(["", "a"]);
  });

  test("onFile asíncrono se espera en orden", async () => {
    const { adapter } = treeAdapter(TREE, { configDir: ".obsidian" });
    const order: string[] = [];
    await walkFolders(adapter, "b", {
      onFile: async (file) => {
        await Promise.resolve();
        order.push(file);
        return undefined;
      },
    });
    expect(order).toEqual(["b/3.md"]);
  });

  test("ámbito vacío sin contenido no es parcial", async () => {
    const { adapter } = treeAdapter({});
    expect(await collect(adapter, "")).toEqual({ seen: [], partial: false });
  });
});
