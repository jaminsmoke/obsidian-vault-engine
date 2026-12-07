import type { App } from "obsidian";

/** Ficha del catálogo tal como la necesita el panel. */
export type CatalogEntry = {
  slug: string;
  nombre: string;
  estado: string;
  tipo: string;
  recomendado: string[];
  compatible: string[];
  incompatible: string[];
  path: string;
};

function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string" && value.trim()) return [value.trim()];
  return [];
}

/**
 * Índice slug → ficha. Solo cuentan las notas que llevan `slug` en el
 * frontmatter y viven bajo una carpeta `Catálogo`.
 */
export function buildCatalogIndex(app: App): Map<string, CatalogEntry> {
  const index = new Map<string, CatalogEntry>();
  for (const file of app.vault.getMarkdownFiles()) {
    if (!/\/Catálogo\//.test(file.path)) continue;
    const frontmatter = app.metadataCache.getFileCache(file)?.frontmatter;
    if (!frontmatter) continue;
    const slug = typeof frontmatter.slug === "string" ? frontmatter.slug.trim() : "";
    if (!slug) continue;
    index.set(slug, {
      slug,
      nombre: typeof frontmatter.nombre === "string" ? frontmatter.nombre : slug,
      estado: typeof frontmatter.estado === "string" ? frontmatter.estado : "",
      tipo: typeof frontmatter.tipo === "string" ? frontmatter.tipo : "",
      recomendado: asList(frontmatter.bloque_recomendado),
      compatible: asList(frontmatter.bloque_compatible),
      incompatible: asList(frontmatter.bloque_incompatible),
      path: file.path,
    });
  }
  return index;
}

/** Una tool está soportada cuando su ficha existe y está completada. */
export function isSupported(entry: CatalogEntry | undefined): boolean {
  return Boolean(entry && entry.estado === "completado");
}
