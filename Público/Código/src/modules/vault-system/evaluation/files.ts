import { t } from "../../../core/i18n";
import {
  BINARY_EXTENSIONS,
  countLines,
  DEFAULT_CAP,
  extensionOf,
  MAX_FILE_BYTES,
  type EvaluateOptions,
  type RuleEvalAdapter,
  type RuleEvaluation,
  type RuleEvaluationStatus,
  type RuleOffender,
} from "./types";
import { walkFolders } from "./walk";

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
  let errored = false;

  const { partial } = await walkFolders(adapter, scopePath, {
    onFile: async (file) => {
      if (scanned >= cap) return "stop";
      if (BINARY_EXTENSIONS.has(extensionOf(file))) return undefined;
      try {
        if (adapter.stat) {
          const stat = await adapter.stat(file);
          if (!stat || stat.size > MAX_FILE_BYTES) return undefined;
        }
        const content = await adapter.read(file);
        if (content.includes("\0")) return undefined;
        scanned += 1;
        const lines = countLines(content);
        if (lines > maxLines) violations.push({ path: file, lines });
      } catch {
        errored = true;
      }
      return undefined;
    },
  });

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
  let errored = false;

  const { partial } = await walkFolders(adapter, scopePath, {
    onFile: async (file) => {
      if (extensionOf(file) !== "md") return undefined;
      if (scanned >= cap) return "stop";
      let content: string;
      try {
        content = await adapter.read(file);
      } catch {
        errored = true;
        return undefined;
      }
      if (content.includes("\0")) return undefined;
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
      return undefined;
    },
  });

  offenders.sort((a, b) => a.path.localeCompare(b.path) || a.lines - b.lines);
  return {
    status: offenders.length > 0 ? "fail" : partial || errored ? "unknown" : "ok",
    scanned,
    violationCount: offenders.length,
    offenders: offenders.slice(0, 5),
    partial,
  };
}
