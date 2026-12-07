import type { App } from "obsidian";

/** Ficha del catálogo tal como la necesita el panel. */
export type CatalogEntry = {
  slug: string;
  /** Toolkit al que pertenece (`github`, `gmail`…), deducido de la ruta o del frontmatter. */
  toolkit: string;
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

/** `…/Conexiones/GitHub/Catálogo/Ramas/x.md` → `github`. */
export function toolkitFromPath(path: string): string {
  const match = /Conexiones\/([^/]+)\/Catálogo\//i.exec(path);
  if (!match) return "";
  return match[1].trim().toLowerCase();
}

export function catalogKey(toolkit: string, slug: string): string {
  return `${toolkit.toLowerCase()}:${slug}`;
}

/**
 * Índice del catálogo de cualquier toolkit. Cada entrada se guarda con la
 * clave `toolkit:slug`, y si un slug solo aparece en un toolkit también se
 * registra suelto para poder resolverlo sin conocer el toolkit.
 */
export function buildCatalogIndex(app: App): Map<string, CatalogEntry> {
  const index = new Map<string, CatalogEntry>();
  const bySlug = new Map<string, string[]>();
  for (const file of app.vault.getMarkdownFiles()) {
    if (!/\/Catálogo\//.test(file.path)) continue;
    const frontmatter: Record<string, unknown> | undefined = app.metadataCache.getFileCache(file)?.frontmatter;
    if (!frontmatter) continue;
    const slug = typeof frontmatter.slug === "string" ? frontmatter.slug.trim() : "";
    if (!slug) continue;
    const declarado = [frontmatter.toolkit, frontmatter.toolkit_slug].find(
      (value): value is string => typeof value === "string" && value.trim() !== "",
    );
    const toolkit = (declarado?.trim().toLowerCase() || "") || toolkitFromPath(file.path);
    const entry: CatalogEntry = {
      slug,
      toolkit,
      nombre: typeof frontmatter.nombre === "string" ? frontmatter.nombre : slug,
      estado: typeof frontmatter.estado === "string" ? frontmatter.estado : "",
      tipo: typeof frontmatter.tipo === "string" ? frontmatter.tipo : "",
      recomendado: asList(frontmatter.bloque_recomendado),
      compatible: asList(frontmatter.bloque_compatible),
      incompatible: asList(frontmatter.bloque_incompatible),
      path: file.path,
    };
    index.set(catalogKey(toolkit, slug), entry);
    bySlug.set(slug, [...(bySlug.get(slug) ?? []), catalogKey(toolkit, slug)]);
  }
  for (const [slug, keys] of bySlug) {
    if (keys.length === 1) index.set(slug, index.get(keys[0]) as CatalogEntry);
  }
  return index;
}

/** Resuelve la ficha de una tool por su toolkit y, si no, por su slug suelto. */
export function lookupEntry(
  index: Map<string, CatalogEntry>,
  tool: { slug: string; toolkit?: { slug?: string } | null },
): CatalogEntry | undefined {
  const toolkit = tool.toolkit?.slug?.trim() ?? "";
  if (toolkit) {
    const direct = index.get(catalogKey(toolkit, tool.slug));
    if (direct) return direct;
  }
  return index.get(tool.slug);
}

/** Una tool está soportada cuando su ficha existe y está completada. */
export function isSupported(entry: CatalogEntry | undefined): boolean {
  return Boolean(entry && entry.estado === "completado");
}
