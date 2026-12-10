import { setIcon, type Plugin } from "obsidian";
import type ComposioToolsPlugin from "../../../main";
import {
  classifyVaultFolder,
  findSubvault,
  subvaultTypeLabel,
  vaultTrackLabel,
  vaultTreeRoleLabel,
  visibleZoneFolders,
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

function folderElForPath(children: HTMLElement, path: string): HTMLElement | null {
  for (const child of Array.from(children.children)) {
    if (!isHtmlElement(child) || !child.classList.contains("nav-folder")) continue;
    const title = child.querySelector(":scope > .nav-folder-title");
    if (!title || !isHtmlElement(title)) continue;
    if ((title.getAttribute("data-path") ?? "") === path) return child;
  }
  return null;
}

/**
 * Cabecera sintética del Project Vault.
 * No reparenta carpetas reales (Obsidian destruye el árbol si se mueven).
 * Las zonas se marcan como miembros visuales debajo.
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
    return root;
  }

  const folder = rootChildren.createDiv({
    cls: `tree-item nav-folder ${ROOT_CLASS}`,
  });
  const title = folder.createDiv({
    cls: "tree-item-self nav-folder-title is-clickable",
    attr: { [ROOT_ATTR]: "1" },
  });
  const icon = title.createDiv({ cls: "tree-item-icon" });
  setIcon(icon, "vault");
  title.createDiv({
    cls: "tree-item-inner nav-folder-title-content",
    text: snapshot.protocol.title,
  });

  // No capturar clics de forma agresiva: solo evita navegación a path inexistente.
  title.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });

  const firstReal = Array.from(rootChildren.children).find((child) => {
    if (!isHtmlElement(child) || child.classList.contains(ROOT_CLASS)) return false;
    return child.classList.contains("nav-folder") || child.classList.contains("nav-file");
  });
  if (firstReal) rootChildren.insertBefore(folder, firstReal);
  else rootChildren.appendChild(folder);
  return folder;
}

function markZoneMembers(rootChildren: HTMLElement, zones: string[]): void {
  for (const child of Array.from(rootChildren.children)) {
    if (!isHtmlElement(child) || !child.classList.contains("nav-folder")) continue;
    if (child.classList.contains(ROOT_CLASS)) continue;
    const title = child.querySelector(":scope > .nav-folder-title");
    if (!title || !isHtmlElement(title)) continue;
    const path = title.getAttribute("data-path") ?? "";
    if (zones.includes(path)) child.classList.add(MEMBER_CLASS);
    else child.classList.remove(MEMBER_CLASS);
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
        rootChildren.querySelector(`:scope > .${ROOT_CLASS}`)?.remove();
        for (const member of Array.from(rootChildren.querySelectorAll(`.${MEMBER_CLASS}`))) {
          member.classList.remove(MEMBER_CLASS);
        }
        for (const title of Array.from(doc.querySelectorAll(".nav-folder-title[data-path]"))) {
          if (!isHtmlElement(title)) continue;
          if (title.hasAttribute(ROLE_ATTR) || title.querySelector(`:scope > .${TRACK_CLASS}`)) {
            clearVaultTags(title);
          }
        }
        continue;
      }

      const track = vaultTrackLabel(snapshot.git);
      const zones = visibleZoneFolders(snapshot);
      const synthetic = ensureSyntheticRoot(rootChildren, snapshot);
      markZoneMembers(rootChildren, zones);

      // Colocar el root justo antes de la primera zona visible.
      const firstZone = zones
        .map((zone) => folderElForPath(rootChildren, zone))
        .find((el): el is HTMLElement => Boolean(el));
      if (firstZone && synthetic.nextElementSibling !== firstZone) {
        rootChildren.insertBefore(synthetic, firstZone);
      }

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
