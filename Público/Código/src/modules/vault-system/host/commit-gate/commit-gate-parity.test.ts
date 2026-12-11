import { describe, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { commitGateInjections, commitGateScript } from "./commit-gate";
import { COMMIT_GATE_TEMPLATE } from "./commit-gate-script";
import {
  ALL_VAULT_TYPES,
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
  TYPE_FOLDER,
  ZONE_FOLDER,
} from "../../model/paths";
import { SCRIPT_NAME_PATTERN, USER_RULE_DEFAULTS } from "../../protocol/user-rules";
import { LINT_MAX_BUFFER_BYTES, LINT_TIMEOUT_MS } from "../../evaluation/lint";
import { BINARY_EXTENSIONS, MAX_FILE_BYTES, NOISE_FOLDERS } from "../../evaluation/types";

/** Valor JSON de `var NAME = …;` en el script generado. */
function injected(script: string, name: string): unknown {
  const match = new RegExp(`^var ${name} = (?:new (?:Set|RegExp)\\()?(.+?)\\)?;$`, "m").exec(script);
  if (!match?.[1]) throw new Error(`sin var ${name}`);
  return JSON.parse(match[1]) as unknown;
}

describe("paridad commit-gate ↔ evaluadores TS (P229)", () => {
  const script = commitGateScript(".obsidian");

  test("todos los marcadores tienen valor y no queda ninguno", () => {
    const markers = [...COMMIT_GATE_TEMPLATE.matchAll(/__VAULT_ENGINE_([A-Z_]+)__/g)].map((m) => m[1]);
    expect(markers.length).toBeGreaterThan(0);
    for (const marker of markers) expect(Object.keys(commitGateInjections())).toContain(marker ?? "");
    expect(script).not.toMatch(/__VAULT_ENGINE_[A-Z_]+__/);
  });

  test("el JS generado respeta la restricción standalone (sin backticks ni ${})", () => {
    expect(script).not.toContain("`");
    expect(script).not.toContain("${");
  });

  test("protocolos, zonas y carpetas de tipo vienen de model/paths", () => {
    expect(injected(script, "PROJECT_PROTOCOL")).toBe(PROJECT_VAULT_PROTOCOL_NAME);
    expect(injected(script, "SUBVAULT_PROTOCOL")).toBe(SUBVAULT_PROTOCOL_NAME);
    expect(injected(script, "DEFAULT_ZONES")).toEqual({ ...ZONE_FOLDER });
    expect(injected(script, "TYPES")).toEqual(ALL_VAULT_TYPES.map((type) => TYPE_FOLDER[type]));
    expect(injected(script, "CONFIG_DIR")).toBe(".obsidian");
  });

  test("ruido, binarios y tope de tamaño son los de evaluation/types", () => {
    expect(injected(script, "NOISE")).toEqual([...NOISE_FOLDERS]);
    expect(new Set(injected(script, "BINARY_EXT") as string[])).toEqual(new Set(BINARY_EXTENSIONS));
    for (const ext of ["otf", "mov", "so", "dylib"]) {
      expect(injected(script, "BINARY_EXT") as string[]).toContain(ext);
    }
    expect(injected(script, "MAX_FILE_BYTES")).toBe(MAX_FILE_BYTES);
  });

  test("defaults de reglas, script de lint y límites del lint", () => {
    expect(injected(script, "DEFAULTS")).toEqual({ ...USER_RULE_DEFAULTS });
    expect(injected(script, "SCRIPT_NAME")).toBe(SCRIPT_NAME_PATTERN.source);
    expect(injected(script, "LINT_TIMEOUT_MS")).toBe(LINT_TIMEOUT_MS);
    expect(injected(script, "LINT_MAX_BUFFER")).toBe(LINT_MAX_BUFFER_BYTES);
  });
});

describe("script generado respeta subbóvedas y binarios (repo temporal real)", () => {
  test("aplica reglas del vault.json de Privado/Código y salta binarios", () => {
    const dir = mkdtempSync(join(tmpdir(), "ve-gate-parity-"));
    try {
      const code = join(dir, ZONE_FOLDER.private, TYPE_FOLDER.codigo);
      mkdirSync(join(dir, ".vault-engine"), { recursive: true });
      mkdirSync(code, { recursive: true });
      writeFileSync(join(dir, ".vault-engine", "commit-gate.mjs"), commitGateScript());
      writeFileSync(
        join(dir, PROJECT_VAULT_PROTOCOL_NAME),
        JSON.stringify({ zones: { ...ZONE_FOLDER } }),
      );
      writeFileSync(
        join(code, SUBVAULT_PROTOCOL_NAME),
        JSON.stringify({
          rules: { customRules: [{ id: "corto", kind: "maxLinesPerFile", enabled: true, params: { maxLines: 2 } }] },
        }),
      );
      writeFileSync(join(code, "fuente.otf"), "1\n2\n3\n4\n");
      execFileSync("git", ["init", "-q"], { cwd: dir });
      execFileSync("git", ["add", "."], { cwd: dir });
      // Fuerza el core.quotePath=true por defecto de git (CI y la mayoría de
      // equipos): con él, `git diff --name-only` escapa «Código» y las reglas
      // de la subbóveda dejaban de aplicarse.
      const env = {
        ...process.env,
        GIT_CONFIG_COUNT: "1",
        GIT_CONFIG_KEY_0: "core.quotePath",
        GIT_CONFIG_VALUE_0: "true",
      };
      const run = () => spawnSync("node", [join(dir, ".vault-engine", "commit-gate.mjs")], {
        cwd: dir,
        encoding: "utf8",
        env,
        timeout: 15_000,
      });
      expect(run().status).toBe(0);

      writeFileSync(join(code, "largo.ts"), "1\n2\n3\n4\n");
      execFileSync("git", ["add", "."], { cwd: dir });
      const blocked = run();
      expect(blocked.status).toBe(1);
      expect(blocked.stderr).toContain("largo.ts");
      expect(blocked.stderr).not.toContain("fuente.otf");
    } finally {
      try {
        rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      } catch {
        // En Windows el temporal puede quedar bloqueado un instante; no tumba el test.
      }
    }
  }, 30_000);
});
