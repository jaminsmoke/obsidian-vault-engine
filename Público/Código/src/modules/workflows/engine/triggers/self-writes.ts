/**
 * Protección contra bucles (P266): cuando un workflow escribe en un archivo,
 * esa escritura se recuerda unos segundos. Un disparo de suscripción sobre el
 * mismo archivo dentro de la ventana se reconoce como propio y se descarta, así
 * que un workflow que escribe en el archivo que lo dispara no gira sin fin.
 */
export const SELF_WRITE_WINDOW_MS = 5_000;

const recent = new Map<string, number>();

function prune(now: number): void {
  if (recent.size <= 256) return;
  for (const [path, at] of recent) if (now - at > SELF_WRITE_WINDOW_MS) recent.delete(path);
}

/** Marca una ruta escrita por un workflow. */
export function markSelfWrite(path: string, now = Date.now()): void {
  prune(now);
  recent.set(path, now);
}

/** True (y se olvida) si la última escritura de esa ruta fue de un workflow. */
export function consumeSelfWrite(path: string, now = Date.now()): boolean {
  const at = recent.get(path);
  if (at === undefined) return false;
  recent.delete(path);
  return now - at <= SELF_WRITE_WINDOW_MS;
}

/** Olvida todas las marcas (al descargar el plugin). */
export function forgetSelfWrites(): void {
  recent.clear();
}
