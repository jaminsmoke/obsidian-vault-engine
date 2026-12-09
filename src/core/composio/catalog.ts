import type { App } from "obsidian";

/** Ficha del catálogo tal como la necesita la vista. */
export type CatalogEntry = {
  slug: string;
  /** Toolkit al que pertenece (`github`, `gmail`…), deducido de la ruta o del frontmatter. */
  toolkit: string;
  nombre: string;
  /** Familia de la ficha; es la que agrupa las tools en la vista. */
  familia: string;
  estado: string;
  verificado?: boolean;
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

/**
 * Frontmatter plano (clave, lista de escalares) sin depender del índice de
 * Obsidian, que puede no haber visto todavía notas creadas en bloque.
 */
export function parseFrontmatter(text: string): Record<string, unknown> | null {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!match) return null;
  const data: Record<string, unknown> = {};
  let listKey = "";
  for (const raw of match[1].split(/\r?\n/)) {
    const item = /^\s+-\s+(.*)$/.exec(raw);
    if (item && listKey) {
      const list = data[listKey] as unknown[];
      list.push(unquote(item[1]));
      continue;
    }
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(raw);
    if (!pair) {
      listKey = "";
      continue;
    }
    const [, key, value] = pair;
    if (!value.trim()) {
      data[key] = [];
      listKey = key;
    } else {
      data[key] = unquote(value);
      listKey = "";
    }
  }
  return data;
}

function unquote(value: string): string {
  const text = value.trim();
  if (text.startsWith('"') && text.endsWith('"') && text.length > 1) {
    try {
      return String(JSON.parse(text));
    } catch {
      return text.slice(1, -1);
    }
  }
  return text;
}

export function catalogKey(toolkit: string, slug: string): string {
  return `${toolkit.toLowerCase()}:${slug}`;
}

/**
 * Índice del catálogo de cualquier toolkit. Cada entrada se guarda con la
 * clave `toolkit:slug`, y si un slug solo aparece en un toolkit también se
 * registra suelto para poder resolverlo sin conocer el toolkit.
 */
export async function buildCatalogIndex(app: App): Promise<Map<string, CatalogEntry>> {
  const index = new Map<string, CatalogEntry>();
  const bySlug = new Map<string, string[]>();
  for (const file of app.vault.getMarkdownFiles()) {
    if (!/\/Catálogo\//.test(file.path)) continue;
    let frontmatter: Record<string, unknown> | undefined =
      app.metadataCache.getFileCache(file)?.frontmatter;
    if (!frontmatter) {
      try {
        frontmatter = parseFrontmatter(await app.vault.cachedRead(file)) ?? undefined;
      } catch {
        frontmatter = undefined;
      }
    }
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
      familia: typeof frontmatter.familia === "string" ? frontmatter.familia : "",
      estado: typeof frontmatter.estado === "string" ? frontmatter.estado : "",
      verificado: frontmatter.verificado === true || frontmatter.verificado === "true",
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

/**
 * Ficha completada en el vault. Enrichment (badge / snippets), no puerta de
 * producto: listar, insertar y ejecutar van por la API aunque no haya ficha.
 */
export function isSupported(entry: CatalogEntry | undefined): boolean {
  return Boolean(entry && entry.estado === "completado");
}

/** Ficha completada con una ejecución documentada en Dev. */
export function isVerified(entry: CatalogEntry | undefined): boolean {
  return isSupported(entry) && entry?.verificado === true;
}
