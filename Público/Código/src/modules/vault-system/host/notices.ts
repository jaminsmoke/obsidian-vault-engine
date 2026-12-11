import { Notice } from "obsidian";
import { t } from "../../../core/i18n";
import { errorMessage } from "../../../core/runtime/errors";

/** «Error: …» con el mensaje del fallo, igual en todo el módulo (P230). */
export function errorText(error: unknown): string {
  return `${t("common.error")}: ${errorMessage(error)}`;
}

/** Notice estándar de error del módulo (P230). */
export function noticeError(error: unknown, timeoutMs?: number): void {
  new Notice(errorText(error), timeoutMs);
}
