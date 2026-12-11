/** Evita repetir un disparo file-open en la misma vista para la misma nota+evento. */
export class FileOpenGuard {
  private readonly keys = new WeakMap<object, Set<string>>();

  claim(view: object, key: string): boolean {
    let keys = this.keys.get(view);
    if (!keys) {
      keys = new Set();
      this.keys.set(view, keys);
    }
    if (keys.has(key)) return false;
    keys.add(key);
    return true;
  }
}
