/** Clases DOM del Project Vault explorer (sin deps de Obsidian). */

export const TAG_CLASS = "ve-nav-vault-tag";
export const ROLE_TAG_CLASS = "ve-nav-vault-role";
export const TRACK_CLASS = "ve-nav-track-tag";
export const WARNING_CLASS = "ve-nav-vault-warning";
export const CONTROL_CLASS = "ve-nav-vault-control";
export const TRAILING_CLASS = "ve-nav-vault-trailing";
export const ROOT_CLASS = "ve-project-vault-root";
export const MEMBER_CLASS = "ve-project-vault-member";
export const ROLE_ATTR = "data-ve-vault-role";
export const CONTROL_BOUND_ATTR = "data-ve-vault-control";
export const ROOT_ATTR = "data-ve-project-root";
export const BOUND_ATTR = "data-ve-project-bound";

export function isHtmlElement(node: Element): node is HTMLElement {
  const view = node.ownerDocument.defaultView;
  return Boolean(view && node instanceof view.HTMLElement);
}

/** Cluster derecho (rol + track + gear); último hijo del title. */
export function ensureTrailing(title: HTMLElement): HTMLElement {
  let trailing = title.querySelector(`:scope > .${TRAILING_CLASS}`);
  let el = trailing && isHtmlElement(trailing) ? trailing : null;
  if (!el) {
    el = title.createSpan({ cls: TRAILING_CLASS });
    for (const child of Array.from(title.children)) {
      if (!isHtmlElement(child) || child === el) continue;
      if (
        child.classList.contains(ROLE_TAG_CLASS) ||
        child.classList.contains(TRACK_CLASS) ||
        child.classList.contains(WARNING_CLASS) ||
        child.classList.contains(CONTROL_CLASS) ||
        (child.classList.contains(TAG_CLASS) && child !== el)
      ) {
        el.appendChild(child);
      }
    }
  }
  if (title.lastElementChild !== el) title.appendChild(el);
  return el;
}

function findInTrailing(trailing: HTMLElement, kindClass: string): HTMLElement | null {
  const found = trailing.querySelector(`:scope > .${kindClass}`);
  return found && isHtmlElement(found) ? found : null;
}

export function ensureTag(
  title: HTMLElement,
  kindClass: string,
  text: string,
  dataTrack?: string,
): HTMLElement {
  const trailing = ensureTrailing(title);
  let el = findInTrailing(trailing, kindClass);
  if (!el) {
    el = trailing.createSpan({ cls: `nav-file-tag ${TAG_CLASS} ${kindClass}` });
  }
  if (el.textContent !== text) el.setText(text);
  if (kindClass === TRACK_CLASS) {
    el.setAttribute("data-track", dataTrack ?? text);
  }
  return el;
}

export function clearVaultTags(title: HTMLElement): void {
  title.querySelector(`:scope > .${TRAILING_CLASS}`)?.remove();
  title.querySelector(`:scope > .${ROLE_TAG_CLASS}`)?.remove();
  title.querySelector(`:scope > .${TRACK_CLASS}`)?.remove();
  title.querySelector(`:scope > .${WARNING_CLASS}`)?.remove();
  title.querySelector(`:scope > .${CONTROL_CLASS}`)?.remove();
  title.removeAttribute(ROLE_ATTR);
  title.removeAttribute(CONTROL_BOUND_ATTR);
}

/** Orden canónico dentro del trailing: rol → aviso → track → control. */
export function orderTrailing(trailing: HTMLElement): void {
  const role = findInTrailing(trailing, ROLE_TAG_CLASS);
  const warning = findInTrailing(trailing, WARNING_CLASS);
  const track = findInTrailing(trailing, TRACK_CLASS);
  const control = findInTrailing(trailing, CONTROL_CLASS);
  if (role) trailing.appendChild(role);
  if (warning) trailing.appendChild(warning);
  if (track) trailing.appendChild(track);
  if (control) trailing.appendChild(control);
}

export function titleHasVaultChrome(title: HTMLElement): boolean {
  return (
    title.hasAttribute(ROLE_ATTR) ||
    Boolean(title.querySelector(`.${TRAILING_CLASS}`)) ||
    Boolean(title.querySelector(`.${TRACK_CLASS}`)) ||
    Boolean(title.querySelector(`.${CONTROL_CLASS}`))
  );
}

/** True si el nodo es ruido nuestro (tags/botones) o del + de Workspaces. */
export function isOwnPaintNode(node: Node): boolean {
  // nodeType evita `instanceof Element` entre ventanas / tests sin lib.dom.
  if (node.nodeType !== 1) return false;
  const el = node as Element;
  return (
    el.classList.contains(TRAILING_CLASS) ||
    el.classList.contains(TAG_CLASS) ||
    el.classList.contains(ROLE_TAG_CLASS) ||
    el.classList.contains(TRACK_CLASS) ||
    el.classList.contains(WARNING_CLASS) ||
    el.classList.contains(CONTROL_CLASS) ||
    el.classList.contains("ve-nav-folder-tag") ||
    el.classList.contains("ve-nav-folder-add")
  );
}

export { findInTrailing };
