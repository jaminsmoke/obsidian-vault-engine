/** Evita que un page-open se dispare varias veces en la misma vista. */
export class PageOpenGuard {
  private readonly keys = new Set<string>();

  /** true la primera vez para esa clave; false si ya se reclamó. */
  claim(key: string): boolean {
    if (this.keys.has(key)) return false;
    this.keys.add(key);
    return true;
  }

  /** Libera las claves de una página para que vuelva a dispararse al reabrirla. */
  release(origin: string): void {
    const prefix = `${origin}#`;
    for (const key of [...this.keys]) {
      if (key.startsWith(prefix)) this.keys.delete(key);
    }
  }

  clear(): void {
    this.keys.clear();
  }
}
