import { describe, expect, test } from "bun:test";
import {
  countOutsideZoneFiles,
  isEligibleForProjectVaultInit,
  projectVaultInitState,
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
        configDir: ".obsidian",
      }),
    ).toBe(true);
  });

  test("acepta carpetas con contenido", () => {
    expect(
      isEligibleForProjectVaultInit({
        hasProjectProtocol: false,
        rootEntryNames: [".obsidian", "Notes"],
        configDir: ".obsidian",
      }),
    ).toBe(true);
  });
});

describe("projectVaultInitState (P161)", () => {
  test("distingue contenido, raíz vacía y protocolo existente", () => {
    expect(projectVaultInitState({ hasProjectProtocol: false, rootEntryNames: [".obsidian", "node_modules"], configDir: ".obsidian" })).toBe("empty");
    expect(projectVaultInitState({ hasProjectProtocol: false, rootEntryNames: ["README.md"] })).toBe("with-content");
    expect(projectVaultInitState({ hasProjectProtocol: true, rootEntryNames: ["README.md"] })).toBe("initialized");
    expect(projectVaultInitState({ hasProjectProtocol: false, rootEntryNames: [".config-personal"], configDir: ".config-personal" })).toBe("empty");
  });
});

describe("countOutsideZoneFiles", () => {
  test("cuenta archivos anidados y excluye zonas y carpetas técnicas", async () => {
    const entries: Record<string, { files: string[]; folders: string[] }> = {
      "": { files: ["README.md", ".gitignore", "project-vault.json"], folders: ["src", "Privado", "Público", ".obsidian", "node_modules"] },
      src: { files: ["src/a.ts", "src/b.css"], folders: ["src/node_modules", "src/docs"] },
      "src/docs": { files: ["src/docs/nota.md"], folders: [] },
    };
    const visited: string[] = [];
    const count = await countOutsideZoneFiles(async (path) => {
      visited.push(path);
      if (!entries[path]) throw new Error(`No se debe leer ${path}`);
      return entries[path];
    }, ["Privado", "Público"], ".obsidian");
    expect(count).toBe(4);
    expect(visited).toEqual(["", "src", "src/docs"]);
  });

  test("propaga errores para no presentar un recuento parcial", async () => {
    const result = await countOutsideZoneFiles(async () => { throw new Error("sin acceso"); }, ["Privado"])
      .then(() => undefined, (error: unknown) => error);
    expect(result).toBeInstanceOf(Error);
  });
});

describe("projectVaultIdFromName", () => {
  test("slugifica el nombre", () => {
    expect(projectVaultIdFromName("Mi Bóveda")).toBe("mi-boveda");
    expect(projectVaultIdFromName("ObsidianVaultEngine")).toBe("obsidianvaultengine");
    expect(projectVaultIdFromName("  ")).toBe("project-vault");
  });
});
