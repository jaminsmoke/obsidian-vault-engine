/** Normaliza separadores y quita barras al inicio/final (rutas de vault). */
export function posix(path: string): string {
  return path.replace(/\\/g, "/").replace(/^\/+/, "").replace(/\/+$/, "");
}
