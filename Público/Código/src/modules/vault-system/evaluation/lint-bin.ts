import { t } from "../../../core/i18n";

/** Gestores que en Windows son shims `.cmd`. `bun` es `bun.exe` y no hace falta. */
const WINDOWS_CMD_SHIMS = new Set(["npm", "pnpm", "yarn"]);

const SPAWN_CAUSES = new Set(["ENOENT", "EINVAL", "EACCES", "EPERM", "ENOTDIR", "UNKNOWN"]);

export type LintProcessInvocation = {
  /** Ejecutable que recibe `execFile` (en Windows, `cmd.exe` para un `.cmd`). */
  file: string;
  args: string[];
  /** Binario que ve el usuario (`npm.cmd`, `bun`…), no el host `cmd.exe`. */
  binary: string;
};

/**
 * Nombre de binario por plataforma (P222). En win32, npm/pnpm/yarn se
 * resuelven a su shim `.cmd`. No activa un shell: el `.cmd` se lanza con
 * `cmd.exe /d /s /c` y un único argumento citado, que es el host del shim.
 */
export function resolveLintBin(platform: NodeJS.Platform, bin: string): string {
  if (platform === "win32" && WINDOWS_CMD_SHIMS.has(bin)) return `${bin}.cmd`;
  return bin;
}

export function lintProcessInvocation(
  platform: NodeJS.Platform,
  argv: readonly string[],
): LintProcessInvocation {
  if (argv.length === 0) return { file: "", args: [], binary: "" };
  const [bin, ...rest] = argv;
  const binary = resolveLintBin(platform, bin ?? "");
  if (platform === "win32" && binary.endsWith(".cmd")) {
    const command = [binary, ...rest].map(quoteCmdArg).join(" ");
    return { file: "cmd.exe", args: ["/d", "/s", "/c", command], binary };
  }
  return { file: binary, args: [...rest], binary };
}

/** Cita un argumento para `cmd.exe /d /s /c` sin interpretar metacaracteres. */
export function quoteCmdArg(arg: string): string {
  if (arg.length === 0) return '""';
  if (!/[\s"&|<>^%]/.test(arg)) return arg;
  return `"${arg.replace(/"/g, '""')}"`;
}

export function isLintSpawnFailure(result: { code: number; output: string; cause?: string }): boolean {
  if (result.cause && SPAWN_CAUSES.has(result.cause)) return true;
  return result.code === -1 && !result.output.trim();
}

/** Mensaje que nombra el binario y la causa (ENOENT, código de salida, stderr recortado). */
export function lintExecErrorText(binary: string, cause: string, output: string): string {
  const detail = output.trim().replace(/\s+/g, " ").slice(0, 240);
  return t("vs.panel.ruleLintExecError", {
    binary: binary || "?",
    cause,
    detail: detail ? ` ${detail}` : "",
  });
}

/** Por qué el modo seguro impide el lint: la raíz no se puede marcar como carpeta. */
export function lintSafeModeBlock(scopePath: string): "root" | "folder" {
  return scopePath ? "folder" : "root";
}
