import { t } from "../../../core/i18n";
import type { EffectiveUserRule } from "../model/user-rules";

/** Superficie mínima del adapter para evaluar reglas (testeable con fake FS). */
export type RuleEvalAdapter = {
  list: (path: string) => Promise<{ files: string[]; folders: string[] }>;
  read: (path: string) => Promise<string>;
  stat?: (path: string) => Promise<{ size: number } | null>;
};

export type RuleEvaluationStatus = "ok" | "fail" | "unknown" | "error";

export type RuleOffender = {
  path: string;
  lines: number;
  /** Destino no resuelto (solo linkCheck). */
  target?: string;
  /** Descripción del hallazgo ya localizada (solo markdownClean). */
  detail?: string;
};

export type RuleEvaluation = {
  status: RuleEvaluationStatus;
  scanned: number;
  violationCount: number;
  offenders: RuleOffender[];
  partial: boolean;
  /** Solo lintClean: errores/warnings contados y si llegó a ejecutarse. */
  errors?: number;
  warnings?: number;
  ran?: boolean;
  command?: string;
};

export type EvaluateOptions = {
  /** Tope de archivos revisados por pasada; al alcanzarlo el resultado es parcial. */
  cap?: number;
};

const DEFAULT_CAP = 2000;
const MAX_FILE_BYTES = 1_000_000;
const NOISE_SEGMENTS = new Set(["node_modules", ".git", ".obsidian", "dist", "build", ".trash"]);

const BINARY_EXTENSIONS = new Set([
  "png", "jpg", "jpeg", "gif", "webp", "avif", "ico", "pdf", "zip", "gz", "tar",
  "woff", "woff2", "ttf", "otf", "mp3", "mp4", "mov", "exe", "dll", "so", "dylib",
  "wasm", "bin",
]);

export function countLines(content: string): number {
  if (!content) return 0;
  const parts = content.split("\n").length;
  return content.endsWith("\n") ? parts - 1 : parts;
}

function isNoiseFolder(path: string): boolean {
  return path.split("/").some((segment) => NOISE_SEGMENTS.has(segment));
}

function extensionOf(path: string): string {
  const dot = path.lastIndexOf(".");
  return dot >= 0 ? path.slice(dot + 1).toLowerCase() : "";
}

/** Evalúa `maxLinesPerFile` sobre el subárbol indicado. Nunca lanza. */
export async function evaluateMaxLines(
  adapter: RuleEvalAdapter,
  scopePath: string,
  maxLines: number,
  options: EvaluateOptions = {},
): Promise<RuleEvaluation> {
  const cap = options.cap ?? DEFAULT_CAP;
  const violations: RuleOffender[] = [];
  let scanned = 0;
  let partial = false;
  let errored = false;

  const queue: string[] = [scopePath];
  while (queue.length > 0 && !partial) {
    const folder = queue.shift() as string;
    let listed: { files: string[]; folders: string[] };
    try {
      listed = await adapter.list(folder);
    } catch {
      partial = true;
      continue;
    }
    for (const sub of listed.folders) {
      if (!isNoiseFolder(sub)) queue.push(sub);
    }
    for (const file of listed.files) {
      if (scanned >= cap) {
        partial = true;
        break;
      }
      if (BINARY_EXTENSIONS.has(extensionOf(file))) continue;
      try {
        if (adapter.stat) {
          const stat = await adapter.stat(file);
          if (!stat || stat.size > MAX_FILE_BYTES) continue;
        }
        const content = await adapter.read(file);
        if (content.includes("\0")) continue;
        scanned += 1;
        const lines = countLines(content);
        if (lines > maxLines) violations.push({ path: file, lines });
      } catch {
        errored = true;
      }
    }
  }

  violations.sort((a, b) => b.lines - a.lines);
  const status: RuleEvaluationStatus =
    violations.length > 0 ? "fail" : partial || errored ? "unknown" : "ok";
  return {
    status,
    scanned,
    violationCount: violations.length,
    offenders: violations.slice(0, 5),
    partial,
  };
}

const LINK_FILE_EXTENSIONS = new Set(["md", "workflow", "workpage", "canvas"]);

function normalizePosix(path: string): string {
  const out: string[] = [];
  for (const segment of path.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") out.pop();
    else out.push(segment);
  }
  return out.join("/");
}

function dirOf(path: string): string {
  const slash = path.lastIndexOf("/");
  return slash >= 0 ? path.slice(0, slash) : "";
}

/** Índice de archivos de la bóveda (sin ruido) para resolver destinos. */
async function collectVaultFiles(
  adapter: RuleEvalAdapter,
  cap: number,
): Promise<{ files: Set<string>; partial: boolean }> {
  const files = new Set<string>();
  const queue: string[] = [""];
  let partial = false;
  while (queue.length > 0 && !partial) {
    const folder = queue.shift() as string;
    let listed: { files: string[]; folders: string[] };
    try {
      listed = await adapter.list(folder);
    } catch {
      partial = true;
      break;
    }
    for (const sub of listed.folders) {
      if (!isNoiseFolder(sub)) queue.push(sub);
    }
    for (const file of listed.files) {
      files.add(file);
      if (files.size >= cap) {
        partial = true;
        break;
      }
    }
  }
  return { files, partial };
}

type LinkIndex = {
  paths: Set<string>;
  byName: Set<string>;
  byStem: Set<string>;
};

/** Índice único por evaluación (P217): resolución por nombre/stem en O(1). */
function buildLinkIndex(allFiles: Set<string>): LinkIndex {
  const byName = new Set<string>();
  const byStem = new Set<string>();
  for (const file of allFiles) {
    const name = file.split("/").pop() as string;
    byName.add(name);
    byStem.add(name.includes(".") ? name.slice(0, name.lastIndexOf(".")) : name);
  }
  return { paths: allFiles, byName, byStem };
}

function linkResolves(targetRaw: string, fromFile: string, index: LinkIndex): boolean {
  let target = targetRaw.trim();
  const hash = target.indexOf("#");
  if (hash >= 0) target = target.slice(0, hash);
  const query = target.indexOf("?");
  if (query >= 0) target = target.slice(0, query);
  try {
    target = decodeURIComponent(target);
  } catch {
    // Se deja tal cual si no decodifica.
  }
  if (!target || /^(https?:|mailto:)/i.test(target)) return true;

  const candidates = [
    normalizePosix(target),
    normalizePosix(`${dirOf(fromFile)}/${target}`),
  ].filter(Boolean);
  if (candidates.some((candidate) => index.paths.has(candidate))) return true;

  const base = target.split("/").pop() as string;
  return index.byName.has(base) || index.byStem.has(base);
}

function extractLinkTargets(file: string, content: string): string[] {
  const targets: string[] = [];
  const ext = extensionOf(file);
  if (ext === "md") {
    for (const match of content.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
      if (match[1]) targets.push(match[1]);
    }
    for (const match of content.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      if (match[1]) targets.push(match[1]);
    }
  } else {
    for (const match of content.matchAll(/"(?:path|file|workflow|target)"\s*:\s*"([^"]+)"/g)) {
      if (match[1]) targets.push(match[1]);
    }
  }
  return targets;
}

/** Evalúa enlaces del subárbol contra el índice de la bóveda (P208). Nunca lanza. */
export async function evaluateLinkCheck(
  adapter: RuleEvalAdapter,
  scopePath: string,
  options: EvaluateOptions = {},
): Promise<RuleEvaluation> {
  const cap = options.cap ?? DEFAULT_CAP;
  const { files: allFiles, partial: indexPartial } = await collectVaultFiles(
    adapter,
    Math.max(5000, cap + 1000),
  );

  const inScope = (file: string): boolean =>
    !scopePath || file === scopePath || file.startsWith(`${scopePath}/`);
  const toCheck = [...allFiles]
    .filter((file) => inScope(file) && LINK_FILE_EXTENSIONS.has(extensionOf(file)))
    .sort();

  const index = buildLinkIndex(allFiles);
  const offenders: RuleOffender[] = [];
  const seen = new Set<string>();
  let scanned = 0;
  let partial = indexPartial;

  // Lecturas por lotes cediendo el hilo entre lotes (P217): la UI no se congela.
  const CHUNK = 50;
  for (let start = 0; start < toCheck.length; start += CHUNK) {
    if (scanned >= cap) {
      partial = true;
      break;
    }
    const chunk = toCheck.slice(start, Math.min(toCheck.length, start + CHUNK, start + (cap - scanned)));
    const results = await Promise.all(
      chunk.map(async (file) => {
        try {
          return { file, content: await adapter.read(file) };
        } catch {
          return { file, content: null as string | null };
        }
      }),
    );
    for (const { file, content } of results) {
      if (content === null) {
        partial = true;
        continue;
      }
      if (content.includes("\0")) continue;
      scanned += 1;
      for (const target of extractLinkTargets(file, content)) {
        if (linkResolves(target, file, index)) continue;
        const key = `${file}->${target}`;
        if (seen.has(key)) continue;
        seen.add(key);
        offenders.push({ path: file, lines: 0, target });
      }
    }
    if (start + CHUNK < toCheck.length) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  offenders.sort(
    (a, b) => a.path.localeCompare(b.path) || (a.target ?? "").localeCompare(b.target ?? ""),
  );
  return {
    status: offenders.length > 0 ? "fail" : partial ? "unknown" : "ok",
    scanned,
    violationCount: offenders.length,
    offenders: offenders.slice(0, 5),
    partial,
  };
}

export type LintExec = (
  argv: string[],
  cwd: string,
  timeoutMs: number,
) => Promise<{ code: number; output: string }>;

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

const SCRIPT_NAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9:_-]*$/;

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
  if (!SCRIPT_NAME_PATTERN.test(scriptName)) return null;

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
  const cwd = [basePath.replace(/\\/g, "/").replace(/\/$/, ""), scopePath]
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
  const result = await exec(resolved.argv, resolved.cwd, 120_000);
  if (result.code === -1 && !result.output.trim()) {
    return {
      status: "error",
      scanned: 0,
      violationCount: 0,
      offenders: [],
      partial: false,
      ran: false,
      command: resolved.command,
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

/**
 * Subconjunto markdown propio (P214): espacios al final, tabs en sangría,
 * exceso de líneas en blanco seguidas y encabezados sin espacio. Nunca lanza.
 */
export async function evaluateMarkdownClean(
  adapter: RuleEvalAdapter,
  scopePath: string,
  maxConsecutiveBlanks: number,
  options: EvaluateOptions = {},
): Promise<RuleEvaluation> {
  const cap = options.cap ?? DEFAULT_CAP;
  const offenders: RuleOffender[] = [];
  let scanned = 0;
  let partial = false;
  let errored = false;

  const queue: string[] = [scopePath];
  while (queue.length > 0 && !partial) {
    const folder = queue.shift() as string;
    let listed: { files: string[]; folders: string[] };
    try {
      listed = await adapter.list(folder);
    } catch {
      partial = true;
      continue;
    }
    for (const sub of listed.folders) {
      if (!isNoiseFolder(sub)) queue.push(sub);
    }
    for (const file of listed.files) {
      if (extensionOf(file) !== "md") continue;
      if (scanned >= cap) {
        partial = true;
        break;
      }
      let content: string;
      try {
        content = await adapter.read(file);
      } catch {
        errored = true;
        continue;
      }
      if (content.includes("\0")) continue;
      scanned += 1;

      const fileLines = content.split("\n");
      let blankRun = 0;
      let blankRunStart = 0;
      const flushBlanks = (): void => {
        if (blankRun > maxConsecutiveBlanks) {
          offenders.push({
            path: file,
            lines: blankRunStart,
            detail: t("vs.panel.ruleMdBlanks", {
              count: maxConsecutiveBlanks,
              line: blankRunStart,
            }),
          });
        }
        blankRun = 0;
      };
      fileLines.forEach((rawLine, index) => {
        const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
        const lineNo = index + 1;
        if (/[ \t]+$/.test(line)) {
          offenders.push({
            path: file,
            lines: lineNo,
            detail: t("vs.panel.ruleMdTrailing", { line: lineNo }),
          });
        }
        if (/^[ \t]*\t/.test(line)) {
          offenders.push({
            path: file,
            lines: lineNo,
            detail: t("vs.panel.ruleMdTab", { line: lineNo }),
          });
        }
        if (/^#{1,6}[^\s#]/.test(line)) {
          offenders.push({
            path: file,
            lines: lineNo,
            detail: t("vs.panel.ruleMdHeading", { line: lineNo }),
          });
        }
        if (line.trim() === "") {
          if (blankRun === 0) blankRunStart = lineNo;
          blankRun += 1;
        } else {
          flushBlanks();
        }
      });
      flushBlanks();
    }
  }

  offenders.sort((a, b) => a.path.localeCompare(b.path) || a.lines - b.lines);
  return {
    status: offenders.length > 0 ? "fail" : partial || errored ? "unknown" : "ok",
    scanned,
    violationCount: offenders.length,
    offenders: offenders.slice(0, 5),
    partial,
  };
}

const evaluationCache = new Map<string, Promise<RuleEvaluation>>();

/** Evaluación cacheada por regla+ámbito: Salud y la fila comparten pasada. */
export function evaluateUserRuleCached(
  adapter: RuleEvalAdapter,
  rule: EffectiveUserRule,
  scopePath: string,
): Promise<RuleEvaluation> {
  const key = `${scopePath}|${rule.id}|${rule.kind}|${rule.params.maxLines}|${rule.params.script}|${rule.params.maxWarnings}|${rule.params.maxConsecutiveBlanks}|${rule.enabled}`;
  const cached = evaluationCache.get(key);
  if (cached) return cached;
  const promise =
    rule.kind === "maxLinesPerFile"
      ? evaluateMaxLines(adapter, scopePath, rule.params.maxLines)
      : rule.kind === "markdownClean"
        ? evaluateMarkdownClean(adapter, scopePath, rule.params.maxConsecutiveBlanks ?? 2)
        : rule.kind === "linkCheck"
          ? evaluateLinkCheck(adapter, scopePath)
        : // lintClean nunca se auto-ejecuta: solo a demanda desde su fila (P208).
          Promise.resolve<RuleEvaluation>({
            status: "unknown",
            scanned: 0,
            violationCount: 0,
            offenders: [],
            partial: false,
            ran: false,
          });
  evaluationCache.set(key, promise);
  return promise;
}

export function clearUserRuleEvaluationCache(): void {
  evaluationCache.clear();
}
