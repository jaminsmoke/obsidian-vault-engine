import { t } from "../../../core/i18n";
import {
  BINARY_EXTENSIONS,
  configDirNormOf,
  countLines,
  DEFAULT_CAP,
  extensionOf,
  isNoiseFolder,
  MAX_FILE_BYTES,
  type EvaluateOptions,
  type RuleEvalAdapter,
  type RuleEvaluation,
  type RuleEvaluationStatus,
  type RuleOffender,
} from "./types";

/** Evalúa `maxLinesPerFile` sobre el subárbol indicado. Nunca lanza. */
export async function evaluateMaxLines(
  adapter: RuleEvalAdapter,
  scopePath: string,
  maxLines: number,
  options: EvaluateOptions = {},
): Promise<RuleEvaluation> {
  const cap = options.cap ?? DEFAULT_CAP;
  const configDirNorm = configDirNormOf(adapter);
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
      if (!isNoiseFolder(sub, configDirNorm)) queue.push(sub);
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
  const configDirNorm = configDirNormOf(adapter);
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
      if (!isNoiseFolder(sub, configDirNorm)) queue.push(sub);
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
