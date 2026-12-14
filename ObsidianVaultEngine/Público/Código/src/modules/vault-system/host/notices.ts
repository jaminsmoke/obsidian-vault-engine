import { Notice } from "obsidian";
import { t } from "../../../core/i18n";
import { errorMessage } from "../../../core/runtime/errors";

/** Duraciones de los notices del módulo (ms). */
export const NOTICE_MS = {
  /** Fallos que el usuario debe leer antes de que desaparezcan. */
  error: 10_000,
  /** Resultados con texto largo (p. ej. cambios en .gitignore). */
  long: 15_000,
} as const;

/** «Error: …» con el mensaje del fallo, igual en todo el módulo (P230). */
export function errorText(error: unknown): string {
  return `${t("common.error")}: ${errorMessage(error)}`;
}

/** Notice estándar de error del módulo (P230). */
export function noticeError(error: unknown, timeoutMs?: number): void {
  new Notice(errorText(error), timeoutMs);
}
