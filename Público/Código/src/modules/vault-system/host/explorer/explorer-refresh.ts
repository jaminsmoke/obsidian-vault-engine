/** Callback de repaint del explorer Project Vault (lo registra `explorer.ts`). */
let refreshExplorer: (() => void) | undefined;

/** Repinta el árbol Vault System tras rediscover / ajustes. */
export function refreshProjectVaultExplorer(): void {
  refreshExplorer?.();
}

/** Enlaza el schedule del explorer (una sola vez al registrar). */
export function bindProjectVaultExplorerRefresh(schedule: () => void): () => void {
  refreshExplorer = schedule;
  return () => {
    if (refreshExplorer === schedule) refreshExplorer = undefined;
  };
}
