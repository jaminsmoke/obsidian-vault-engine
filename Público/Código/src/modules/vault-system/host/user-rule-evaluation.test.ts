import { describe, expect, test } from "bun:test";
import { countLines, type RuleEvalAdapter } from "../evaluation/types";
import { evaluateMarkdownClean, evaluateMaxLines } from "../evaluation/files";

function fakeAdapter(files: Record<string, string>, configDir?: string): RuleEvalAdapter {
  const foldersOf = (path: string): string[] => {
    const out = new Set<string>();
    for (const file of Object.keys(files)) {
      const rel = path ? file.slice(path.length + 1) : file;
      const slash = rel.indexOf("/");
      if (slash >= 0) out.add(path ? `${path}/${rel.slice(0, slash)}` : rel.slice(0, slash));
    }
    return [...out];
  };
  return {
    list: async (path) => ({
      files: Object.keys(files).filter((file) =>
        path
          ? file.startsWith(`${path}/`) && !file.slice(path.length + 1).includes("/")
          : !file.includes("/"),
      ),
      folders: foldersOf(path),
    }),
    read: async (path) => {
      const content = files[path];
      if (content === undefined) throw new Error(`no existe ${path}`);
      return content;
    },
    stat: async (path) => {
      const content = files[path];
      return content === undefined ? null : { size: content.length };
    },
    ...(configDir !== undefined ? { getConfigDir: () => configDir } : {}),
  };
}

const lines = (n: number) => Array.from({ length: n }, () => "x").join("\n");

describe("countLines", () => {
  test("cuenta líneas sin contar el salto final", () => {
    expect(countLines("")).toBe(0);
    expect(countLines("a")).toBe(1);
    expect(countLines("a\nb\n")).toBe(2);
    expect(countLines("a\nb")).toBe(2);
  });
});

describe("evaluateMaxLines", () => {
  test("cumple cuando ningún archivo supera el límite", async () => {
    const adapter = fakeAdapter({ "a.md": lines(3), "sub/b.md": lines(5) });
    const result = await evaluateMaxLines(adapter, "", 10);
    expect(result.status).toBe("ok");
    expect(result.scanned).toBe(2);
    expect(result.violationCount).toBe(0);
  });

  test("detecta ofensores ordenados por líneas", async () => {
    const adapter = fakeAdapter({
      "a.md": lines(30),
      "sub/b.md": lines(50),
      "sub/c.md": lines(2),
    });
    const result = await evaluateMaxLines(adapter, "", 10);
    expect(result.status).toBe("fail");
    expect(result.violationCount).toBe(2);
    expect(result.offenders.map((o) => o.path)).toEqual(["sub/b.md", "a.md"]);
  });

  test("salta ruido y binarios", async () => {
    const adapter = fakeAdapter({
      "ok.md": lines(2),
      "node_modules/dep/index.js": lines(999),
      "img.png": lines(999),
      "bin.dat": "a\0b",
    });
    const result = await evaluateMaxLines(adapter, "", 10);
    expect(result.status).toBe("ok");
    expect(result.scanned).toBe(1);
  });

  test("al alcanzar el tope el resultado es parcial, nunca ok", async () => {
    const adapter = fakeAdapter({ "a.md": lines(1), "b.md": lines(1), "c.md": lines(1) });
    const result = await evaluateMaxLines(adapter, "", 10, { cap: 2 });
    expect(result.status).toBe("unknown");
    expect(result.partial).toBe(true);
    expect(result.scanned).toBeLessThanOrEqual(2);
  });

  test("salta la carpeta de config real vía getConfigDir, sin literal fijo (P219)", async () => {
    const adapter = fakeAdapter(
      {
        "ok.md": lines(2),
        ".config-personal/grande.md": lines(999),
        ".obsidian/otra.md": lines(999),
      },
      ".config-personal",
    );
    const result = await evaluateMaxLines(adapter, "", 10);
    expect(result.status).toBe("fail");
    expect(result.scanned).toBe(2);
    expect(result.offenders.map((o) => o.path)).toEqual([".obsidian/otra.md"]);
  });

  test("respeta el subárbol del ámbito", async () => {
    const adapter = fakeAdapter({
      "Privado/grande.md": lines(99),
      "Público/peque.md": lines(1),
    });
    const result = await evaluateMaxLines(adapter, "Público", 10);
    expect(result.status).toBe("ok");
    expect(result.scanned).toBe(1);
  });
});

describe("evaluateMarkdownClean", () => {
  test("detecta espacios finales, tabs de sangría, blancos de más y encabezados", async () => {
    const adapter = fakeAdapter({
      "nota.md": "# Título\ntexto con espacio final   \n\tindentado\n\n\n\n#SinEspacio\n",
      "bien.md": "# Bien\n\ntexto\n",
      "codigo.ts": "#no-es-markdown ",
    });
    const result = await evaluateMarkdownClean(adapter, "", 2);
    expect(result.status).toBe("fail");
    expect(result.scanned).toBe(2);
    expect(result.violationCount).toBe(4);
    expect(result.offenders.map((o) => o.lines)).toEqual([2, 3, 4, 7]);
  });

  test("sin hallazgos devuelve ok y respeta el ámbito", async () => {
    const adapter = fakeAdapter({
      "Privado/sucio.md": "#SinEspacio",
      "Público/limpio.md": "# Bien\n\ntexto\n",
    });
    const result = await evaluateMarkdownClean(adapter, "Público", 2);
    expect(result.status).toBe("ok");
    expect(result.scanned).toBe(1);
  });
});
