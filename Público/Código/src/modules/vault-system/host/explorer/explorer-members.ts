/** Marcas de miembro del Project Vault en el primer nivel del explorador (sin deps de Obsidian). */
import { isHtmlElement, MEMBER_CLASS, ROOT_CLASS } from "./explorer-trailing";

function isExplorerTreeItem(el: HTMLElement): boolean {
  return el.classList.contains("nav-folder") || el.classList.contains("nav-file");
}

/**
 * Marca el primer nivel como miembros del Project Vault **sin reparentar**.
 */
export function markProjectMembers(
  rootChildren: HTMLElement,
  synthetic: HTMLElement,
): void {
  // Quitar marcas stale de ítems reciclados por Obsidian.
  for (const member of Array.from(rootChildren.querySelectorAll(`:scope > .${MEMBER_CLASS}`))) {
    if (!isHtmlElement(member)) continue;
    if (member === synthetic) continue;
    if (!isExplorerTreeItem(member)) member.classList.remove(MEMBER_CLASS);
  }

  for (const child of Array.from(rootChildren.children)) {
    if (!isHtmlElement(child) || child === synthetic) continue;
    if (!isExplorerTreeItem(child)) continue;
    if (child.classList.contains(ROOT_CLASS)) continue;
    child.classList.add(MEMBER_CLASS);
  }
}

export function clearMemberMarks(rootChildren: HTMLElement): void {
  for (const member of Array.from(rootChildren.querySelectorAll(`.${MEMBER_CLASS}`))) {
    if (!isHtmlElement(member)) continue;
    member.classList.remove(MEMBER_CLASS);
  }
}
