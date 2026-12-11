import { t } from "../../../core/i18n";
import type { HygieneChanges } from "../hygiene/hygiene";
import type { GitPresence } from "../model/types";

/** Elección del mensaje del init según lo que realmente cambió (P178). */
export type InitOutcome = {
  /** La bóveda ya tenía protocolo antes de este intento. */
  already: boolean;
  /** Archivos creados por el scaffold. */
  created: number;
  /** El `.gitignore` ya estaba correcto. */
  ignoreUnchanged: boolean;
  /** Faltan piezas o falló algo. */
  incomplete: boolean;
};

export type InitMessageKey = "vs.init.already" | "vs.init.done" | "vs.init.incomplete";

export function initReportKey(outcome: InitOutcome): InitMessageKey {
  if (outcome.incomplete) return "vs.init.incomplete";
  if (outcome.already && outcome.created === 0 && outcome.ignoreUnchanged) {
    return "vs.init.already";
  }
  return "vs.init.done";
}

export type IgnoreResult = "created" | "updated" | "unchanged" | "needed";

export type IgnoreMessageKey =
  | "vs.ignore.created"
  | "vs.ignore.changed"
  | "vs.ignore.unchanged";

/**
 * P189: `unchanged` solo significa «ya estaba» si el `.gitignore` existía antes
 * del scaffold. En una bóveda vacía lo crea la propia inicialización.
 */
export function initIgnoreKey(
  result: IgnoreResult,
  hadGitignore: boolean,
): IgnoreMessageKey {
  if (result === "created") return "vs.ignore.created";
  if (result === "unchanged") {
    return hadGitignore ? "vs.ignore.unchanged" : "vs.ignore.created";
  }
  return "vs.ignore.changed";
}

/**
 * Líneas de aviso del informe de init. P190: el recordatorio de archivos ya
 * versionados solo se añade cuando hay repositorio Git.
 */
export function initWarningLines(input: {
  outside: string;
  ignoreResult: IgnoreResult | null;
  hadGitignore: boolean;
  git: GitPresence;
}): string[] {
  const lines = [input.outside];
  if (input.ignoreResult) {
    lines.push(t(initIgnoreKey(input.ignoreResult, input.hadGitignore)));
  } else {
    lines.push(
      t(input.git === "none" ? "vs.ignore.checkFailed" : "vs.init.ignoreWarning"),
    );
  }
  if (input.git !== "none") lines.push(t("vs.init.trackedWarning"));
  return lines;
}

/**
 * P191: el informe dice qué claves de `configDir/app.json` se tocaron, o que no
 * se tocó nada por falta de permiso o porque ya estaban los valores.
 */
export function initHygieneLines(input: {
  allowed: boolean;
  changes: HygieneChanges | null;
}): string[] {
  if (!input.allowed) return [t("vs.hygiene.reportSkipped")];
  const lines: string[] = [];
  if (input.changes?.filtersAdded.length) {
    lines.push(
      t("vs.hygiene.reportFilters", { filters: input.changes.filtersAdded.join(", ") }),
    );
  }
  if (input.changes?.showUnsupportedFiles) {
    lines.push(t("vs.hygiene.reportExtensions"));
  }
  return lines.length ? lines : [t("vs.hygiene.reportUnchanged")];
}
