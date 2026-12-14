import { describe, expect, test } from "bun:test";
import { noteMatchesFilter } from "./note-match";

describe("noteMatchesFilter (P155)", () => {
  test("prefijo y glob de carpeta", () => {
    expect(noteMatchesFilter("Privado/a.md", "Privado")).toBe(true);
    expect(noteMatchesFilter("Privado/a.md", "Privado/**")).toBe(true);
    expect(noteMatchesFilter("Público/a.md", "Privado/**")).toBe(false);
    expect(noteMatchesFilter("Privado/sub/a.md", "Privado/*")).toBe(false);
    expect(noteMatchesFilter("Privado/a.md", "Privado/*")).toBe(true);
  });

  test("etiqueta tag:#", () => {
    expect(noteMatchesFilter("x.md", "tag:#inbox", ["inbox"])).toBe(true);
    expect(noteMatchesFilter("x.md", "tag:#inbox", ["#Inbox"])).toBe(true);
    expect(noteMatchesFilter("x.md", "tag:#inbox", ["other"])).toBe(false);
  });

  test("sin match vacío", () => {
    expect(noteMatchesFilter("a.md", "  ")).toBe(false);
  });
});
