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
      "integrations",
      "security",
    ]);
  });

  test("cada sección declara filas y Composio agrupa lo suyo", () => {
    for (const id of SETTINGS_SECTIONS) {
      expect(SECTION_ROW_IDS[id].length).toBeGreaterThan(0);
    }
    expect(SECTION_ROW_IDS.general).toEqual(["locale-mode", "inspector-open", "vaults"]);
    expect(SECTION_ROW_IDS.integrations).toContain("base-url");
    expect(SECTION_ROW_IDS.integrations).not.toContain("obsidian-core");
    expect(SECTION_ROW_IDS.integrations.slice(0, 5)).toEqual([
      "composio",
      "composio-status",
      "status-summary",
      "composio-connection",
      "project-key",
    ]);
    expect(SECTION_ROW_IDS.integrations).toContain("composio-tools");
    expect(SECTION_ROW_IDS.integrations).toContain("plugins");
  });

  test("normaliza valores inválidos al default", () => {
    expect(normalizeSettingsSection("integrations")).toBe("integrations");
    expect(normalizeSettingsSection("status")).toBe("integrations");
    expect(normalizeSettingsSection("connection")).toBe("integrations");
    expect(normalizeSettingsSection("catalog")).toBe("integrations");
    expect(normalizeSettingsSection("tools")).toBe("integrations");
    expect(normalizeSettingsSection("workspaces")).toBe("general");
    expect(normalizeSettingsSection("advanced")).toBe("integrations");
    expect(normalizeSettingsSection("view")).toBe(DEFAULT_SETTINGS_SECTION);
    expect(normalizeSettingsSection(undefined)).toBe("integrations");
    expect(normalizeSettingsSection(null)).toBe("integrations");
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
