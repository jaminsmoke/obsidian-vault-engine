import { gunzipText, gzipText } from "./gzip";

/** Parte del adaptador del Vault que usan las cachés; así no se importa `obsidian`. */
export type DiskAdapter = {
  read(path: string): Promise<string>;
  write(path: string, data: string): Promise<void>;
  readBinary(path: string): Promise<ArrayBuffer>;
  writeBinary(path: string, data: ArrayBuffer): Promise<void>;
  remove(path: string): Promise<void>;
  stat(path: string): Promise<{ size: number } | null>;
};

/**
 * Fichero JSON en la carpeta del plugin. Con `gzip` guarda `<nombre>.gz` y
 * trata `<nombre>` como copia antigua sin comprimir (se lee y se borra).
 */
export class DiskCache {
  constructor(
    private readonly adapter: DiskAdapter,
    private readonly dir: string | undefined,
    private readonly name: string,
    private readonly gzip = false,
  ) {}

  private get plainPath(): string | null {
    return this.dir ? `${this.dir}/${this.name}` : null;
  }

  private get primaryPath(): string | null {
    if (!this.gzip) return this.plainPath;
    return this.dir ? `${this.dir}/${this.name}.gz` : null;
  }

  /** Todas las rutas que puede ocupar esta caché. */
  paths(): string[] {
    return [this.primaryPath, this.plainPath].filter(
      (path, index, all): path is string => Boolean(path) && all.indexOf(path) === index,
    );
  }

  async read(): Promise<string | null> {
    const primary = this.primaryPath;
    if (this.gzip && primary) {
      try {
        const text = gunzipText(await this.adapter.readBinary(primary));
        if (text) return text;
      } catch {
        // Sin copia comprimida: se prueba el JSON antiguo.
      }
    }
    const plain = this.plainPath;
    if (!plain) return null;
    try {
      return await this.adapter.read(plain);
    } catch {
      return null;
    }
  }

  /** La caché en disco es opcional: los errores de escritura se ignoran. */
  async write(json: string): Promise<void> {
    const primary = this.primaryPath;
    const plain = this.plainPath;
    if (!primary) return;
    try {
      const compressed = this.gzip ? gzipText(json) : null;
      if (compressed) {
        await this.adapter.writeBinary(primary, compressed);
        if (plain) await this.adapter.remove(plain).catch(() => {});
      } else if (plain) {
        await this.adapter.write(plain, json);
      }
    } catch {
      // Sin escritura en disco: la copia en memoria sigue valiendo.
    }
  }

  async remove(): Promise<void> {
    await Promise.all(this.paths().map((path) => this.adapter.remove(path).catch(() => {})));
  }

  /** Tamaño en bytes de la copia vigente (la comprimida, o la antigua si no hay). */
  async size(): Promise<number> {
    for (const path of this.paths()) {
      try {
        const size = (await this.adapter.stat(path))?.size ?? 0;
        if (size) return size;
      } catch {
        // Se prueba la siguiente ruta.
      }
    }
    return 0;
  }
}

/**
 * Lee una caché y devuelve sus elementos si no ha caducado, `accepts` valida su
 * cabecera (huella, sesión…) y hay al menos uno; si no, `null`.
 */
export async function loadCacheItems<T, M extends { at?: number; items?: T[] }>(
  cache: DiskCache,
  ttlMs: number,
  accepts: (meta: M) => boolean,
  now = Date.now(),
): Promise<{ at: number; items: T[] } | null> {
  try {
    const raw = await cache.read();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as M;
    const at = parsed.at ?? 0;
    if (now - at >= ttlMs || !accepts(parsed)) return null;
    if (!Array.isArray(parsed.items) || parsed.items.length === 0) return null;
    return { at, items: parsed.items };
  } catch {
    return null;
  }
}
