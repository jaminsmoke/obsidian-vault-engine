import { describe, expect, test } from "bun:test";
import { ROOT_CLASS, TRAILING_CLASS } from "./explorer-trailing";
import {
  mutationNeedsRepaint,
  mutationRemovesSyntheticRoot,
} from "./explorer-mutations";

function el(
  className: string,
  opts: { parent?: Element | null; queryRoot?: boolean } = {},
): Element {
  const classNames = className.split(/\s+/).filter(Boolean);
  const node = {
    nodeType: 1,
    parentElement: opts.parent ?? null,
    classList: {
      contains: (name: string) => classNames.includes(name),
    },
    querySelector: (sel: string) => {
      if (opts.queryRoot && sel.includes(ROOT_CLASS)) {
        return el(ROOT_CLASS);
      }
      return null;
    },
  } as unknown as Element;
  return node;
}

function record(
  added: Node[] = [],
  removed: Node[] = [],
  target?: Node,
): MutationRecord {
  return {
    type: "childList",
    target: target ?? el("nav-folder-children"),
    addedNodes: added as unknown as NodeList,
    removedNodes: removed as unknown as NodeList,
  } as MutationRecord;
}

describe("mutationNeedsRepaint (P151)", () => {
  test("ignora la inserción del root sintético (anti-loop)", () => {
    expect(mutationNeedsRepaint([record([el(ROOT_CLASS)], [])])).toBe(false);
  });

  test("la eliminación del root sintético fuerza repaint", () => {
    expect(mutationNeedsRepaint([record([], [el(ROOT_CLASS)])])).toBe(true);
    expect(mutationRemovesSyntheticRoot([record([], [el(ROOT_CLASS)])])).toBe(true);
  });

  test("ignora chips/trailing propios", () => {
    const trailing = el(TRAILING_CLASS);
    expect(mutationNeedsRepaint([record([trailing], [])])).toBe(false);
    expect(mutationNeedsRepaint([record([], [trailing])])).toBe(false);
  });

  test("un nav-folder en el nivel raíz dispara repaint", () => {
    const top = el("nav-folder-children tree-item-children");
    expect(
      mutationNeedsRepaint([
        record([el("tree-item nav-folder")], [], top),
      ]),
    ).toBe(true);
  });

  test("colapsar/expandir una zona (hijos anidados) no dispara repaint", () => {
    const zone = el("tree-item nav-folder");
    const zoneChildren = el("tree-item-children nav-folder-children", {
      parent: zone,
    });
    expect(
      mutationNeedsRepaint([
        record([el("tree-item nav-file")], [], zoneChildren),
      ]),
    ).toBe(false);
    expect(
      mutationNeedsRepaint([
        record([], [el("tree-item nav-folder")], zoneChildren),
      ]),
    ).toBe(false);
  });

  test("mutaciones en el bucket del root sintético sí cuentan", () => {
    const root = el(`tree-item nav-folder ${ROOT_CLASS}`);
    const bucket = el("tree-item-children nav-folder-children", { parent: root });
    expect(
      mutationNeedsRepaint([
        record([el("tree-item nav-folder")], [], bucket),
      ]),
    ).toBe(true);
  });
});
