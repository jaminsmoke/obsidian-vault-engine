import { setIcon } from "obsidian";
import { t } from "../../../../core/i18n";
import type VaultEnginePlugin from "../../../../main";
import type { DashboardTarget } from "../../model/dashboard";
import { vaultTrackDisplay, type VaultTrackLabel } from "../../model/tree";
import type { VaultTreeRole } from "../../model/types";
import { openVaultControlPanel } from "../panel/control-panel";
import {
  CONTROL_BOUND_ATTR,
  CONTROL_CLASS,
  ensureTag,
  ensureTrailing,
  findInTrailing,
  isHtmlElement,
  orderTrailing,
  ROLE_ATTR,
  ROLE_TAG_CLASS,
  TRACK_CLASS,
  WARNING_CLASS,
} from "./explorer-trailing";

/**
 * Contenedor de ítems de primer nivel del file explorer.
 * Prefiere el wrap cuyos hijos son carpetas/archivos del árbol (no un empty-state).
 */
export function rootItemContainer(navFiles: HTMLElement): HTMLElement | null {
  const direct = Array.from(navFiles.children).filter(isHtmlElement);
  for (const child of direct) {
    if (
      child.classList.contains("nav-folder-children") ||
      child.classList.contains("tree-item-children")
    ) {
      return child;
    }
  }
  for (const child of direct) {
    if (child.querySelector(":scope > .nav-folder, :scope > .nav-file, :scope > .tree-item")) {
      return child;
    }
  }
  const wrap = navFiles.firstElementChild;
  if (wrap && isHtmlElement(wrap)) return wrap;
  return navFiles;
}

function writeControlTarget(el: HTMLElement, target: DashboardTarget): void {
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

function readControlTarget(el: HTMLElement): DashboardTarget | undefined {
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
  plugin: VaultEnginePlugin,
  target: DashboardTarget,
): HTMLElement {
  const trailing = ensureTrailing(title);
  const label = t("vs.panel.open");
  let el = findInTrailing(trailing, CONTROL_CLASS);
  if (!el) {
    el = trailing.createEl("button", {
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

  if (el.getAttribute(CONTROL_BOUND_ATTR) !== "1") {
    el.setAttribute(CONTROL_BOUND_ATTR, "1");
    el.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const current = readControlTarget(el);
      if (current) openVaultControlPanel(plugin, current);
    });
  }
  return el;
}

/** Chip de aviso en el trailing; sin texto quita el existente. */
function applyWarning(title: HTMLElement, warning?: string): void {
  const trailing = ensureTrailing(title);
  const existing = findInTrailing(trailing, WARNING_CLASS);
  if (!warning) {
    existing?.remove();
    return;
  }
  const tag = ensureTag(title, WARNING_CLASS, "⚠");
  tag.setAttribute("title", warning);
  tag.setAttribute("aria-label", warning);
}

export function paintFolderTitle(
  title: HTMLElement,
  plugin: VaultEnginePlugin,
  role: VaultTreeRole,
  roleLabel: string,
  track: VaultTrackLabel,
  target: DashboardTarget,
  warning?: string,
): void {
  title.setAttribute(ROLE_ATTR, role);
  const trailing = ensureTrailing(title);
  ensureTag(title, ROLE_TAG_CLASS, roleLabel).setAttribute("title", roleLabel);
  ensureTag(title, TRACK_CLASS, vaultTrackDisplay(track), track);
  applyWarning(title, warning);
  ensureControlButton(title, plugin, target);
  orderTrailing(trailing);
  if (title.lastElementChild !== trailing) title.appendChild(trailing);
}
