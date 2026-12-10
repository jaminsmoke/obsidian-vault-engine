import { Notice } from "obsidian";
import { t } from "../i18n";
import { errorMessage } from "./errors";

/** Notice de producto con el mensaje ya resuelto. */
export function noticeMessage(message: string): void {
  new Notice(t("common.pluginNotice", { message }));
}

/** Notice de producto a partir de un error desconocido. */
export function noticeError(error: unknown): void {
  noticeMessage(errorMessage(error));
}
