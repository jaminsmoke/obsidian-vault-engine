import {
  isOwnPaintNode,
  MEMBER_CLASS,
  ROOT_CLASS,
} from "./explorer-trailing";

function asElement(node: Node): Element | null {
  // Evita `instanceof Element` (falla entre ventanas / happy-dom vs lib.dom).
  return node.nodeType === 1 ? (node as Element) : null;
}

/**
 * Ruido del paint propio.
 * La inserción del root se ignora (anti-loop); su eliminación debe repintar.
 */
function isIgnorableAddedNode(node: Node): boolean {
  if (isOwnPaintNode(node)) return true;
  const el = asElement(node);
  if (!el) return false;
  return (
    el.classList.contains(ROOT_CLASS) ||
    el.classList.contains(MEMBER_CLASS)
  );
}

function isRemovedSyntheticRoot(node: Node): boolean {
  const el = asElement(node);
  return Boolean(el?.classList.contains(ROOT_CLASS));
}

/** Solo repintar si hay cambios estructurales reales del file explorer. */
export function mutationNeedsRepaint(records: MutationRecord[]): boolean {
  for (const record of records) {
    if (record.type !== "childList") continue;
    for (const node of Array.from(record.addedNodes)) {
      if (isIgnorableAddedNode(node)) continue;
      if (asElement(node)) return true;
    }
    for (const node of Array.from(record.removedNodes)) {
      if (isRemovedSyntheticRoot(node)) return true;
      if (isOwnPaintNode(node)) continue;
      if (asElement(node)) return true;
    }
  }
  return false;
}
