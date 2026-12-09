import { isRecord } from "../lib/guards";

export function getByPath(value: unknown, path?: string): unknown {
  if (!path) return value;
  const parts = path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .map((part) => part.trim())
    .filter(Boolean);
  let current: unknown = value;
  for (const part of parts) {
    if (current === null || current === undefined) return undefined;
    if (Array.isArray(current)) {
      const index = Number(part);
      if (Number.isNaN(index)) return undefined;
      current = current[index];
    } else if (typeof current === "object") {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

export function asText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    const tag: unknown = Object.prototype.toString.call(value);
    return typeof tag === "string" ? tag : "";
  }
}

export function safeHref(value: unknown): string | null {
  const text = asText(value).trim();
  return /^https?:\/\//i.test(text) ? text : null;
}

export function renderTemplate(template: string, data: unknown): string {
  return template.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_match, key: string) => {
    const value = getByPath(data, key.trim());
    return value === undefined ? "" : asText(value);
  });
}

/** Claves `{{clave}}` de una configuración, incluidas las anidadas. */
export function templateKeys(value: unknown, keys = new Set<string>()): Set<string> {
  if (typeof value === "string") {
    for (const match of value.matchAll(/\{\{\s*([^}]+?)\s*\}\}/g)) {
      const key = match[1]?.trim();
      if (key) keys.add(key);
    }
  } else if (Array.isArray(value)) {
    for (const item of value) templateKeys(item, keys);
  } else if (isRecord(value)) {
    for (const item of Object.values(value)) templateKeys(item, keys);
  }
  return keys;
}
