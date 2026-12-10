import { describe, expect, test } from "bun:test";
import {
  isBuildNoisePath,
  mergeIgnoreFilters,
  pruneIgnoredUnresolvedLinks,
  PROJECT_VAULT_IGNORE_FILTERS,
  needsShowUnsupportedFiles,
} from "./hygiene";

describe("mergeIgnoreFilters", () => {
  test("añade los filtros del Project Vault sin duplicar", () => {
    expect(mergeIgnoreFilters(["node_modules", "custom"])).toEqual([
      "node_modules",
      "custom",
      ...PROJECT_VAULT_IGNORE_FILTERS.filter((filter) => filter !== "node_modules"),
    ]);
  });

  test("parte de una lista vacía", () => {
    expect(mergeIgnoreFilters(undefined)).toEqual([...PROJECT_VAULT_IGNORE_FILTERS]);
  });
});

describe("isBuildNoisePath", () => {
  test("detecta node_modules y .git", () => {
    expect(isBuildNoisePath("node_modules/foo/README.md")).toBe(true);
    expect(isBuildNoisePath(".git/config")).toBe(true);
    expect(isBuildNoisePath("Público/Documental/Inicio.md")).toBe(false);
  });
});

describe("pruneIgnoredUnresolvedLinks", () => {
  test("borra solo fuentes ignoradas", () => {
    const unresolved: Record<string, Record<string, number>> = {
      "node_modules/pkg/README.md": { docs: 1 },
      "Público/Documental/Inicio.md": { Bloques: 1 },
      ".github/CONTRIBUTING.md": { license: 1 },
    };
    expect(pruneIgnoredUnresolvedLinks(unresolved)).toBe(2);
    expect(Object.keys(unresolved)).toEqual(["Público/Documental/Inicio.md"]);
  });
});

describe("needsShowUnsupportedFiles", () => {
  test("pide activar si no está en true", () => {
    expect(needsShowUnsupportedFiles(true)).toBe(false);
    expect(needsShowUnsupportedFiles(false)).toBe(true);
    expect(needsShowUnsupportedFiles(undefined)).toBe(true);
  });
});
