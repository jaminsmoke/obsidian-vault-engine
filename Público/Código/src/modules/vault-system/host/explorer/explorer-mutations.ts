import {
  isOwnPaintNode,
  MEMBER_CLASS,
  ROOT_CLASS,
} from "./explorer-trailing";

function asElement(node: Node): Element | null {
  // Evita `instanceof Element` (falla entre ventanas / happy-dom vs lib.dom).
  return node.nodeType === 1 ? (node as Element) : null;
}

function hasSyntheticRoot(node: Node): boolean {
  const el = asElement(node);
  if (!el) return false;
  if (el.classList.contains(ROOT_CLASS)) return true;
  return Boolean(el.querySelector?.(`.${ROOT_CLASS}`));
}

/**
 * Mutación de hijos dentro de una carpeta real (zona/subbóveda).
 * Es el ruido de colapsar/expandir: no debe forzar un repaint estructural.
 */
function isNestedFolderChildrenMutation(record: MutationRecord): boolean {
  const target = asElement(record.target);
  if (!target) return false;
  const isChildren =
    target.classList.contains("nav-folder-children") ||
    target.classList.contains("tree-item-children");
  if (!isChildren) return false;
  const folder = target.parentElement;
  if (!folder?.classList.contains("nav-folder")) return false;
  // Bucket del root sintético: si algo se mueve ahí, sí nos importa.
  if (folder.classList.contains(ROOT_CLASS)) return false;
  return true;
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

/** True si algún record elimina el root sintético (directo o dentro de un bloque). */
export function mutationRemovesSyntheticRoot(records: MutationRecord[]): boolean {
  for (const record of records) {
    if (record.type !== "childList") continue;
    for (const node of Array.from(record.removedNodes)) {
      if (hasSyntheticRoot(node)) return true;
    }
  }
  return false;
}

/**
 * Solo repintar si hay cambios estructurales reales del file explorer.
 * Colapsar/expandir zonas (Privado/Público) muta `.nav-folder-children`
 * anidados: eso se ignora para no pelear con Obsidian ni hacer parpadear el root.
 */
export function mutationNeedsRepaint(records: MutationRecord[]): boolean {
  if (mutationRemovesSyntheticRoot(records)) return true;

  for (const record of records) {
    if (record.type !== "childList") continue;
    if (isNestedFolderChildrenMutation(record)) continue;

    for (const node of Array.from(record.addedNodes)) {
      if (isIgnorableAddedNode(node)) continue;
      if (asElement(node)) return true;
    }
    for (const node of Array.from(record.removedNodes)) {
      if (isOwnPaintNode(node)) continue;
      if (asElement(node)) return true;
    }
  }
  return false;
}
