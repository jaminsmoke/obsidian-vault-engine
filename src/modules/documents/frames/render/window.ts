/** Elementos visibles de una lista o timeline: límite entre 1 y 200. */
export function collectionWindow<T>(items: T[], limit?: number): T[] {
  return items.slice(0, Math.min(Math.max(limit ?? 50, 1), 200));
}
