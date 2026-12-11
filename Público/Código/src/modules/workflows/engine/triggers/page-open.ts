import type { WorkpageOpening } from "../../../workpages/open-context";

/** Evita repetir un disparo durante la misma apertura, aunque el DOM se reconstruya. */
export class PageOpenGuard {
  private readonly keys = new WeakMap<WorkpageOpening, Set<string>>();

  claim(opening: WorkpageOpening, key: string): boolean {
    if (!opening.isCurrent()) return false;
    let keys = this.keys.get(opening);
    if (!keys) {
      keys = new Set();
      this.keys.set(opening, keys);
    }
    if (keys.has(key)) return false;
    keys.add(key);
    return true;
  }
}
