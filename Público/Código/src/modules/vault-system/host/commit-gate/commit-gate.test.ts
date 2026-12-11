import { describe, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  COMMIT_GATE_HOOK_PATH,
  COMMIT_GATE_SCRIPT_PATH,
  commitGateScript,
  installCommitGate,
  isCommitGateInstalled,
  uninstallCommitGate,
  type CommitGateAdapter,
} from "./commit-gate";
import type { LintExec } from "../../evaluation/lint";

function fakeAdapter(initial: Record<string, string> = {}): {
  adapter: CommitGateAdapter;
  files: Map<string, string>;
} {
  const files = new Map(Object.entries(initial));
  return {
    files,
    adapter: {
      read: async (path) => {
        const content = files.get(path);
        if (content === undefined) throw new Error(`no existe ${path}`);
        return content;
      },
      write: async (path, data) => {
        files.set(path, data);
      },
      exists: async (path) => files.has(path),
      remove: async (path) => {
        files.delete(path);
      },
      mkdir: async () => undefined,
    },
  };
}

function fakeGit(state: { hooksPath: string | null; inside: boolean }): LintExec {
  return async (argv) => {
    const command = argv.join(" ");
    if (command.includes("rev-parse")) {
      return state.inside
        ? { code: 0, output: "true\n" }
        : { code: 128, output: "fatal: not a git repository\n" };
    }
    if (command.startsWith("git config --get core.hooksPath")) {
      return state.hooksPath
        ? { code: 0, output: state.hooksPath + "\n" }
        : { code: 1, output: "" };
    }
    if (command.startsWith("git config --unset core.hooksPath")) {
      state.hooksPath = null;
      return { code: 0, output: "" };
    }
    if (command.startsWith("git config core.hooksPath ")) {
      state.hooksPath = command.slice("git config core.hooksPath ".length).trim();
      return { code: 0, output: "" };
    }
    return { code: 0, output: "" };
  };
}

describe("commitGateScript (P219)", () => {
  test("inyecta el configDir real sin literal fijo", () => {
    expect(commitGateScript(".config-personal")).toContain('var CONFIG_DIR = ".config-personal"');
    expect(commitGateScript(".config-personal")).not.toContain("__VAULT_ENGINE_CONFIG_DIR__");
    expect(commitGateScript()).toContain('var CONFIG_DIR = ""');
  });
});

describe("installCommitGate / uninstallCommitGate", () => {
  test("instala script+hook, fija hooksPath y desinstalar restaura", async () => {
    const { adapter, files } = fakeAdapter();
    const state: { hooksPath: string | null; inside: boolean } = { hooksPath: null, inside: true };
    const exec = fakeGit(state);

    const installed = await installCommitGate(adapter, exec, "/vault");
    expect(installed.status).toBe("installed");
    expect(state.hooksPath).toBe(".githooks");
    expect(files.get(COMMIT_GATE_SCRIPT_PATH)).toContain("commit gate");
    expect(files.get(COMMIT_GATE_HOOK_PATH)).toContain("vault-engine:commit-gate:start");

    const again = await installCommitGate(adapter, exec, "/vault");
    expect(again.status).toBe("already");

    const removed = await uninstallCommitGate(adapter, exec, "/vault");
    expect(removed.status).toBe("removed");
    expect(state.hooksPath).toBeNull();
    expect(files.has(COMMIT_GATE_SCRIPT_PATH)).toBe(false);
    expect(files.has(COMMIT_GATE_HOOK_PATH)).toBe(false);
  });

  test("con hook previo del usuario lo conserva y lo restaura al desinstalar", async () => {
    const hook = "#!/bin/sh\necho mio\n";
    const { adapter, files } = fakeAdapter({ [COMMIT_GATE_HOOK_PATH]: hook });
    const state: { hooksPath: string | null; inside: boolean } = { hooksPath: "/previo", inside: true };
    const exec = fakeGit(state);

    const refused = await installCommitGate(adapter, exec, "/vault");
    expect(refused.status).toBe("refused");
    expect(files.has(COMMIT_GATE_SCRIPT_PATH)).toBe(false);

    state.hooksPath = ".githooks";
    const installed = await installCommitGate(adapter, exec, "/vault");
    expect(installed.status).toBe("installed");
    expect(files.get(COMMIT_GATE_HOOK_PATH)).toContain("echo mio");

    const removed = await uninstallCommitGate(adapter, exec, "/vault");
    expect(removed.status).toBe("removed");
    expect(files.get(COMMIT_GATE_HOOK_PATH)).toBe(hook);
    expect(state.hooksPath).toBe(".githooks");
  });

  test("sin repo git se niega sin escribir nada", async () => {
    const { adapter, files } = fakeAdapter();
    const state: { hooksPath: string | null; inside: boolean } = { hooksPath: null, inside: false };
    const result = await installCommitGate(adapter, fakeGit(state), "/vault");
    expect(result.status).toBe("refused");
    expect(files.size).toBe(0);
  });
});

describe("script generado (repo temporal real)", () => {
  test("bloquea por maxLines, pasa limpio y linkCheck solo avisa", () => {
    const dir = mkdtempSync(join(tmpdir(), "ve-gate-"));
    try {
      mkdirSync(join(dir, ".vault-engine"), { recursive: true });
      writeFileSync(join(dir, ".vault-engine", "commit-gate.mjs"), commitGateScript());
      writeFileSync(
        join(dir, "project-vault.json"),
        JSON.stringify({
          vaultSystemVersion: 1,
          kind: "project-vault",
          id: "t",
          title: "T",
          zones: { private: "Privado", public: "Público" },
          rules: {
            customRules: [
              { id: "lines", kind: "maxLinesPerFile", enabled: true, params: { maxLines: 2 } },
              { id: "links", kind: "linkCheck", enabled: true, params: {} },
            ],
          },
        }),
      );
      execFileSync("git", ["init", "-q"], { cwd: dir });
      execFileSync("git", ["config", "user.email", "t@t.t"], { cwd: dir });
      execFileSync("git", ["config", "user.name", "t"], { cwd: dir });

      writeFileSync(join(dir, "grande.md"), "1\n2\n3\n4\n5\n");
      execFileSync("git", ["add", "."], { cwd: dir });
      const blocked = spawnSync("node", [join(dir, ".vault-engine", "commit-gate.mjs")], {
        cwd: dir,
        encoding: "utf8",
        timeout: 15_000,
      });
      expect(blocked.status).toBe(1);
      expect(blocked.stderr).toContain("grande.md");

      writeFileSync(join(dir, "grande.md"), "solo una línea\n");
      writeFileSync(join(dir, "enlaces.md"), "Ver [[Inexistente]]\n");
      execFileSync("git", ["add", "."], { cwd: dir });
      const warned = spawnSync("node", [join(dir, ".vault-engine", "commit-gate.mjs")], {
        cwd: dir,
        encoding: "utf8",
        timeout: 15_000,
      });
      expect(warned.status).toBe(0);
      expect(warned.stderr).toContain("aviso");
      expect(readFileSync(join(dir, "grande.md"), "utf8")).toContain("solo una");
    } finally {
      try {
        rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      } catch {
        // En Windows el temporal puede quedar bloqueado un instante; no tumba el test.
      }
    }
  }, 30_000);
});

describe("estado instalado de la puerta (P237)", () => {
  test("refleja la instalación y la desinstalación reales", async () => {
    const { adapter } = fakeAdapter();
    const git = fakeGit({ hooksPath: null, inside: true });
    expect(await isCommitGateInstalled(adapter)).toBe(false);
    await installCommitGate(adapter, git, "/tmp/vault");
    expect(await isCommitGateInstalled(adapter)).toBe(true);
    await uninstallCommitGate(adapter, git, "/tmp/vault");
    expect(await isCommitGateInstalled(adapter)).toBe(false);
  });
});
