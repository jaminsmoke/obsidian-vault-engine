import { t } from "../i18n";

/** Verbos de lectura y escritura habituales en los slugs de cualquier toolkit. */
const READ_VERBS =
  /(^|_)(GET|LIST|SEARCH|FETCH|READ|DESCRIBE|RETRIEVE|COUNT|CHECK|DOWNLOAD|EXPORT|VERIFY)(_|$)/;
const WRITE_VERBS =
  /(^|_)(CREATE|UPDATE|DELETE|REMOVE|SEND|SET|MODIFY|PATCH|ARCHIVE|ADD|CANCEL|REPLACE|MERGE|CLOSE|REOPEN|TRIGGER|UPLOAD|INSERT|APPEND|MOVE|COPY|EDIT|PUBLISH|STAR|WATCH|FOLLOW|INVITE|ASSIGN|LOCK|SHARE|DISABLE|ENABLE|RESET|CLEAR|EXECUTE|RUN)(_|$)/;

/**
 * Heurística compartida: tools que modifican datos frente a tools de solo lectura.
 * Manda la etiqueta del toolkit; si no la hay, decide el verbo del slug y, en
 * última instancia, se asume escritura para no ejecutar a ciegas.
 */
export function isWriteTool(tool: { tags?: string[]; slug?: string; name?: string }): boolean {
  const tags = (tool.tags ?? []).map((tag) => tag.toLowerCase());
  if (tags.some((tag) => tag.includes("readonly"))) return false;
  if (tags.some((tag) => /(create|update|delete|destructive|write)/.test(tag))) return true;
  const haystack = `${tool.slug ?? ""} ${tool.name ?? ""}`.toUpperCase().replace(/[\s/-]+/g, "_");
  if (WRITE_VERBS.test(haystack)) return true;
  if (READ_VERBS.test(haystack)) return false;
  return tags.length === 0;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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

export type CollectionPick = { items: unknown[]; path: string };

/**
 * Localiza la lista de una respuesta sin exigir ruta. Con `path` se respeta;
 * sin él vale el propio array o el primer array del objeto, que es como
 * envuelven las colecciones Gmail, Slack, Notion y casi cualquier API.
 */
export function resolveCollection(data: unknown, path?: string): CollectionPick | null {
  if (path) {
    const found = getByPath(data, path);
    return Array.isArray(found) ? { items: found, path } : null;
  }
  if (Array.isArray(data)) return { items: data, path: "" };
  if (!isRecord(data)) return null;
  const queue: Array<{ value: Record<string, unknown>; path: string; depth: number }> = [
    { value: data, path: "", depth: 0 },
  ];
  while (queue.length > 0) {
    const node = queue.shift() as { value: Record<string, unknown>; path: string; depth: number };
    if (node.depth >= 3) continue;
    for (const [key, value] of Object.entries(node.value)) {
      const next = node.path ? `${node.path}.${key}` : key;
      if (Array.isArray(value)) return { items: value, path: next };
      if (isRecord(value)) queue.push({ value, path: next, depth: node.depth + 1 });
    }
  }
  return null;
}

/** Resumen neutro de un elemento cuando la lista no trae plantilla `item`. */
export function summarizeItem(item: unknown): string {
  if (!isRecord(item)) return asText(item);
  const parts: string[] = [];
  for (const [key, value] of Object.entries(item)) {
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      const text = String(value).trim();
      if (text) parts.push(`${key}: ${text}`);
    }
    if (parts.length === 3) break;
  }
  return parts.length > 0 ? parts.join(" · ") : asText(item);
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

export type FormOption = { label: string; value: string };

/** Opciones de un `select` a partir de la respuesta de una tool de lectura. */
export function formOptions(
  data: unknown,
  source: { path?: string; labelPath?: string; valuePath?: string },
): FormOption[] {
  const raw = source.path ? getByPath(data, source.path) : data;
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const options: FormOption[] = [];
  for (const item of raw) {
    const value = asText(
      source.valuePath ? getByPath(item, source.valuePath) : item,
    ).trim();
    if (!value || seen.has(value)) continue;
    const label = asText(
      source.labelPath ? getByPath(item, source.labelPath) : value,
    ).trim();
    seen.add(value);
    options.push({ label: label || value, value });
  }
  return options;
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

export type ScalarOptions = {
  format?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  locale?: string;
  /** Solo para pruebas: instante de referencia del formato relativo. */
  now?: number;
};

/** Formatea un valor escalar según el `format` de un bloque. */
export function formatScalar(value: unknown, options: ScalarOptions = {}): string {
  const prefix = options.prefix ?? "";
  const suffix = options.suffix ?? "";
  const locale = options.locale ?? "es-ES";
  const text = asText(value);
  const display = `${prefix}${text}${suffix}`;
  const format = options.format ?? "text";

  if (format === "number") {
    const number = Number(value);
    if (Number.isNaN(number)) return display;
    const formatted = new Intl.NumberFormat(locale, {
      maximumFractionDigits: options.decimals ?? 2,
    }).format(number);
    return `${prefix}${formatted}${suffix}`;
  }
  if (format === "date") {
    const date = new Date(text);
    if (Number.isNaN(date.getTime())) return display;
    return `${prefix}${date.toLocaleDateString(locale)}${suffix}`;
  }
  if (format === "relative") {
    const date = new Date(text);
    if (Number.isNaN(date.getTime())) return display;
    const seconds = (date.getTime() - (options.now ?? Date.now())) / 1000;
    const abs = Math.abs(seconds);
    const units: [Intl.RelativeTimeFormatUnit, number][] = [
      ["year", 31557600],
      ["month", 2629800],
      ["week", 604800],
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60],
      ["second", 1],
    ];
    const [unit, size] =
      units.find(([, amount]) => abs >= amount) ??
      (["second", 1] as [Intl.RelativeTimeFormatUnit, number]);
    const relative = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    return `${prefix}${relative.format(Math.round(seconds / size), unit)}${suffix}`;
  }
  if (format === "boolean") {
    return `${prefix}${value ? t("block.yes") : t("block.no")}${suffix}`;
  }
  if (format === "short") {
    return text.slice(0, 7);
  }
  if (format === "line") {
    return text.split("\n")[0];
  }
  return display;
}

/** Convierte el YAML del bloque en configuración; cualquier error devuelve un bloque vacío. */
export function parseBlockConfig<T extends object>(
  source: string,
  parse: (text: string) => unknown,
): T {
  try {
    const parsed = parse(source);
    return isRecord(parsed) ? (parsed as T) : ({} as T);
  } catch {
    return {} as T;
  }
}

export type ChartPoint = { label: string; value: number };

export type ChartSeriesOptions = {
  path?: string;
  labelPath?: string;
  labelTemplate?: string;
  valuePath?: string;
  limit?: number;
};

/** Extrae label/valor de un array para el bloque `chart`; null si no hay array. */
export function chartSeries(data: unknown, options: ChartSeriesOptions = {}): ChartPoint[] | null {
  const raw = options.path ? getByPath(data, options.path) : data;
  if (!Array.isArray(raw)) return null;
  const limit = Math.min(Math.max(options.limit ?? 50, 1), 200);
  const points: ChartPoint[] = [];
  for (const [index, item] of raw.slice(0, limit).entries()) {
    const value = Number(options.valuePath ? getByPath(item, options.valuePath) : item);
    if (Number.isNaN(value)) continue;
    const label = options.labelTemplate
      ? renderTemplate(options.labelTemplate, item)
      : options.labelPath
        ? asText(getByPath(item, options.labelPath))
        : asText(item);
    points.push({ label: label || `#${index + 1}`, value });
  }
  return points;
}

/** Argumentos inline `args.clave=valor`; infiere booleanos y números. */
export function parseInlineArgs(config: Record<string, string>): Record<string, unknown> {
  const args: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(config)) {
    if (!key.startsWith("args.")) continue;
    const name = key.slice(5);
    if (!name) continue;
    if (value === "true") args[name] = true;
    else if (value === "false") args[name] = false;
    else if (/^-?\d+(\.\d+)?$/.test(value)) args[name] = Number(value);
    else args[name] = value;
  }
  return args;
}

/** Valor que guarda un botón con `id`: el JSON completo o un campo concreto. */
export function actionResultValue(
  result: { data?: unknown },
  idPath?: string,
): string {
  const data = result.data ?? result;
  if (!idPath) return JSON.stringify(data, null, 2);
  const found = getByPath(data, idPath);
  return found === undefined ? "" : asText(found);
}
