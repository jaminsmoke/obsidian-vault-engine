/**
 * Candado corto compartido entre explorers (Project Vault + Workspaces)
 * para que un MutationObserver no dispare repaints en cascada.
 */
let locked = false;
let unlockTimer = 0;

/** True mientras un explorer está pintando o en la cola de enfriamiento. */
export function isExplorerPaintLocked(): boolean {
  return locked;
}

/**
 * Ejecuta `fn` con el candado activo y lo mantiene `holdMs` tras terminar
 * (cubre mutaciones DOM asíncronas del propio paint).
 */
export function withExplorerPaintLock(fn: () => void, holdMs = 100): void {
  locked = true;
  if (unlockTimer) {
    globalThis.clearTimeout(unlockTimer);
    unlockTimer = 0;
  }
  try {
    fn();
  } finally {
    unlockTimer = globalThis.setTimeout(() => {
      locked = false;
      unlockTimer = 0;
    }, holdMs) as unknown as number;
  }
}
