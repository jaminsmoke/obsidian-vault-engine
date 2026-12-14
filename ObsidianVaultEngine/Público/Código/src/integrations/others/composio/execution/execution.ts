import type { ComposioExecutionResult } from "../client";
import { t } from "../../../../core/i18n";
import { isRecord } from "../../../../core/data/guards";

/**
 * True si la ejecución no debe tratarse como éxito.
 * Composio: mirar `result_type` (`failed` / `blocked`); un `failed` puede
 * traer `error` vacío. Extensión nuestra: HTTP ≥400 dentro de `data` (p. ej. GitHub).
 */
export function isExecutionFailed(result: ComposioExecutionResult): boolean {
  const type = result.result_type ?? result.resultType;
  if (type === "failed" || type === "blocked") return true;
  if (type !== "completed" && result.error) return true;
  const data = result.data;
  return Boolean(
    data &&
      isRecord(data) &&
      typeof data.status === "number" &&
      data.status >= 400,
  );
}

/** True si el fallo apunta a una clave de Composio inválida o rotada. */
export function isInvalidKeyError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid api key") ||
    lower.includes("api key is invalid") ||
    lower.includes("invalid or was rotated")
  );
}

/** Traduce los fallos conocidos de Composio y conserva el texto original. */
function localizedFailure(message: string): string {
  if (isInvalidKeyError(message)) {
    return t("error.invalidKey", { detail: message });
  }
  const lower = message.toLowerCase();
  if (
    lower.includes("no connected account") ||
    lower.includes("connected account not found") ||
    lower.includes("no active connection")
  ) {
    return t("error.noAccount", { detail: message });
  }
  return message;
}

/** Mensaje legible para un fallo de ejecución o un error HTTP de la tool. */
export function executionErrorMessage(result: ComposioExecutionResult): string {
  if (result.error) return localizedFailure(result.error);
  if (typeof result.message === "string" && result.message.trim()) {
    return localizedFailure(result.message);
  }
  const data = result.data;
  if (isRecord(data)) {
    const message = data.message;
    if (typeof message === "string" && message.trim()) return localizedFailure(message);
  }
  return t("block.toolError");
}

/** Cuerpo útil de la respuesta (`data`); si falta, el propio sobre (legado). */
export function executionPayload(result: { data?: unknown }): unknown {
  return result.data ?? result;
}
