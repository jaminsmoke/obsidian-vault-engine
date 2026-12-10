import { describe, expect, test } from "bun:test";
import { noteMatchesFileOpen } from "./file-open-match";

describe("noteMatchesFileOpen (P155)", () => {
  test("prefijo y glob de carpeta", () => {
    expect(noteMatchesFileOpen("Privado/a.md", "Privado")).toBe(true);
    expect(noteMatchesFileOpen("Privado/a.md", "Privado/**")).toBe(true);
    expect(noteMatchesFileOpen("Público/a.md", "Privado/**")).toBe(false);
    expect(noteMatchesFileOpen("Privado/sub/a.md", "Privado/*")).toBe(false);
    expect(noteMatchesFileOpen("Privado/a.md", "Privado/*")).toBe(true);
  });

  test("etiqueta tag:#", () => {
    expect(noteMatchesFileOpen("x.md", "tag:#inbox", ["inbox"])).toBe(true);
    expect(noteMatchesFileOpen("x.md", "tag:#inbox", ["#Inbox"])).toBe(true);
    expect(noteMatchesFileOpen("x.md", "tag:#inbox", ["other"])).toBe(false);
  });

  test("sin match vacío", () => {
    expect(noteMatchesFileOpen("a.md", "  ")).toBe(false);
  });
});
