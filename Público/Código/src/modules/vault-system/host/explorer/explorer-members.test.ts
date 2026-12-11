// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { clearMemberMarks, markProjectMembers } from "./explorer-members";
import { MEMBER_CLASS, ROOT_CLASS } from "./explorer-trailing";

const happy = new Window({ url: "https://vault.local/" });
const doc = happy.document;
const previous = { HTMLElement: globalThis.HTMLElement };

beforeAll(() => {
  Object.assign(globalThis, { HTMLElement: happy.HTMLElement });
});

afterAll(() => {
  Object.assign(globalThis, previous);
});

function item(kind: "nav-folder" | "nav-file", parent: HTMLElement): HTMLElement {
  const el = doc.createElement("div");
  el.className = `tree-item ${kind}`;
  parent.appendChild(el);
  return el;
}

describe("markProjectMembers (P226)", () => {
  test("marca el primer nivel como miembro sin reparentar ni marcar el root sintético", () => {
    const rootChildren = doc.createElement("div");
    const synthetic = item("nav-folder", rootChildren);
    synthetic.classList.add(ROOT_CLASS);
    const folder = item("nav-folder", rootChildren);
    const file = item("nav-file", rootChildren);
    const other = doc.createElement("div");
    other.className = MEMBER_CLASS;
    rootChildren.appendChild(other);

    markProjectMembers(rootChildren, synthetic);

    expect(folder.classList.contains(MEMBER_CLASS)).toBe(true);
    expect(file.classList.contains(MEMBER_CLASS)).toBe(true);
    expect(synthetic.classList.contains(MEMBER_CLASS)).toBe(false);
    expect(other.classList.contains(MEMBER_CLASS)).toBe(false);
    expect(folder.parentElement).toBe(rootChildren);

    clearMemberMarks(rootChildren);
    expect(rootChildren.querySelectorAll(`.${MEMBER_CLASS}`).length).toBe(0);
  });
});
