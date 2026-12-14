/** Cambia separadores de Windows (`\`) por `/` sin tocar las barras de los extremos. */
export function forwardSlashes(path: string): string {
  return path.includes("\\") ? path.replace(/\\/g, "/") : path;
}

/** Normaliza separadores y quita solo las barras iniciales (conserva las finales). */
export function posixRelative(path: string): string {
  return forwardSlashes(path).replace(/^\/+/, "");
}

/** Normaliza separadores y quita barras al inicio/final (rutas de vault). */
export function posix(path: string): string {
  return posixRelative(path).replace(/\/+$/, "");
}
