import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { en } from "../core/i18n/en";
import { es } from "../core/i18n/es";

/**
 * Títulos de la paleta de comandos (P239). Obsidian ya antepone
 * «Vault Engine Tools:», así que los nombres no repiten la marca, no llevan
 * artículo tras el verbo y no se repiten entre sí.
 */
const SOURCES = [
  "register-plugin-commands.ts",
  "register-vault-system.ts",
  "../modules/workflows/lifecycle/commands.ts",
  "../modules/workflows/kismet/editor/commands.ts",
];

function commandNameKeys(): string[] {
  const keys = new Set<string>();
  for (const file of SOURCES) {
    const source = readFileSync(join(import.meta.dir, file), "utf8");
    for (const match of source.matchAll(/name:\s*t\("([\w.]+)"/g)) keys.add(match[1] ?? "");
    for (const match of source.matchAll(/addFrameCommand\("[\w-]+",\s*t\("([\w.]+)"/g)) {
      keys.add(match[1] ?? "");
    }
  }
  return [...keys].sort();
}

describe("nombres de la paleta de comandos (P239)", () => {
  const keys = commandNameKeys();
  const catalogs = { es, en } as Record<"es" | "en", Record<string, string>>;

  test("encuentra los comandos registrados", () => {
    expect(keys.length).toBeGreaterThanOrEqual(12);
    expect(keys).toContain("cmd.openVaultPanel");
    expect(keys).toContain("cmd.connectToolkit");
  });

  for (const locale of ["es", "en"] as const) {
    test(`${locale}: sin marca repetida, sin artículo tras el verbo y sin duplicados`, () => {
      const names = keys.map((key) => catalogs[locale][key] ?? "");
      const article = locale === "es" ? /^\S+ (el|la|los|las|un|una) /i : /^\S+ (the|a|an) /i;
      for (const name of names) {
        expect(name).not.toBe("");
        expect(name).not.toMatch(/Vault Engine/);
        expect(name).not.toMatch(article);
      }
      expect(new Set(names).size).toBe(names.length);
    });
  }
});
