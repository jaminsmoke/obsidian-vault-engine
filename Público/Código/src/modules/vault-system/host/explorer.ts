import { setIcon, type Plugin } from "obsidian";
import type ComposioToolsPlugin from "../../../main";
import {
  classifyVaultFolder,
  findSubvault,
  subvaultTypeLabel,
  vaultTrackLabel,
  vaultTreeRoleLabel,
  type VaultTreeRole,
} from "../tree";
import type { ProjectVaultSnapshot } from "../types";

/** Clase propia: no reutilizar composio-nav-folder-tag (Workspaces la borra). */
const TAG_CLASS = "composio-nav-vault-tag";
const ROLE_TAG_CLASS = "composio-nav-vault-role";
const TRACK_CLASS = "composio-nav-track-tag";
const ROOT_CLASS = "composio-project-vault-root";
const MEMBER_CLASS = "composio-project-vault-member";
const ROOT_ATTR = "data-composio-project-root";
const ROLE_ATTR = "data-composio-vault-role";
const BOUND_ATTR = "data-composio-project-bound";

/** Estado de colapso del root sintético (sobrevive a repaints). */
let projectCollapsed = false;

function isHtmlElement(node: Element): node is HTMLElement {
  const view = node.ownerDocument.defaultView;
  return Boolean(view && node instanceof view.HTMLElement);
}

/** Contenedor de hijos de primer nivel del file explorer (Obsidian actual). */
function rootItemContainer(navFiles: HTMLElement): HTMLElement | null {
  const wrap = navFiles.firstElementChild;
  if (wrap && isHtmlElement(wrap)) return wrap;
  return navFiles;
}

function ensureTag(title: HTMLElement, kindClass: string, text: string): void {
  const tag = title.querySelector(`:scope > .${kindClass}`);
  let el = tag && isHtmlElement(tag) ? tag : null;
  if (!el) {
    el = title.createSpan({ cls: `nav-file-tag ${TAG_CLASS} ${kindClass}` });
    if (kindClass === ROLE_TAG_CLASS) {
      const track = title.querySelector(`:scope > .${TRACK_CLASS}`);
      if (track) title.insertBefore(el, track);
    }
  }
  if (el.textContent !== text) el.setText(text);
  if (kindClass === TRACK_CLASS) el.setAttribute("data-track", text);
}

function clearVaultTags(title: HTMLElement): void {
  title.querySelector(`:scope > .${ROLE_TAG_CLASS}`)?.remove();
  title.querySelector(`:scope > .${TRACK_CLASS}`)?.remove();
  title.removeAttribute(ROLE_ATTR);
}

function paintFolderTitle(
  title: HTMLElement,
  role: VaultTreeRole,
  roleLabel: string,
  track: string,
): void {
  title.setAttribute(ROLE_ATTR, role);
  ensureTag(title, ROLE_TAG_CLASS, roleLabel);
  ensureTag(title, TRACK_CLASS, track);
}

function isExplorerTreeItem(el: HTMLElement): boolean {
  return el.classList.contains("nav-folder") || el.classList.contains("nav-file");
}

function setProjectCollapsed(folder: HTMLElement, collapsed: boolean): void {
  projectCollapsed = collapsed;
  folder.classList.toggle("is-collapsed", collapsed);
  const icon = folder.querySelector(":scope > .nav-folder-title .collapse-icon");
  if (icon && isHtmlElement(icon)) icon.classList.toggle("is-collapsed", collapsed);
}

function bindProjectToggle(folder: HTMLElement, title: HTMLElement): void {
  if (title.getAttribute(BOUND_ATTR) === "1") return;
  title.setAttribute(BOUND_ATTR, "1");
  const toggle = (event: Event): void => {
    event.preventDefault();
    event.stopPropagation();
    setProjectCollapsed(folder, !folder.classList.contains("is-collapsed"));
  };
  const collapse = title.querySelector(":scope > .collapse-icon");
  if (collapse && isHtmlElement(collapse)) collapse.addEventListener("click", toggle);
  title.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest(`.${TAG_CLASS}`)) return;
    toggle(event);
  });
}

/** Devuelve las zonas al contenedor raíz y elimina el Project Vault sintético. */
function teardownSyntheticRoot(rootChildren: HTMLElement): void {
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

/**
 * Root sintético del Project Vault con hijos = zonas tipadas.
 * Reparenta solo Privado/Público bajo su `nav-folder-children` (no el ruido del repo).
 */
function ensureSyntheticRoot(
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
  folder.createDiv({ cls: "tree-item-children nav-folder-children" });
  bindProjectToggle(folder, title);

  setProjectCollapsed(folder, projectCollapsed);
  rootChildren.insertBefore(folder, rootChildren.firstChild);
  return folder;
}

/**
 * Encapsula bajo el Project Vault todo el primer nivel del vault
 * (zonas + scripts + ficheros de raíz). Deja fuera el root sintético
 * y espaciadores vacíos de Obsidian/Iconic.
 */
function wrapProjectMembers(
  rootChildren: HTMLElement,
  synthetic: HTMLElement,
): void {
  const bucket = synthetic.querySelector(":scope > .nav-folder-children");
  if (!bucket || !isHtmlElement(bucket)) return;

  const toWrap: HTMLElement[] = [];
  for (const child of Array.from(rootChildren.children)) {
    if (!isHtmlElement(child) || child === synthetic) continue;
    if (!isExplorerTreeItem(child)) continue;
    if (child.classList.contains(ROOT_CLASS)) continue;
    toWrap.push(child);
  }

  for (const el of toWrap) {
    el.classList.add(MEMBER_CLASS);
    if (el.parentElement !== bucket) bucket.appendChild(el);
  }

  for (const child of Array.from(bucket.children)) {
    if (!isHtmlElement(child) || !isExplorerTreeItem(child)) continue;
    child.classList.add(MEMBER_CLASS);
  }
}

function clearMemberMarks(rootChildren: HTMLElement): void {
  for (const member of Array.from(rootChildren.querySelectorAll(`.${MEMBER_CLASS}`))) {
    if (!isHtmlElement(member)) continue;
    member.classList.remove(MEMBER_CLASS);
  }
}

function paintExplorer(plugin: ComposioToolsPlugin): void {
  const snapshot = plugin.projectVault;
  const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
  plugin.app.workspace.iterateAllLeaves((leaf) => {
    docs.add(leaf.view.containerEl.ownerDocument);
  });

  for (const doc of docs) {
    for (const container of Array.from(doc.querySelectorAll(".nav-files-container"))) {
      if (!isHtmlElement(container)) continue;
      const rootChildren = rootItemContainer(container);
      if (!rootChildren) continue;

      if (!snapshot) {
        teardownSyntheticRoot(rootChildren);
        clearMemberMarks(rootChildren);
        for (const title of Array.from(doc.querySelectorAll(".nav-folder-title[data-path]"))) {
          if (!isHtmlElement(title)) continue;
          if (title.hasAttribute(ROLE_ATTR) || title.querySelector(`:scope > .${TRACK_CLASS}`)) {
            clearVaultTags(title);
          }
        }
        continue;
      }

      const track = vaultTrackLabel(snapshot.git);
      const synthetic = ensureSyntheticRoot(rootChildren, snapshot);
      // Root siempre el primero entre los ítems del vault.
      if (rootChildren.firstElementChild !== synthetic) {
        rootChildren.insertBefore(synthetic, rootChildren.firstChild);
      }
      wrapProjectMembers(rootChildren, synthetic);

      const syntheticTitle = synthetic.querySelector(":scope > .nav-folder-title");
      if (syntheticTitle && isHtmlElement(syntheticTitle)) {
        paintFolderTitle(
          syntheticTitle,
          "project",
          vaultTreeRoleLabel("project"),
          track,
        );
      }

      for (const title of Array.from(doc.querySelectorAll(".nav-folder-title[data-path]"))) {
        if (!isHtmlElement(title)) continue;
        const path = title.getAttribute("data-path") ?? "";
        const role = classifyVaultFolder(path, snapshot);
        if (!role) {
          if (title.hasAttribute(ROLE_ATTR) || title.querySelector(`:scope > .${TRACK_CLASS}`)) {
            clearVaultTags(title);
          }
          continue;
        }
        let roleLabel = vaultTreeRoleLabel(role);
        if (role === "subvault") {
          const sub = findSubvault(path, snapshot);
          if (sub) roleLabel = subvaultTypeLabel(sub.protocol.type);
        }
        paintFolderTitle(title, role, roleLabel, track);
      }
    }
  }
}

let refreshExplorer: (() => void) | undefined;
let painting = false;

/** Repinta el árbol Vault System tras rediscover / ajustes. */
export function refreshProjectVaultExplorer(): void {
  refreshExplorer?.();
}

/** Pinta root sintético + etiquetas de zona/subbóveda/trackeo en el file explorer. */
export function registerProjectVaultExplorer(plugin: Plugin): void {
  const composio = plugin as ComposioToolsPlugin;
  let scheduled = 0;
  const schedule = (): void => {
    if (scheduled) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      if (painting) return;
      painting = true;
      try {
        paintExplorer(composio);
      } finally {
        painting = false;
      }
    }, 50);
  };
  refreshExplorer = schedule;

  const observers: MutationObserver[] = [];
  const watchExplorer = (): void => {
    for (const observer of observers.splice(0)) observer.disconnect();
    const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
    plugin.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of docs) {
      for (const root of Array.from(doc.querySelectorAll(".nav-files-container"))) {
        const observer = new MutationObserver(() => {
          if (painting) return;
          schedule();
        });
        observer.observe(root, { childList: true, subtree: true });
        observers.push(observer);
      }
    }
  };

  plugin.register(() => {
    if (scheduled) window.clearTimeout(scheduled);
    for (const observer of observers) observer.disconnect();
    if (refreshExplorer === schedule) refreshExplorer = undefined;
    // Restaurar árbol nativo al descargar el plugin.
    const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
    plugin.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of docs) {
      for (const container of Array.from(doc.querySelectorAll(".nav-files-container"))) {
        if (!isHtmlElement(container)) continue;
        const rootChildren = rootItemContainer(container);
        if (!rootChildren) continue;
        teardownSyntheticRoot(rootChildren);
        clearMemberMarks(rootChildren);
      }
    }
  });

  plugin.app.workspace.onLayoutReady(() => {
    watchExplorer();
    schedule();
  });
  plugin.registerEvent(plugin.app.workspace.on("layout-change", () => {
    watchExplorer();
    schedule();
  }));
  plugin.registerEvent(plugin.app.vault.on("create", schedule));
  plugin.registerEvent(plugin.app.vault.on("delete", schedule));
  plugin.registerEvent(plugin.app.vault.on("rename", schedule));
  watchExplorer();
  schedule();
}
