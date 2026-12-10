import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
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

  test("header.cpp mantiene los mismos acentos que la tabla TS", () => {
    const cppPath = join(
      import.meta.dir,
      "../editor/wasm/native/header.cpp",
    );
    const source = readFileSync(cppPath, "utf8");
    for (const [key, accent] of Object.entries(headerAccentKeys)) {
      const hex = `0x${accent.toString(16)}`;
      // Eventos usan kEventAccent; el resto aparece como literales 0x…
      if (key === "zap" || key === "file-clock" || key === "radio" || key === "history") {
        expect(source.includes("kEventAccent")).toBe(true);
        expect(source.toLowerCase()).toContain("0xc03a47");
        continue;
      }
      expect(source.toLowerCase()).toContain(hex.toLowerCase());
    }
  });
});
