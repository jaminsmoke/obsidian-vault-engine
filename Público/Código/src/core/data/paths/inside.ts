import { forwardSlashes } from "./posix";

/**
 * True si `path` es `root` o está dentro de él (`root/…`), por segmentos
 * completos: `foo-bar` no está dentro de `foo`.
 *
 * Solo unifica separadores (`\` → `/`); no recorta barras iniciales/finales ni
 * cambia mayúsculas, así que ambas rutas deben llegar ya normalizadas (p. ej.
 * con `posix()`) y en la misma caja. Una raíz vacía no contiene ninguna ruta
 * relativa normalizada (solo coincide con `""`): quien quiera «todo el vault»
 * para un ámbito vacío debe decidirlo antes (`!scope || isPathInside(…)`).
 */
export function isPathInside(path: string, root: string): boolean {
  const target = forwardSlashes(path);
  const base = forwardSlashes(root);
  return target === base || target.startsWith(`${base}/`);
}
