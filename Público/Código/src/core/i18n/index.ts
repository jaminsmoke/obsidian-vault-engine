import { en, type MessageKey } from "./en";
import { es } from "./es";

const catalogs: Record<string, Record<MessageKey, string>> = {
  en,
  es,
};

/** Preferencia de idioma del plugin (Ajustes → General). */
export type LocaleMode = "obsidian" | "es" | "en";

/**
 * Origen del idioma de Obsidian (`getLanguage`). Se inyecta desde `main.ts` para
 * que los módulos puros (y los tests) no importen `obsidian` en tiempo de ejecución.
 */
let languageProvider: (() => string) | null = null;

/** Registra cómo obtener el idioma de Obsidian; `null` vuelve al inglés. */
export function setLanguageProvider(provider: (() => string) | null): void {
  languageProvider = provider;
}

/** Modo persistido desde Ajustes (`obsidian` = seguir app). */
let localeMode: LocaleMode = "obsidian";

/** Aplica la preferencia de idioma del plugin. */
export function setLocaleMode(mode: LocaleMode): void {
  localeMode = mode === "es" || mode === "en" || mode === "obsidian" ? mode : "obsidian";
}

export function getLocaleMode(): LocaleMode {
  return localeMode;
}

/** Test-only override; null means follow localeMode / Obsidian. */
let localeOverride: string | null = null;

/** Force a locale inside tests (`withLocale`) or clear with `null`. */
export function setLocaleOverride(lang: string | null): void {
  localeOverride = lang;
}

export function withLocale<T>(lang: string, fn: () => T): T {
  const previous = localeOverride;
  localeOverride = lang;
  try {
    return fn();
  } finally {
    localeOverride = previous;
  }
}

function normalizeLang(raw: string): "en" | "es" {
  const base = String(raw).split(/[-_]/)[0]?.toLowerCase() ?? "en";
  return base === "es" ? "es" : "en";
}

/** Active language code (`es` | `en`). Unknown Obsidian locales fall back to `en`. */
export function activeLocale(): "en" | "es" {
  if (localeOverride) return normalizeLang(localeOverride);
  if (localeMode === "es" || localeMode === "en") return localeMode;
  return normalizeLang(languageProvider?.() ?? "en");
}

export function normalizeLocaleMode(value: unknown): LocaleMode {
  if (value === "es" || value === "en" || value === "obsidian") return value;
  return "obsidian";
}

export type { MessageKey };

/** Translate a UI string. Missing keys fall back to English, then the key itself. */
export function t(
  key: MessageKey,
  vars?: Record<string, string | number>,
): string {
  const lang = activeLocale();
  const dict = catalogs[lang] ?? en;
  let text = dict[key] ?? en[key] ?? String(key);
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}
