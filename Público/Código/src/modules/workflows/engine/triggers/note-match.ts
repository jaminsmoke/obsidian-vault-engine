import { isPathInside } from "../../../../core/data/paths/inside";
import { forwardSlashes } from "../../../../core/data/paths/posix";

/**
 * ¿La nota encaja con el filtro `match` de un evento `file-open` o `file-modify`?
 * - Prefijo de carpeta: `Privado` o `Privado/`
 * - Glob de carpeta: `Privado/**`
 * - Etiqueta: `tag:#nombre` (frontmatter `tags`)
 */
export function noteMatchesFilter(
  notePath: string,
  match: string,
  noteTags: readonly string[] = [],
): boolean {
  const pattern = forwardSlashes(match.trim());
  if (!pattern) return false;
  const path = forwardSlashes(notePath);

  if (pattern.toLowerCase().startsWith("tag:#")) {
    const wanted = pattern.slice("tag:#".length).trim().toLowerCase();
    if (!wanted) return false;
    return noteTags.some((tag) => tag.replace(/^#/, "").toLowerCase() === wanted);
  }

  if (pattern.endsWith("/**")) {
    const prefix = pattern.slice(0, -3);
    return isPathInside(path, prefix);
  }
  if (pattern.endsWith("/*")) {
    const prefix = pattern.slice(0, -2);
    if (!path.startsWith(`${prefix}/`)) return false;
    return !path.slice(prefix.length + 1).includes("/");
  }
  if (pattern.includes("*")) {
    const escaped = pattern
      .replace(/[.+^${}()|[\]\\]/g, "\\$&")
      .replace(/\*\*/g, "§§")
      .replace(/\*/g, "[^/]*")
      .replace(/§§/g, ".*");
    return new RegExp(`^${escaped}$`, "i").test(path);
  }
  return isPathInside(path, pattern);
}
