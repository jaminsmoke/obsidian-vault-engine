/** Clave estable de una ejecución, incluida la nota que aporta el contexto. */
export function runKey(
  path: string,
  event?: string,
  params?: Record<string, unknown>,
  origin?: string,
): string {
  const entries = Object.entries(params ?? {})
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return JSON.stringify([path, event, origin ?? path, entries]);
}
