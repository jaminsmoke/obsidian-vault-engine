import type {
  RuleEvalAdapter,
  RuleEvaluation,
} from "./types";
import { isLintSpawnFailure, lintExecErrorText } from "./lint-bin";
import { forwardSlashes } from "../../../core/data/paths/posix";
import { isValidScriptName } from "../protocol/user-rules";

export type LintExecResult = {
  code: number;
  output: string;
  /** Binario que se intentó lanzar (`npm.cmd`, `bun`…). */
  binary?: string;
  /** Causa corta: `ENOENT`, `exit 1`, … */
  cause?: string;
};

export type LintExec = (
  argv: string[],
  cwd: string,
  timeoutMs: number,
) => Promise<LintExecResult>;

export type ResolvedLintCommand = {
  argv: string[];
  command: string;
  cwd: string;
  runner: string;
  scriptName: string;
  scriptText: string;
  scopePath: string;
};

export type LintRunDecision = "run" | "confirm" | "blocked-safe-mode";

/**
 * Política de ejecución (P216): en modo seguro solo carpetas confiables
 * corren directo; sin modo seguro se confirma salvo carpeta recordada.
 */
export function decideLintRun(args: {
  modoSeguro: boolean;
  trusted: boolean;
  remembered: boolean;
}): LintRunDecision {
  if (args.modoSeguro) return args.trusted ? "run" : "blocked-safe-mode";
  return args.remembered ? "run" : "confirm";
}

/** Tiempo máximo del lint del proyecto (panel y puerta de commit). */
export const LINT_TIMEOUT_MS = 120_000;
/** Salida máxima capturada del lint (stdout+stderr). */
export const LINT_MAX_BUFFER_BYTES = 10 * 1024 * 1024;

function parseLintCounts(output: string): { errors: number; warnings: number } {
  const summary = output.match(/(\d+) problems?\s*\(([^)]*)\)/);
  const scope = summary?.[2] ?? output;
  const errors = Number(scope.match(/(\d+) errors?/)?.[1] ?? 0);
  const warnings = Number(scope.match(/(\d+) warnings?/)?.[1] ?? 0);
  return { errors, warnings };
}

/**
 * Resuelve el comando de lint sin ejecutarlo (P216): runner por lockfile y
 * script por nombre validado; el texto del script solo se muestra, no se
 * interpola. Devuelve null si no hay `package.json` o ese script.
 */
export async function resolveLintCommand(
  adapter: RuleEvalAdapter,
  basePath: string,
  scopePath: string,
  scriptName: string,
): Promise<ResolvedLintCommand | null> {
  if (!isValidScriptName(scriptName)) return null;

  const pkgPath = scopePath ? `${scopePath}/package.json` : "package.json";
  let scriptText: unknown;
  try {
    const parsed = JSON.parse(await adapter.read(pkgPath)) as { scripts?: Record<string, unknown> };
    scriptText = parsed.scripts?.[scriptName];
  } catch {
    return null;
  }
  if (typeof scriptText !== "string" || !scriptText.trim()) return null;

  let argvPrefix = ["bun", "run"];
  let runner = "bun run";
  try {
    const listed = await adapter.list(scopePath);
    const names = new Set([...listed.files, ...listed.folders].map((p) => p.split("/").pop()));
    if (names.has("pnpm-lock.yaml")) {
      argvPrefix = ["pnpm", "run"];
      runner = "pnpm run";
    } else if (names.has("yarn.lock")) {
      argvPrefix = ["yarn"];
      runner = "yarn";
    } else if (names.has("package-lock.json")) {
      argvPrefix = ["npm", "run"];
      runner = "npm run";
    }
  } catch {
    return null;
  }

  const argv = [...argvPrefix, scriptName];
  const cwd = [forwardSlashes(basePath).replace(/\/$/, ""), scopePath]
    .filter(Boolean)
    .join("/");
  return {
    argv,
    command: argv.join(" "),
    cwd,
    runner,
    scriptName,
    scriptText: scriptText.trim(),
    scopePath,
  };
}

/** Ejecuta un comando de lint ya resuelto y clasifica el resultado. */
export async function executeResolvedLint(
  exec: LintExec,
  resolved: ResolvedLintCommand,
  maxWarnings: number,
): Promise<RuleEvaluation> {
  const result = await exec(resolved.argv, resolved.cwd, LINT_TIMEOUT_MS);
  if (isLintSpawnFailure(result)) {
    const binary = result.binary || resolved.argv[0] || resolved.command;
    const cause = result.cause || (result.code === -1 ? "ENOENT" : `exit ${result.code}`);
    return {
      status: "error",
      scanned: 0,
      violationCount: 0,
      offenders: [],
      partial: false,
      ran: false,
      command: resolved.command,
      detail: lintExecErrorText(binary, cause, result.output),
    };
  }
  const { errors, warnings } = parseLintCounts(result.output);
  const failing = result.code !== 0 || errors > 0 || warnings > maxWarnings;
  return {
    status: failing ? "fail" : "ok",
    scanned: 0,
    violationCount: errors + warnings,
    offenders: [],
    partial: false,
    errors,
    warnings,
    ran: true,
    command: resolved.command,
  };
}

/**
 * Lint del proyecto (P208/P216): resuelve y ejecuta el script por nombre del
 * `package.json` del ámbito. Solo invocar tras la política de confirmación.
 */
export async function evaluateLintClean(
  adapter: RuleEvalAdapter,
  exec: LintExec,
  basePath: string,
  scopePath: string,
  scriptName: string,
  maxWarnings: number,
): Promise<RuleEvaluation> {
  const resolved = await resolveLintCommand(adapter, basePath, scopePath, scriptName);
  if (!resolved) {
    return {
      status: "unknown",
      scanned: 0,
      violationCount: 0,
      offenders: [],
      partial: false,
      ran: false,
    };
  }
  return executeResolvedLint(exec, resolved, maxWarnings);
}
