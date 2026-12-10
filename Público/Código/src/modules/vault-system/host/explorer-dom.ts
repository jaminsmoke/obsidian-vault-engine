import { setIcon } from "obsidian";
import { t } from "../../../core/i18n";
import type ComposioToolsPlugin from "../../../main";
import type { VaultTrackLabel, VaultTreeRole } from "../tree";
import { vaultTrackDisplay } from "../tree";
import {
  openVaultControlPanel,
  type ControlPanelTarget,
} from "./control-panel";

export const TAG_CLASS = "composio-nav-vault-tag";
export const ROLE_TAG_CLASS = "composio-nav-vault-role";
export const TRACK_CLASS = "composio-nav-track-tag";
export const CONTROL_CLASS = "composio-nav-vault-control";
export const ROOT_CLASS = "composio-project-vault-root";
export const MEMBER_CLASS = "composio-project-vault-member";
export const ROOT_ATTR = "data-composio-project-root";
export const ROLE_ATTR = "data-composio-vault-role";
export const BOUND_ATTR = "data-composio-project-bound";
export const CONTROL_BOUND_ATTR = "data-composio-vault-control";

export function isHtmlElement(node: Element): node is HTMLElement {
  const view = node.ownerDocument.defaultView;
  return Boolean(view && node instanceof view.HTMLElement);
}

/** Contenedor de hijos de primer nivel del file explorer (Obsidian actual). */
export function rootItemContainer(navFiles: HTMLElement): HTMLElement | null {
  const wrap = navFiles.firstElementChild;
  if (wrap && isHtmlElement(wrap)) return wrap;
  return navFiles;
}

export function ensureTag(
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

export function clearVaultTags(title: HTMLElement): void {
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

export function ensureControlButton(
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

export function paintFolderTitle(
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

/** True si el nodo es ruido nuestro (tags/botones) o del + de Workspaces. */
export function isOwnPaintNode(node: Node): boolean {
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
