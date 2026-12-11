/**
 * Fachada de host (P219): el núcleo puro vive en `../evaluation/`; aquí solo
 * queda el `execFile` por defecto, que necesita el `require` de Electron.
 */
export * from "../evaluation/types";
export * from "../evaluation/files";
export * from "../evaluation/links";
export * from "../evaluation/lint";
export * from "../evaluation/cached";

type NodeChildProcess = {
  execFile: (
    file: string,
    args: string[],
    options: { cwd: string; timeout: number; maxBuffer: number },
    callback: (error: (Error & { code?: unknown }) | null, stdout: string, stderr: string) => void,
  ) => void;
};

/** Exec por defecto sin shell (`execFile` con argv); sin él, código -1. */
export function defaultLintExec(
  argv: string[],
  cwd: string,
  timeoutMs: number,
): Promise<{ code: number; output: string }> {
  const requireFn = (window as unknown as {
    require?: (id: string) => unknown;
  }).require;
  const cp = requireFn?.("node:child_process") as NodeChildProcess | undefined;
  if (!cp?.execFile || argv.length === 0) return Promise.resolve({ code: -1, output: "" });
  return new Promise((resolve) => {
    cp.execFile(argv[0], argv.slice(1), { cwd, timeout: timeoutMs, maxBuffer: 10 * 1024 * 1024 }, (error, stdout, stderr) => {
      const code = error
        ? typeof error.code === "number"
          ? error.code
          : 1
        : 0;
      resolve({ code, output: `${stdout ?? ""}\n${stderr ?? ""}` });
    });
  });
}
