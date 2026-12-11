import { describe, expect, test } from "bun:test";
import { headerStyles } from "../editor/renderer/renderer-icons";
import { nodeFamilies, nodeLibrary } from "./library";
import {
  canvasColorForFamily,
  familyPalette,
  headerAccentKeys,
  typePalette,
} from "./node-palette";

describe("node-palette (P117)", () => {
  test("cada familia del library usa el canvas de la tabla única", () => {
    for (const family of Object.keys(familyPalette) as (keyof typeof familyPalette)[]) {
      expect(nodeFamilies[family].color).toBe(canvasColorForFamily(family));
    }
  });

  test("cada tipo declara familia y acento coherentes con nodeLibrary", () => {
    for (const [type, def] of Object.entries(nodeLibrary)) {
      const swatch = typePalette[type as keyof typeof typePalette];
      expect(swatch.family).toBe(def.family);
      expect(swatch.accent).toBeGreaterThan(0);
    }
  });

  test("los iconos del renderer TS usan los mismos acentos que la tabla (P218)", () => {
    for (const [key, accent] of Object.entries(headerAccentKeys)) {
      expect(headerStyles[key]?.accent).toBe(accent);
      expect(headerStyles[key]?.strokes.length).toBeGreaterThan(0);
    }
  });
});
