/**
 * Referencia a un `.base` en work page / panel `view`:
 * ruta relativa del vault, opcionalmente con `#vista`, sin `..`.
 * Extensión alineada a `BASE_FILE_EXTENSION` (`base`).
 */
const BASE_REF_RE = /^[^[\]\r\n#|]+\.base(?:#[^[\]\r\n|#]+)?$/;

export function isValidBaseRef(base: string): boolean {
  return BASE_REF_RE.test(base) && !base.split("/").includes("..");
}
