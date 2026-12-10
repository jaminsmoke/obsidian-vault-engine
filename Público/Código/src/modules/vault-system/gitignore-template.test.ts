import { describe, expect, test } from "bun:test";
import {
  defaultProjectVaultGitignore,
  privateZoneGitignoreBlock,
} from "./gitignore-template";

describe("gitignore template (P135)", () => {
  test("Privado sin excepciones de vault.json", () => {
    const block = privateZoneGitignoreBlock();
    expect(block).toContain("Privado/**");
    expect(block).not.toContain("!Privado");
    expect(defaultProjectVaultGitignore()).toContain("Privado/**");
  });
});
