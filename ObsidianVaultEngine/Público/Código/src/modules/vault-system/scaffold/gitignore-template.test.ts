import { describe, expect, test } from "bun:test";
import {
  defaultProjectVaultGitignore,
  privateZoneGitignoreBlock,
  mergeProjectVaultGitignore,
} from "./gitignore-template";

describe("mergeProjectVaultGitignore", () => {
  test("conserva contenido y saltos, sin duplicar en un segundo intento", () => {
    for (const text of ["", "node_modules/", "node_modules/\n", "node_modules/\r\n.env\r\n"]) {
      const result = mergeProjectVaultGitignore(text, "Privado");
      expect(result.changed).toBe(true);
      expect(result.content.startsWith(text)).toBe(true);
      expect(result.content).toContain(text.includes("\r\n") ? "\r\n/Privado/\r\n" : "\n/Privado/\n");
      expect(mergeProjectVaultGitignore(result.content, "Privado")).toEqual({ content: result.content, changed: false });
    }
  });

  test("respeta exclusiones de directorio y corrige negaciones posteriores", () => {
    for (const rule of ["Privado/", "/Privado/", "/Privado"]) {
      expect(mergeProjectVaultGitignore(`${rule}\n`, "Privado").changed).toBe(false);
      const conflict = mergeProjectVaultGitignore(`${rule}\n!Privado/\n`, "Privado");
      expect(conflict.content.endsWith("/Privado/\n")).toBe(true);
    }
    expect(mergeProjectVaultGitignore("Privado/**\n!Privado/visible.md\n", "Privado").content)
      .toContain("!Privado/visible.md\n# Zona privada del Project Vault\n/Privado/\n");
    expect(mergeProjectVaultGitignore("Privado/**\n", "Privado").changed).toBe(true);
  });

  test("no trata una negación posterior ni comentarios como reglas protectoras", () => {
    expect(mergeProjectVaultGitignore("# /Privado/\n!Privado/\n", "Privado").changed).toBe(true);
    expect(mergeProjectVaultGitignore("!Privado/\n/Privado/\n", "Privado").changed).toBe(false);
    expect(mergeProjectVaultGitignore("/Privado/\n!otra/\n", "Privado").changed).toBe(true);
  });

  test("escapa rutas literales y rechaza rutas inseguras", () => {
    expect(mergeProjectVaultGitignore("", "Zona privada/Notas[1]").content)
      .toContain("/Zona\\ privada/Notas\\[1\\]/");
    for (const invalid of ["", "/privado", "a/../b", "a\\\\b", "a\nb"]) {
      expect(() => mergeProjectVaultGitignore("", invalid)).toThrow();
    }
  });
});

describe("gitignore template (P135)", () => {
  test("Privado sin excepciones de vault.json", () => {
    const block = privateZoneGitignoreBlock();
    expect(block).toContain("/Privado/");
    expect(block).not.toContain("!Privado");
    expect(defaultProjectVaultGitignore()).toContain("/Privado/");
  });
});
