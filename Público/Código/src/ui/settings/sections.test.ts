import { describe, expect, test } from "bun:test";
import {
  DEFAULT_SETTINGS_SECTION,
  normalizeSettingsSection,
  SECTION_ROW_IDS,
  SETTINGS_SECTIONS,
} from "./sections";

describe("settings sections (P126)", () => {
  test("orden estable de secciones", () => {
    expect([...SETTINGS_SECTIONS]).toEqual([
      "general",
      "status",
      "connection",
      "catalog",
      "security",
      "integrations",
      "advanced",
      "tools",
    ]);
  });

  test("cada sección declara filas y tools tiene placeholder", () => {
    for (const id of SETTINGS_SECTIONS) {
      expect(SECTION_ROW_IDS[id].length).toBeGreaterThan(0);
    }
    expect(SECTION_ROW_IDS.tools).toEqual(["tools-panel"]);
    expect(SECTION_ROW_IDS.general).toEqual(["locale-mode"]);
    expect(SECTION_ROW_IDS.status).toEqual(["status-summary"]);
    expect(SECTION_ROW_IDS.advanced).toEqual(["base-url"]);
    expect(SECTION_ROW_IDS.integrations.slice(0, 3)).toEqual(["composio", "plugins", "obsidian-core"]);
  });

  test("normaliza valores inválidos al default", () => {
    expect(normalizeSettingsSection("catalog")).toBe("catalog");
    expect(normalizeSettingsSection("workspaces")).toBe("advanced");
    expect(normalizeSettingsSection("view")).toBe(DEFAULT_SETTINGS_SECTION);
    expect(normalizeSettingsSection(undefined)).toBe("status");
    expect(normalizeSettingsSection(null)).toBe("status");
  });

  test("no hay ids de fila duplicados entre secciones", () => {
    const seen = new Set<string>();
    for (const id of SETTINGS_SECTIONS) {
      for (const row of SECTION_ROW_IDS[id]) {
        expect(seen.has(row)).toBe(false);
        seen.add(row);
      }
    }
  });
});
