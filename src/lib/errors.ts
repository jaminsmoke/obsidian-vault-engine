import { missingPermissionFromDetail } from "./scoped-key";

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
  if (status === 401) {
    return "La clave es inválida o fue rotada; pega una Project API key nueva.";
  }
  if (status === 403) {
    const missing = missingPermissionFromDetail(errorMessage(error));
    if (missing) {
      return `La clave no tiene el permiso «${missing}»; crea una clave acotada con ese área en Composio o amplía la actual creando otra.`;
    }
    return "La clave no tiene permiso para esta operación; revisa los permisos de la clave acotada en Composio.";
  }
  if (status === 429) {
    return "Composio está limitando las peticiones; espera unos minutos y vuelve a probar.";
  }
  if (status && status >= 500) {
    return "Composio respondió con un error temporal; vuelve a probar en unos minutos.";
  }
  if (status === 400) {
    const detail = errorMessage(error);
    const toolkit = /Toolkit '([^']+)' is not allowed/.exec(detail);
    if (toolkit) {
      return `El toolkit «${toolkit[1]}» no está permitido en «Toolkits permitidos»; añádelo en Ajustes para usar esta tool.`;
    }
    if (/is blocked for this session/.test(detail)) {
      return "La tool está bloqueada por la política de la sesión; activa «Permitir acciones de escritura» para crear, editar o borrar.";
    }
    if (detail.includes("[Session Restriction]")) {
      return "Composio bloqueó la tool por la política de la sesión; revisa «Toolkits permitidos» y la escritura en Ajustes.";
    }
  }
  if (status) {
    return `Composio respondió con un error HTTP ${status}: ${errorMessage(error)}`;
  }
  return "No se pudo conectar con Composio; revisa tu conexión y vuelve a probar.";
}
