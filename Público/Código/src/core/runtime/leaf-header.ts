import type { WorkspaceLeaf } from "obsidian";

/**
 * Refresca el título de la pestaña. `updateHeader` es una API interna de
 * Obsidian que no está en los tipos; se comprueba antes de llamarla (P194).
 */
export function refreshLeafHeader(leaf: WorkspaceLeaf): void {
  const target = leaf as WorkspaceLeaf & { updateHeader?: () => void };
  target.updateHeader?.();
}
