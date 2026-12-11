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
};

export type RuleEvaluation = {
  status: RuleEvaluationStatus;
  scanned: number;
  violationCount: number;
  offenders: RuleOffender[];
  partial: boolean;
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

const evaluationCache = new Map<string, Promise<RuleEvaluation>>();

/** Evaluación cacheada por regla+ámbito: Salud y la fila comparten pasada. */
export function evaluateUserRuleCached(
  adapter: RuleEvalAdapter,
  rule: EffectiveUserRule,
  scopePath: string,
): Promise<RuleEvaluation> {
  const key = `${scopePath}|${rule.id}|${rule.kind}|${rule.params.maxLines}|${rule.enabled}`;
  const cached = evaluationCache.get(key);
  if (cached) return cached;
  const promise = rule.kind === "maxLinesPerFile"
    ? evaluateMaxLines(adapter, scopePath, rule.params.maxLines)
    : Promise.resolve<RuleEvaluation>({
        status: "unknown",
        scanned: 0,
        violationCount: 0,
        offenders: [],
        partial: true,
      });
  evaluationCache.set(key, promise);
  return promise;
}

export function clearUserRuleEvaluationCache(): void {
  evaluationCache.clear();
}
