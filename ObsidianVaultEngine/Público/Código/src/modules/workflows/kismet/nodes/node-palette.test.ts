import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { headerStyleFor, headerStyles } from "../editor/renderer/renderer-icons";
import type { NodeKind } from "./definition";
import { eventKindList, eventKinds } from "./families/event/presentation";
import { familyList, glyphAccents, nodeFamilies, nodeLibrary } from "./library";
import { familyPalette, typePalette } from "./node-palette";
import type { EventKind } from "./types";

// Records exhaustivos: si se añade un NodeKind o un EventKind, TypeScript obliga a listarlo aquí.
const allNodeKinds: Record<NodeKind, true> = {
  event: true, tool: true, account: true, dataview: true, templater: true, for: true,
  set: true, get: true, data: true, vault: true, switch: true, sequence: true, delay: true, break: true, continue: true, try: true, if: true, call: true, print: true, return: true, notice: true, provider: true,
};
const allEventKinds: Record<EventKind, true> = {
  manual: true, "page-open": true, "file-open": true, "file-modify": true, interval: true, schedule: true, custom: true,
  command: true,
};

describe("paleta única y contrato NodeDefinition (P117, P242)", () => {
  test("cada familia usa el color de node-palette.ts", () => {
    for (const family of familyList) {
      expect(family.canvas).toBe(familyPalette[family.id].canvas);
      expect(family.accent).toBe(familyPalette[family.id].accent);
      expect(nodeFamilies[family.id]).toBe(family);
    }
  });

  test("todos los NodeKind tienen definición, icono y acento", () => {
    expect(Object.keys(nodeLibrary).sort()).toEqual(Object.keys(allNodeKinds).sort());
    for (const type of Object.keys(allNodeKinds) as NodeKind[]) {
      const definition = nodeLibrary[type];
      expect(definition.type).toBe(type);
      expect(definition.family).toBe(typePalette[type].family);
      expect(definition.accent).toBe(typePalette[type].accent);
      expect(definition.icon.length).toBeGreaterThan(0);
      expect(headerStyles[definition.glyph]?.strokes.length).toBeGreaterThan(0);
      expect(headerStyleFor(definition.glyph).accent).toBe(definition.accent);
    }
  });

  test("todos los EventKind tienen icono y acento rojo de Evento", () => {
    expect([...eventKindList].sort() as string[]).toEqual(Object.keys(allEventKinds).sort());
    for (const kind of eventKindList) {
      const subtype = eventKinds[kind];
      expect(subtype.icon.length).toBeGreaterThan(0);
      expect(headerStyles[subtype.glyph]?.strokes.length).toBeGreaterThan(0);
      expect(headerStyleFor(subtype.glyph).accent).toBe(familyPalette.event.accent);
    }
  });

  test("hay 8 subtipos de Evento, todos con glyph propio", () => {
    expect(eventKindList).toHaveLength(8);
    expect(new Set(eventKindList.map((kind) => eventKinds[kind].glyph)).size).toBe(8);
  });

  test("file-open pinta su icono con el acento de Evento (no el gris de reserva)", () => {
    expect(eventKinds["file-open"].glyph).toBe("file-input");
    expect(headerStyles["file-input"]?.accent).toBe(0xc03a47);
  });

  test("cada icono de cabecera tiene acento declarado", () => {
    for (const [key, style] of Object.entries(headerStyles)) expect(style.accent).toBe(glyphAccents[key]);
  });

  test("el CSS no redefine colores de familia", () => {
    const css = readFileSync(new URL("../../cards/card.css", import.meta.url), "utf8");
    expect(css).not.toMatch(/data-family="[a-z]+"\]\s*\{\s*--workflow-color/);
  });
});
