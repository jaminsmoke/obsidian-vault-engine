import { setIcon } from "obsidian";
import type { ProjectVaultSnapshot } from "../model/types";
import {
  BOUND_ATTR,
  CONTROL_CLASS,
  isHtmlElement,
  MEMBER_CLASS,
  ROOT_ATTR,
  ROOT_CLASS,
  TAG_CLASS,
  TRAILING_CLASS,
} from "./explorer-trailing";

/** Estado de colapso del root sintético (sobrevive a repaints). */
let projectCollapsed = false;

export function isExplorerTreeItem(el: HTMLElement): boolean {
  return el.classList.contains("nav-folder") || el.classList.contains("nav-file");
}

export function isProjectCollapsed(): boolean {
  return projectCollapsed;
}

export function setProjectCollapsed(folder: HTMLElement, collapsed: boolean): void {
  projectCollapsed = collapsed;
  folder.classList.toggle("is-collapsed", collapsed);
  const icon = folder.querySelector(":scope > .nav-folder-title .collapse-icon");
  if (icon && isHtmlElement(icon)) icon.classList.toggle("is-collapsed", collapsed);
}

/** Reaplica el estado de colapso tras paint. */
export function reapplyProjectCollapsed(folder: HTMLElement): void {
  setProjectCollapsed(folder, projectCollapsed);
}

function bindProjectToggle(folder: HTMLElement, title: HTMLElement): void {
  if (title.getAttribute(BOUND_ATTR) === "1") return;
  title.setAttribute(BOUND_ATTR, "1");
  title.addEventListener("click", (event) => {
    const target = event.target;
    if (
      target instanceof Element &&
      (target.closest(`.${TRAILING_CLASS}`) ||
        target.closest(`.${TAG_CLASS}`) ||
        target.closest(`.${CONTROL_CLASS}`))
    ) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    setProjectCollapsed(folder, !folder.classList.contains("is-collapsed"));
  });
}

/**
 * Saca cualquier hijo que quedara anidado en el bucket (layout antiguo con reparent)
 * y elimina el Project Vault sintético.
 */
export function teardownSyntheticRoot(rootChildren: HTMLElement): void {
  const orphanRoot = rootChildren.querySelector(`:scope > .${ROOT_CLASS}`);
  if (!orphanRoot || !isHtmlElement(orphanRoot)) return;
  const bucket = orphanRoot.querySelector(":scope > .nav-folder-children");
  if (bucket && isHtmlElement(bucket)) {
    for (const child of Array.from(bucket.children)) {
      rootChildren.insertBefore(child, orphanRoot);
    }
  }
  orphanRoot.remove();
}

/** Root sintético del Project Vault (cabecera; no aloja hijos de Obsidian). */
export function ensureSyntheticRoot(
  rootChildren: HTMLElement,
  snapshot: ProjectVaultSnapshot,
): HTMLElement {
  let root = rootChildren.querySelector(`:scope > .${ROOT_CLASS}`);
  if (root && isHtmlElement(root)) {
    const name = root.querySelector(":scope > .nav-folder-title .nav-folder-title-content");
    if (name && isHtmlElement(name) && name.textContent !== snapshot.protocol.title) {
      name.setText(snapshot.protocol.title);
    }
    const title = root.querySelector(":scope > .nav-folder-title");
    if (title && isHtmlElement(title)) bindProjectToggle(root, title);
    setProjectCollapsed(root, projectCollapsed);
    return root;
  }

  const folder = rootChildren.createDiv({
    cls: `tree-item nav-folder ${ROOT_CLASS}`,
  });
  const title = folder.createDiv({
    cls: "tree-item-self nav-folder-title is-clickable mod-collapsible",
    attr: { [ROOT_ATTR]: "1" },
  });
  const collapse = title.createDiv({ cls: "tree-item-icon collapse-icon" });
  setIcon(collapse, "right-triangle");
  title.createDiv({
    cls: "tree-item-inner nav-folder-title-content",
    text: snapshot.protocol.title,
  });
  // Bucket vacío a propósito: los miembros reales son hermanos, no hijos.
  folder.createDiv({ cls: "tree-item-children nav-folder-children" });
  bindProjectToggle(folder, title);

  setProjectCollapsed(folder, projectCollapsed);
  rootChildren.insertBefore(folder, rootChildren.firstChild);
  return folder;
}

/**
 * Marca el primer nivel como miembros del Project Vault **sin reparentar**.
 * Migración: si aún hay ítems dentro del bucket (versiones ≤0.8.25), los saca.
 */
export function markProjectMembers(
  rootChildren: HTMLElement,
  synthetic: HTMLElement,
): void {
  const bucket = synthetic.querySelector(":scope > .nav-folder-children");
  if (bucket && isHtmlElement(bucket)) {
    for (const child of Array.from(bucket.children)) {
      if (!isHtmlElement(child) || !isExplorerTreeItem(child)) continue;
      rootChildren.insertBefore(child, synthetic.nextSibling);
    }
  }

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

/** @deprecated Alias: el layout nuevo ya no reparenta; solo marca. */
export const wrapProjectMembers = markProjectMembers;

export function clearMemberMarks(rootChildren: HTMLElement): void {
  for (const member of Array.from(rootChildren.querySelectorAll(`.${MEMBER_CLASS}`))) {
    if (!isHtmlElement(member)) continue;
    member.classList.remove(MEMBER_CLASS);
  }
}
