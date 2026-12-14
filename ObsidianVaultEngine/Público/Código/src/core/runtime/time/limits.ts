/** Vigencia en memoria de las listas cacheadas (herramientas y apps). */
export const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;

/** Vigencia de las copias en disco antes de descartarlas al arrancar. */
export const DISK_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** Espera máxima y paso de sondeo al conectar una app. */
export const CONNECTION_WAIT_TIMEOUT_MS = 90000;
export const CONNECTION_POLL_INTERVAL_MS = 2000;

/** Segunda pasada del renderizado de `composio:` en línea (el DOM aún se está montando). */
export const INLINE_RERENDER_DELAY_MS = 50;

/** Elementos por nodo y ejecución del motor de workflows. */
export const MAX_WORKFLOW_ITEMS = 2000;

/** Filas que devuelve un nodo dataview si no fija un límite. */
export const DEFAULT_DATAVIEW_LIMIT = 100;

/** Filas que se publican en una Base. */
export const MAX_BASE_ROWS = 2000;

/** Limita un valor numérico al rango cerrado [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
