import { describe, expect, test } from "bun:test";
import {
  decideLintRun,
  evaluateLintClean,
  resolveLintCommand,
  type LintExec,
} from "../evaluation/lint";
import { evaluateLinkCheck } from "../evaluation/links";
import type { RuleEvalAdapter } from "../evaluation/types";

function fakeAdapter(files: Record<string, string>): RuleEvalAdapter {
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
  };
}

describe("evaluateLinkCheck", () => {
  test("resuelve wikilinks por nombre y relativos; marca los rotos", async () => {
    const adapter = fakeAdapter({
      "Lógica/nota.md": "Ver [[Destino]] y [[Inexistente]] y [ok](./otra.md) [mal](./falta.md)",
      "Lógica/Destino.md": "hola",
      "Lógica/otra.md": "hola",
    });
    const result = await evaluateLinkCheck(adapter, "Lógica");
    expect(result.status).toBe("fail");
    expect(result.violationCount).toBe(2);
    expect(result.offenders.map((o) => o.target)).toEqual(["./falta.md", "Inexistente"]);
  });

  test("sin rotos devuelve ok y respeta el ámbito", async () => {
    const adapter = fakeAdapter({
      "Lógica/a.md": "[[B]]",
      "Lógica/B.md": "b",
      "Otra/roto.md": "[[Nada]]",
    });
    const result = await evaluateLinkCheck(adapter, "Lógica");
    expect(result.status).toBe("ok");
  });

  test("revisa referencias path de workflows", async () => {
    const adapter = fakeAdapter({
      "Lógica/flujo.workflow": JSON.stringify({
        nodes: [{ text: "x" }],
        edges: [],
        extra: { path: "Lógica/no-existe.md" },
      }),
    });
    const result = await evaluateLinkCheck(adapter, "Lógica");
    expect(result.status).toBe("fail");
    expect(result.offenders[0]?.target).toBe("Lógica/no-existe.md");
  });
});

describe("evaluateLinkCheck (rendimiento P217)", () => {
  test("5.000 notas con índice: rápido y mismos ofensores", async () => {
    const files: Record<string, string> = { "Destino.md": "destino" };
    for (let i = 0; i < 5000; i += 1) {
      files[`n${i}.md`] = "[[Destino]] [[Roto]]";
    }
    const started = performance.now();
    const result = await evaluateLinkCheck(fakeAdapter(files), "", { cap: 10_000 });
    const elapsed = performance.now() - started;
    expect(result.violationCount).toBe(5000);
    expect(result.scanned).toBe(5001);
    expect(elapsed).toBeLessThan(3000);
  }, 20_000);
});

describe("evaluateLintClean", () => {
  const pkg = (scripts: Record<string, string>) => JSON.stringify({ scripts });

  test("sin script en package.json no ejecuta nada", async () => {
    let ran = false;
    const exec: LintExec = async () => {
      ran = true;
      return { code: 0, output: "" };
    };
    const adapter = fakeAdapter({ "Código/package.json": pkg({ build: "tsc" }) });
    const result = await evaluateLintClean(adapter, exec, "/vault", "Código", "lint", 0);
    expect(result.status).toBe("unknown");
    expect(result.ran).toBe(false);
    expect(ran).toBe(false);
  });

  test("cuenta errores/warnings del resumen y respeta maxWarnings", async () => {
    const adapter = fakeAdapter({
      "Código/package.json": pkg({ lint: "eslint ." }),
      "Código/bun.lock": "",
    });
    const okExec: LintExec = async () => ({
      code: 0,
      output: "✖ 2 problems (0 errors, 2 warnings)",
    });
    const ok = await evaluateLintClean(adapter, okExec, "/vault", "Código", "lint", 5);
    expect(ok.status).toBe("ok");
    expect(ok.warnings).toBe(2);
    expect(ok.command).toBe("bun run lint");

    const failExec: LintExec = async () => ({
      code: 1,
      output: "✖ 3 problems (1 error, 2 warnings)",
    });
    const fail = await evaluateLintClean(adapter, failExec, "/vault", "Código", "lint", 5);
    expect(fail.status).toBe("fail");
    expect(fail.errors).toBe(1);
    expect(fail.ran).toBe(true);
  });

  test("un ENOENT nombra el binario y no cuenta como fallo de lint", async () => {
    const adapter = fakeAdapter({
      "Código/package.json": pkg({ lint: "eslint ." }),
      "Código/package-lock.json": "",
    });
    const exec: LintExec = async () => ({
      code: -1,
      output: "",
      binary: "npm.cmd",
      cause: "ENOENT",
    });
    const result = await evaluateLintClean(adapter, exec, "/vault", "Código", "lint", 0);
    expect(result.status).toBe("error");
    expect(result.ran).toBe(false);
    expect(result.detail).toContain("npm.cmd");
    expect(result.detail).toContain("ENOENT");
  });

  test("nombre de script inválido no ejecuta", async () => {
    let ran = false;
    const exec: LintExec = async () => {
      ran = true;
      return { code: 0, output: "" };
    };
    const adapter = fakeAdapter({ "Código/package.json": pkg({ lint: "eslint ." }) });
    const result = await evaluateLintClean(adapter, exec, "/vault", "Código", "lint; rm -rf /", 0);
    expect(result.status).toBe("unknown");
    expect(ran).toBe(false);
  });
});

describe("política de ejecución (P216)", () => {
  test("decideLintRun: seguro bloquea lo no confiable; sin seguro confirma salvo recordada", () => {
    expect(decideLintRun({ modoSeguro: true, trusted: true, remembered: false })).toBe("run");
    expect(decideLintRun({ modoSeguro: true, trusted: false, remembered: true })).toBe("blocked-safe-mode");
    expect(decideLintRun({ modoSeguro: false, trusted: false, remembered: true })).toBe("run");
    expect(decideLintRun({ modoSeguro: false, trusted: false, remembered: false })).toBe("confirm");
  });

  test("resolveLintCommand separa argv del texto del script (hostil no se interpola)", async () => {
    const adapter = fakeAdapter({
      "Código/package.json": JSON.stringify({
        scripts: { lint: "eslint .; rm -rf /" },
      }),
      "Código/package-lock.json": "",
    });
    const resolved = await resolveLintCommand(adapter, "/vault", "Código", "lint");
    expect(resolved?.argv).toEqual(["npm", "run", "lint"]);
    expect(resolved?.command).toBe("npm run lint");
    expect(resolved?.scriptText).toBe("eslint .; rm -rf /");
    expect(resolved?.cwd).toBe("/vault/Código");
  });
});
