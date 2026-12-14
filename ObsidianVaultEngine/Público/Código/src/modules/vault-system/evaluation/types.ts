/** Tipos y utilidades puras de la evaluación de reglas (P219): sin imports de `obsidian`. */
import { posix } from "../../../core/data/paths/posix";
import { isPathInside } from "../../../core/data/paths/inside";

/** Superficie mínima del adapter para evaluar reglas (testeable con fake FS). */
export type RuleEvalAdapter = {
  list: (path: string) => Promise<{ files: string[]; folders: string[] }>;
  read: (path: string) => Promise<string>;
  stat?: (path: string) => Promise<{ size: number } | null>;
  /** Raíz de configuración del vault (p. ej. `app.vault.configDir`); sin literal fijo (P219). */
  getConfigDir?: () => string;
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
  /** Fallo de arranque de lintClean: binario y causa, ya traducido. */
  detail?: string;
};

export type EvaluateOptions = {
  /** Tope de archivos revisados por pasada; al alcanzarlo el resultado es parcial. */
  cap?: number;
};

export const DEFAULT_CAP = 2000;
export const MAX_FILE_BYTES = 1_000_000;
/** Carpetas de ruido que la evaluación (y la puerta de commit) nunca recorre. */
export const NOISE_FOLDERS: readonly string[] = ["node_modules", ".git", "dist", "build", ".trash"];
const NOISE_SEGMENTS = new Set(NOISE_FOLDERS);

export const BINARY_EXTENSIONS = new Set([
  "png", "jpg", "jpeg", "gif", "webp", "avif", "ico", "pdf", "zip", "gz", "tar",
  "woff", "woff2", "ttf", "otf", "mp3", "mp4", "mov", "exe", "dll", "so", "dylib",
  "wasm", "bin",
]);

export function countLines(content: string): number {
  if (!content) return 0;
  const parts = content.split("\n").length;
  return content.endsWith("\n") ? parts - 1 : parts;
}

/** configDir normalizado del adapter ("" si no lo expone o falla). */
export function configDirNormOf(adapter: RuleEvalAdapter): string {
  try {
    return posix(adapter.getConfigDir?.() ?? "");
  } catch {
    return "";
  }
}

export function isNoiseFolder(path: string, configDirNorm = ""): boolean {
  const normalized = posix(path);
  if (configDirNorm && isPathInside(normalized, configDirNorm)) return true;
  return normalized.split("/").some((segment) => NOISE_SEGMENTS.has(segment));
}

export function extensionOf(path: string): string {
  const dot = path.lastIndexOf(".");
  return dot >= 0 ? path.slice(dot + 1).toLowerCase() : "";
}

export function normalizePosix(path: string): string {
  const out: string[] = [];
  for (const segment of path.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") out.pop();
    else out.push(segment);
  }
  return out.join("/");
}

export function dirOf(path: string): string {
  const slash = path.lastIndexOf("/");
  return slash >= 0 ? path.slice(0, slash) : "";
}
