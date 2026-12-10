import { t } from "../i18n";
import { missingPermissionFromDetail } from "../security/keys/scoped-key";

export function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

/** Código HTTP de un fallo de Composio, si lo trae. */
export function httpStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const status = (error as { status?: unknown }).status;
  return typeof status === "number" ? status : undefined;
}

/** Traduce un fallo de Composio a un mensaje con el siguiente paso. */
export function explainComposioError(error: unknown): string {
  const status = httpStatus(error);
  if (status === 401) return t("error.401");
  if (status === 403) {
    const missing = missingPermissionFromDetail(errorMessage(error));
    if (missing) return t("error.403.missing", { permission: missing });
    return t("error.403");
  }
  if (status === 429) return t("error.429");
  if (status && status >= 500) return t("error.5xx");
  if (status === 400) {
    const detail = errorMessage(error);
    const toolkit = /Toolkit '([^']+)' is not allowed/.exec(detail);
    if (toolkit) return t("error.400.toolkit", { toolkit: toolkit[1] ?? "" });
    if (/is blocked for this session/.test(detail)) return t("error.400.blocked");
    if (detail.includes("[Session Restriction]")) return t("error.400.session");
  }
  if (status) {
    return t("error.http", { status, detail: errorMessage(error) });
  }
  return t("error.network");
}
