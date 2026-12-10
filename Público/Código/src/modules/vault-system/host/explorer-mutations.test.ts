import { describe, expect, test } from "bun:test";
import { ROOT_CLASS, TRAILING_CLASS } from "./explorer-trailing";
import { mutationNeedsRepaint } from "./explorer-mutations";

function el(tag: string, className: string): Element {
  return {
    nodeType: 1,
    classList: {
      contains: (name: string) =>
        className.split(/\s+/).includes(name),
    },
  } as unknown as Element;
}

function record(added: Node[] = [], removed: Node[] = []): MutationRecord {
  return {
    type: "childList",
    addedNodes: added as unknown as NodeList,
    removedNodes: removed as unknown as NodeList,
  } as MutationRecord;
}

describe("mutationNeedsRepaint (P150)", () => {
  test("ignora la inserción del root sintético (anti-loop)", () => {
    expect(mutationNeedsRepaint([record([el("div", ROOT_CLASS)], [])])).toBe(false);
  });

  test("la eliminación del root sintético fuerza repaint", () => {
    expect(mutationNeedsRepaint([record([], [el("div", ROOT_CLASS)])])).toBe(true);
  });

  test("ignora chips/trailing propios", () => {
    const trailing = el("span", TRAILING_CLASS);
    expect(mutationNeedsRepaint([record([trailing], [])])).toBe(false);
    expect(mutationNeedsRepaint([record([], [trailing])])).toBe(false);
  });

  test("un nav-folder real dispara repaint", () => {
    expect(
      mutationNeedsRepaint([record([el("div", "tree-item nav-folder")], [])]),
    ).toBe(true);
  });
});
