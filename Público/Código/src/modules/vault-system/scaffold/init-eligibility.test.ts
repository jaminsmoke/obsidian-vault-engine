import { describe, expect, test } from "bun:test";
import {
  isEligibleForProjectVaultInit,
  projectVaultIdFromName,
} from "./init-eligibility";

describe("isEligibleForProjectVaultInit (P136)", () => {
  test("rechaza si ya hay protocolo", () => {
    expect(
      isEligibleForProjectVaultInit({
        hasProjectProtocol: true,
        rootEntryNames: [],
      }),
    ).toBe(false);
  });

  test("acepta vacío o solo ruido", () => {
    expect(
      isEligibleForProjectVaultInit({
        hasProjectProtocol: false,
        rootEntryNames: [],
      }),
    ).toBe(true);
    expect(
      isEligibleForProjectVaultInit({
        hasProjectProtocol: false,
        rootEntryNames: [".obsidian", ".git", ".gitignore"],
      }),
    ).toBe(true);
  });

  test("rechaza si hay carpetas de contenido", () => {
    expect(
      isEligibleForProjectVaultInit({
        hasProjectProtocol: false,
        rootEntryNames: [".obsidian", "Notes"],
      }),
    ).toBe(false);
  });
});

describe("projectVaultIdFromName", () => {
  test("slugifica el nombre", () => {
    expect(projectVaultIdFromName("Mi Bóveda")).toBe("mi-boveda");
    expect(projectVaultIdFromName("ObsidianVaultEngine")).toBe("obsidianvaultengine");
    expect(projectVaultIdFromName("  ")).toBe("project-vault");
  });
});
