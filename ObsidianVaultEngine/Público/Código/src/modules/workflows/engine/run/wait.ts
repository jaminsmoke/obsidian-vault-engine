import { t } from "../../../../core/i18n";

/**
 * Error que ningún `Try / Catch` captura (P260): ejecución detenida o límite
 * de ejecución superado (consultas, pasos). Los límites siguen mandando
 * dentro de bucles y ramas protegidas.
 */
export class FatalRunError extends Error {
  override name = "FatalRunError";
}

/** ¿El error (o su causa, en llamadas anidadas) es fatal? */
export function isFatal(error: unknown): boolean {
  let current: unknown = error;
  for (let depth = 0; current instanceof Error && depth < 16; depth++) {
    if (current instanceof FatalRunError || (current as { fatal?: boolean }).fatal === true) return true;
    current = current.cause;
  }
  return false;
}

export function cancelled(): FatalRunError {
  return new FatalRunError(t("wfe.cancelled"));
}

/** Espera `ms` milisegundos; se corta con un error fatal si la señal se aborta. */
export function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(cancelled());
      return;
    }
    const onAbort = () => {
      window.clearTimeout(timer);
      reject(cancelled());
    };
    const timer = window.setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
