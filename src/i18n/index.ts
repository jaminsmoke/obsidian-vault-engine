import { en, type MessageKey } from "./en";
import { es } from "./es";

const catalogs: Record<string, Record<MessageKey, string>> = {
  en,
  es,
};

/**
 * Origen del idioma de Obsidian (`getLanguage`). Se inyecta desde `main.ts` para
 * que los módulos puros (y los tests) no importen `obsidian` en tiempo de ejecución.
 */
let languageProvider: (() => string) | null = null;

/** Registra cómo obtener el idioma de Obsidian; `null` vuelve al inglés. */
export function setLanguageProvider(provider: (() => string) | null): void {
  languageProvider = provider;
}

/** Test-only override; null means follow Obsidian. */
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

/** Active language code (`es` | `en`). Unknown Obsidian locales fall back to `en`. */
export function activeLocale(): "en" | "es" {
  const raw = localeOverride ?? languageProvider?.() ?? "en";
  const base = String(raw).split(/[-_]/)[0]?.toLowerCase() ?? "en";
  return base === "es" ? "es" : "en";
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
