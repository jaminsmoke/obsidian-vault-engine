/**
 * Fachada de host (P219): el núcleo puro vive en `../evaluation/`; aquí solo
 * queda el `execFile` por defecto, que necesita el `require` de Electron.
 */
import { lintProcessInvocation } from "../evaluation/lint-bin";
import type { LintExecResult } from "../evaluation/lint";

export * from "../evaluation/types";
export * from "../evaluation/files";
export * from "../evaluation/links";
export * from "../evaluation/lint";
export * from "../evaluation/lint-bin";
export * from "../evaluation/cached";

type NodeChildProcess = {
  execFile: (
    file: string,
    args: string[],
    options: { cwd: string; timeout: number; maxBuffer: number },
    callback: (error: (Error & { code?: unknown }) | null, stdout: string, stderr: string) => void,
  ) => void;
};

/** Exec por defecto sin shell (`execFile` con argv). En win32 resuelve shims `.cmd`. */
export function defaultLintExec(
  argv: string[],
  cwd: string,
  timeoutMs: number,
): Promise<LintExecResult> {
  const invocation = lintProcessInvocation(process.platform, argv);
  const requireFn = (window as unknown as {
    require?: (id: string) => unknown;
  }).require;
  const cp = requireFn?.("node:child_process") as NodeChildProcess | undefined;
  if (!cp?.execFile || !invocation.file) {
    return Promise.resolve({
      code: -1,
      output: "",
      binary: invocation.binary || argv[0] || "",
      cause: "ENOENT",
    });
  }
  return new Promise((resolve) => {
    cp.execFile(
      invocation.file,
      invocation.args,
      { cwd, timeout: timeoutMs, maxBuffer: 10 * 1024 * 1024 },
      (error, stdout, stderr) => {
        const errno = error && typeof error.code === "string" ? error.code : undefined;
        const code = error ? (typeof error.code === "number" ? error.code : 1) : 0;
        resolve({
          code: errno ? -1 : code,
          output: `${stdout ?? ""}\n${stderr ?? ""}`,
          binary: invocation.binary,
          cause: errno ?? (error ? `exit ${code}` : undefined),
        });
      },
    );
  });
}
