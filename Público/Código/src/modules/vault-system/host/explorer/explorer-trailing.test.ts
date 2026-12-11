// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import {
  CONTROL_CLASS,
  ROLE_ATTR,
  ROLE_TAG_CLASS,
  TRACK_CLASS,
  TRAILING_CLASS,
  WARNING_CLASS,
  clearVaultTags,
  ensureTag,
  ensureTrailing,
  isOwnPaintNode,
  orderTrailing,
  titleHasVaultChrome,
} from "./explorer-trailing";

const happy = new Window({ url: "https://vault.local/" });
const doc = happy.document;

const previous = {
  window: globalThis.window,
  document: globalThis.document,
  HTMLElement: globalThis.HTMLElement,
  Element: globalThis.Element,
  Node: globalThis.Node,
};

type DomOpts = { cls?: string; text?: string; attr?: Record<string, string> };

function patchDomHelpers(): void {
  Object.assign(globalThis, {
    window: happy,
    document: doc,
    HTMLElement: happy.HTMLElement,
    Element: happy.Element,
    Node: happy.Node,
  });
  const proto = HTMLElement.prototype as HTMLElement & {
    createSpan?: (opts?: DomOpts) => HTMLElement;
    createEl?: (tag: string, opts?: DomOpts) => HTMLElement;
    createDiv?: (opts?: DomOpts) => HTMLElement;
    setText?: (text: string) => void;
  };
  proto.setText = function setText(this: HTMLElement, text: string) {
    this.textContent = text;
  };
  proto.createEl = function createEl(this: HTMLElement, tag: string, opts?: DomOpts) {
    const el = this.ownerDocument.createElement(tag);
    if (opts?.cls) el.className = opts.cls;
    if (opts?.text) el.textContent = opts.text;
    if (opts?.attr) {
      for (const [key, value] of Object.entries(opts.attr)) el.setAttribute(key, value);
    }
    this.appendChild(el);
    return el;
  };
  proto.createSpan = function createSpan(this: HTMLElement, opts?: DomOpts) {
    return proto.createEl!.call(this, "span", opts);
  };
  proto.createDiv = function createDiv(this: HTMLElement, opts?: DomOpts) {
    return proto.createEl!.call(this, "div", opts);
  };
}

beforeAll(() => {
  patchDomHelpers();
});

afterAll(() => {
  Object.assign(globalThis, previous);
});

describe("explorer trailing cluster (P148)", () => {
  test("ensureTrailing crea un solo cluster y migra chips sueltos", () => {
    const title = doc.createElement("div");
    title.className = "nav-folder-title";
    const looseRole = doc.createElement("span");
    looseRole.className = `nav-file-tag ve-nav-vault-tag ${ROLE_TAG_CLASS}`;
    looseRole.textContent = "PROYECTO";
    title.appendChild(looseRole);

    const trailing = ensureTrailing(title);
    expect(trailing.classList.contains(TRAILING_CLASS)).toBe(true);
    expect(title.querySelectorAll(`:scope > .${TRAILING_CLASS}`)).toHaveLength(1);
    expect(trailing.contains(looseRole)).toBe(true);
    expect(title.lastElementChild).toBe(trailing);
  });

  test("ensureTag + orderTrailing dejan rol → aviso → track → control", () => {
    const title = doc.createElement("div");
    title.className = "nav-folder-title";
    title.setAttribute(ROLE_ATTR, "project");
    ensureTag(title, TRACK_CLASS, "GIT", "git");
    ensureTag(title, WARNING_CLASS, "⚠");
    ensureTag(title, ROLE_TAG_CLASS, "PROYECTO");
    const trailing = ensureTrailing(title);
    const control = trailing.createEl("button", { cls: CONTROL_CLASS });
    trailing.insertBefore(control, trailing.firstChild);
    orderTrailing(trailing);

    const order = Array.from(trailing.children).map((el) => {
      if (el.classList.contains(ROLE_TAG_CLASS)) return "role";
      if (el.classList.contains(WARNING_CLASS)) return "warning";
      if (el.classList.contains(TRACK_CLASS)) return "track";
      if (el.classList.contains(CONTROL_CLASS)) return "control";
      return "other";
    });
    expect(order).toEqual(["role", "warning", "track", "control"]);
    expect(trailing.querySelector(`.${TRACK_CLASS}`)?.getAttribute("data-track")).toBe("git");
    expect(titleHasVaultChrome(title)).toBe(true);
  });

  test("clearVaultTags elimina el trailing", () => {
    const title = doc.createElement("div");
    title.setAttribute(ROLE_ATTR, "zone");
    ensureTag(title, ROLE_TAG_CLASS, "ZONA");
    ensureTag(title, TRACK_CLASS, "LOCAL", "local");
    clearVaultTags(title);
    expect(title.querySelector(`.${TRAILING_CLASS}`)).toBeNull();
    expect(titleHasVaultChrome(title)).toBe(false);
  });

  test("isOwnPaintNode reconoce trailing y chips", () => {
    const trailing = doc.createElement("span");
    trailing.className = TRAILING_CLASS;
    expect(isOwnPaintNode(trailing)).toBe(true);
    const role = doc.createElement("span");
    role.className = ROLE_TAG_CLASS;
    expect(isOwnPaintNode(role)).toBe(true);
    const warning = doc.createElement("span");
    warning.className = WARNING_CLASS;
    expect(isOwnPaintNode(warning)).toBe(true);
    expect(isOwnPaintNode(doc.createTextNode("x"))).toBe(false);
  });
});
