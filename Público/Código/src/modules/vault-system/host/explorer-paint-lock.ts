/**
 * Candado corto compartido entre explorers (Project Vault + Workspaces)
 * para que un MutationObserver no dispare repaints en cascada.
 */
let locked = false;
let unlockTimer = 0;
const unlockListeners = new Set<() => void>();

/** True mientras un explorer está pintando o en la cola de enfriamiento. */
export function isExplorerPaintLocked(): boolean {
  return locked;
}

/** Aviso único tras liberar el candado (ensure-alive del root, etc.). */
export function onExplorerPaintUnlock(listener: () => void): () => void {
  unlockListeners.add(listener);
  return () => {
    unlockListeners.delete(listener);
  };
}

function notifyUnlock(): void {
  for (const listener of Array.from(unlockListeners)) {
    try {
      listener();
    } catch {
      /* no tumbar otros listeners */
    }
  }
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
      notifyUnlock();
    }, holdMs) as unknown as number;
  }
}
