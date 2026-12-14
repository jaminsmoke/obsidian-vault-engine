import type { WorkspaceLeaf } from "obsidian";

/**
 * Refresca el título de la pestaña. `updateHeader` es una API interna de
 * Obsidian que no está en los tipos; se comprueba antes de llamarla (P194).
 */
export function refreshLeafHeader(leaf: WorkspaceLeaf): void {
  const target = leaf as WorkspaceLeaf & { updateHeader?: () => void };
  target.updateHeader?.();
}

/**
 * Fuerza la vista si la hoja quedó diferida (típico tras restaurar el layout o
 * recargar el plugin) y luego refresca el título. Sin esto, una pestaña diferida
 * muestra el id del view type en vez de `getDisplayText()` (P194).
 */
export async function ensureLeafHeader(leaf: WorkspaceLeaf): Promise<void> {
  const target = leaf as WorkspaceLeaf & { loadIfDeferred?: () => Promise<void> };
  await target.loadIfDeferred?.();
  refreshLeafHeader(leaf);
}
