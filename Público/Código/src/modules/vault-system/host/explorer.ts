import { setIcon, type Plugin } from "obsidian";
import { t } from "../../../core/i18n";
import type ComposioToolsPlugin from "../../../main";
import {
  classifyVaultFolder,
  findSubvault,
  resolveFolderZone,
  subvaultTypeDisplay,
  vaultTrackDisplay,
  vaultTrackLabelForNode,
  vaultTreeRoleDisplay,
  type VaultTrackLabel,
  type VaultTreeRole,
} from "../tree";
import type { ProjectVaultSnapshot, VaultZone } from "../types";
import {
  openVaultControlPanel,
  type ControlPanelTarget,
} from "./control-panel";
import { bindProjectVaultExplorerRefresh } from "./explorer-refresh";
import {
  isExplorerPaintLocked,
  withExplorerPaintLock,
} from "./explorer-paint-lock";

/** Clase propia: no reutilizar composio-nav-folder-tag (Workspaces la borra). */
const TAG_CLASS = "composio-nav-vault-tag";
const ROLE_TAG_CLASS = "composio-nav-vault-role";
const TRACK_CLASS = "composio-nav-track-tag";
const CONTROL_CLASS = "composio-nav-vault-control";
const ROOT_CLASS = "composio-project-vault-root";
const MEMBER_CLASS = "composio-project-vault-member";
const ROOT_ATTR = "data-composio-project-root";
const ROLE_ATTR = "data-composio-vault-role";
const BOUND_ATTR = "data-composio-project-bound";
const CONTROL_BOUND_ATTR = "data-composio-vault-control";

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

function ensureTag(
  title: HTMLElement,
  kindClass: string,
  text: string,
  dataTrack?: string,
): void {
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
  if (kindClass === TRACK_CLASS) {
    el.setAttribute("data-track", dataTrack ?? text);
  }
}

function clearVaultTags(title: HTMLElement): void {
  title.querySelector(`:scope > .${ROLE_TAG_CLASS}`)?.remove();
  title.querySelector(`:scope > .${TRACK_CLASS}`)?.remove();
  title.querySelector(`:scope > .${CONTROL_CLASS}`)?.remove();
  title.removeAttribute(ROLE_ATTR);
  title.removeAttribute(CONTROL_BOUND_ATTR);
}

function writeControlTarget(el: HTMLElement, target: ControlPanelTarget): void {
  el.setAttribute("data-control-kind", target.kind);
  el.removeAttribute("data-control-zone");
  el.removeAttribute("data-control-path");
  if (target.kind === "zone") {
    el.setAttribute("data-control-zone", target.zone);
    el.setAttribute("data-control-path", target.path);
  } else if (target.kind === "subvault") {
    el.setAttribute("data-control-path", target.path);
  }
}

function readControlTarget(el: HTMLElement): ControlPanelTarget | undefined {
  const kind = el.getAttribute("data-control-kind");
  if (kind === "project") return { kind: "project" };
  if (kind === "zone") {
    const zone = el.getAttribute("data-control-zone");
    const path = el.getAttribute("data-control-path") ?? "";
    if (zone === "private" || zone === "public") {
      return { kind: "zone", zone, path };
    }
    return undefined;
  }
  if (kind === "subvault") {
    return { kind: "subvault", path: el.getAttribute("data-control-path") ?? "" };
  }
  return undefined;
}

function ensureControlButton(
  title: HTMLElement,
  plugin: ComposioToolsPlugin,
  target: ControlPanelTarget,
): void {
  const label = t("vs.panel.open");
  let button = title.querySelector(`:scope > .${CONTROL_CLASS}`);
  let el = button && isHtmlElement(button) ? button : null;
  if (!el) {
    el = title.createEl("button", {
      cls: CONTROL_CLASS,
      attr: {
        type: "button",
        "aria-label": label,
        title: label,
      },
    });
    setIcon(el, "settings");
  } else {
    el.setAttribute("aria-label", label);
    el.setAttribute("title", label);
  }
  writeControlTarget(el, target);

  if (el.getAttribute(CONTROL_BOUND_ATTR) === "1") return;
  el.setAttribute(CONTROL_BOUND_ATTR, "1");
  el.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const current = readControlTarget(el);
    if (current) openVaultControlPanel(plugin, current);
  });
}

function paintFolderTitle(
  title: HTMLElement,
  plugin: ComposioToolsPlugin,
  role: VaultTreeRole,
  roleLabel: string,
  track: VaultTrackLabel,
  target: ControlPanelTarget,
): void {
  title.setAttribute(ROLE_ATTR, role);
  ensureTag(title, ROLE_TAG_CLASS, roleLabel);
  ensureTag(title, TRACK_CLASS, vaultTrackDisplay(track), track);
  ensureControlButton(title, plugin, target);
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
  // Un solo listener en el title: el icono de colapso está dentro y no hace
  // falta un segundo handler (evita toggles dobles).
  title.addEventListener("click", (event) => {
    const target = event.target;
    if (
      target instanceof Element &&
      (target.closest(`.${TAG_CLASS}`) || target.closest(`.${CONTROL_CLASS}`))
    ) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    setProjectCollapsed(folder, !folder.classList.contains("is-collapsed"));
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
 * Encapsula bajo el Project Vault todo el primer nivel del vault.
 * Idempotente: no mueve nodos que ya están en el bucket.
 */
function wrapProjectMembers(
  rootChildren: HTMLElement,
  synthetic: HTMLElement,
): void {
  const bucket = synthetic.querySelector(":scope > .nav-folder-children");
  if (!bucket || !isHtmlElement(bucket)) return;

  for (const child of Array.from(rootChildren.children)) {
    if (!isHtmlElement(child) || child === synthetic) continue;
    if (!isExplorerTreeItem(child)) continue;
    if (child.classList.contains(ROOT_CLASS)) continue;
    child.classList.add(MEMBER_CLASS);
    if (child.parentElement !== bucket) bucket.appendChild(child);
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

/** True si el nodo es ruido nuestro (tags/botones) o del + de Workspaces. */
function isOwnPaintNode(node: Node): boolean {
  if (!(node instanceof Element)) return false;
  const el = node as HTMLElement;
  return (
    el.classList.contains(TAG_CLASS) ||
    el.classList.contains(ROLE_TAG_CLASS) ||
    el.classList.contains(TRACK_CLASS) ||
    el.classList.contains(CONTROL_CLASS) ||
    el.classList.contains("composio-nav-folder-tag") ||
    el.classList.contains("composio-nav-folder-add")
  );
}

/** Solo repintar si hay cambios estructurales reales del file explorer. */
function mutationNeedsRepaint(records: MutationRecord[]): boolean {
  for (const record of records) {
    if (record.type !== "childList") continue;
    for (const node of Array.from(record.addedNodes)) {
      if (isOwnPaintNode(node)) continue;
      if (node instanceof Element) return true;
    }
    for (const node of Array.from(record.removedNodes)) {
      if (isOwnPaintNode(node)) continue;
      if (node instanceof Element) return true;
    }
  }
  return false;
}

function paintExplorer(composio: ComposioToolsPlugin): void {
  const snapshot = composio.projectVault;
  const docs = new Set<Document>([composio.app.workspace.containerEl.ownerDocument]);
  composio.app.workspace.iterateAllLeaves((leaf) => {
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
        for (const title of Array.from(doc.querySelectorAll(".nav-folder-title"))) {
          if (!isHtmlElement(title)) continue;
          if (
            title.hasAttribute(ROLE_ATTR) ||
            title.querySelector(`:scope > .${TRACK_CLASS}`) ||
            title.querySelector(`:scope > .${CONTROL_CLASS}`)
          ) {
            clearVaultTags(title);
          }
        }
        continue;
      }

      const synthetic = ensureSyntheticRoot(rootChildren, snapshot);
      if (rootChildren.firstElementChild !== synthetic) {
        rootChildren.insertBefore(synthetic, rootChildren.firstChild);
      }
      wrapProjectMembers(rootChildren, synthetic);

      const syntheticTitle = synthetic.querySelector(":scope > .nav-folder-title");
      if (syntheticTitle && isHtmlElement(syntheticTitle)) {
        paintFolderTitle(
          syntheticTitle,
          composio,
          "project",
          vaultTreeRoleDisplay("project"),
          vaultTrackLabelForNode(snapshot.git, "project"),
          { kind: "project" },
        );
      }

      for (const title of Array.from(doc.querySelectorAll(".nav-folder-title[data-path]"))) {
        if (!isHtmlElement(title)) continue;
        const path = title.getAttribute("data-path") ?? "";
        const role = classifyVaultFolder(path, snapshot);
        if (!role) {
          if (
            title.hasAttribute(ROLE_ATTR) ||
            title.querySelector(`:scope > .${TRACK_CLASS}`) ||
            title.querySelector(`:scope > .${CONTROL_CLASS}`)
          ) {
            clearVaultTags(title);
          }
          continue;
        }
        let roleLabel = vaultTreeRoleDisplay(role);
        let zone: VaultZone | undefined = resolveFolderZone(path, snapshot);
        let target: ControlPanelTarget;
        if (role === "zone") {
          const resolvedZone = zone ?? "private";
          zone = resolvedZone;
          target = { kind: "zone", zone: resolvedZone, path };
        } else {
          const sub = findSubvault(path, snapshot);
          if (sub) {
            roleLabel = subvaultTypeDisplay(sub.protocol.type);
            zone = sub.protocol.zone;
          }
          target = { kind: "subvault", path };
        }
        paintFolderTitle(
          title,
          composio,
          role,
          roleLabel,
          vaultTrackLabelForNode(snapshot.git, role, zone),
          target,
        );
      }
    }
  }
}

export { refreshProjectVaultExplorer } from "./explorer-refresh";
export { isExplorerPaintLocked, withExplorerPaintLock } from "./explorer-paint-lock";

/** Pinta root sintético + etiquetas de zona/subbóveda/trackeo en el file explorer. */
export function registerProjectVaultExplorer(plugin: Plugin): void {
  const composio = plugin as ComposioToolsPlugin;
  let scheduled = 0;
  const schedule = (): void => {
    if (scheduled || isExplorerPaintLocked()) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      if (isExplorerPaintLocked()) return;
      withExplorerPaintLock(() => {
        paintExplorer(composio);
      });
    }, 50);
  };
  const unbindRefresh = bindProjectVaultExplorerRefresh(schedule);

  const observers: MutationObserver[] = [];
  const watchExplorer = (): void => {
    for (const observer of observers.splice(0)) observer.disconnect();
    const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
    plugin.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of docs) {
      for (const root of Array.from(doc.querySelectorAll(".nav-files-container"))) {
        const observer = new MutationObserver((records) => {
          if (isExplorerPaintLocked()) return;
          if (!mutationNeedsRepaint(records)) return;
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
    unbindRefresh();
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
