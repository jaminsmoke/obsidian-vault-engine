import { describe, expect, test } from "bun:test";
import {
  activeLocale,
  normalizeLocaleMode,
  setLanguageProvider,
  setLocaleMode,
  setLocaleOverride,
} from "./index";

describe("localeMode (P134)", () => {
  test("normaliza valores", () => {
    expect(normalizeLocaleMode("es")).toBe("es");
    expect(normalizeLocaleMode("en")).toBe("en");
    expect(normalizeLocaleMode("obsidian")).toBe("obsidian");
    expect(normalizeLocaleMode("fr")).toBe("obsidian");
    expect(normalizeLocaleMode(undefined)).toBe("obsidian");
  });

  test("fuerza es/en o sigue Obsidian", () => {
    const previousProvider = () => "en";
    setLanguageProvider(previousProvider);
    setLocaleOverride(null);

    setLocaleMode("es");
    expect(activeLocale()).toBe("es");

    setLocaleMode("en");
    expect(activeLocale()).toBe("en");

    setLocaleMode("obsidian");
    setLanguageProvider(() => "es");
    expect(activeLocale()).toBe("es");
    setLanguageProvider(() => "en");
    expect(activeLocale()).toBe("en");

    setLocaleMode("obsidian");
    setLanguageProvider(null);
  });
});
