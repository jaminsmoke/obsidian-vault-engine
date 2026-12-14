import { isRecord } from "./guards";
import { clamp } from "../runtime/time/limits";
import { asText, getByPath, renderTemplate } from "./paths/path";

export type CollectionPick = { items: unknown[]; path: string };

/**
 * Localiza la lista de una respuesta sin exigir ruta. Con `path` se respeta;
 * sin él vale el propio array o el primer array del objeto (Gmail, Slack, etc.).
 * Heurística nuestra: Composio no tipifica colecciones en el sobre.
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
    const value = asText(source.valuePath ? getByPath(item, source.valuePath) : item).trim();
    if (!value || seen.has(value)) continue;
    const label = asText(source.labelPath ? getByPath(item, source.labelPath) : value).trim();
    seen.add(value);
    options.push({ label: label || value, value });
  }
  return options;
}

export type ChartPoint = { label: string; value: number };

export type ChartSeriesOptions = {
  path?: string;
  labelPath?: string;
  labelTemplate?: string;
  valuePath?: string;
  limit?: number;
};

/** Extrae label/valor de un array para el frame `chart`; null si no hay array. */
export function chartSeries(data: unknown, options: ChartSeriesOptions = {}): ChartPoint[] | null {
  const raw = options.path ? getByPath(data, options.path) : data;
  if (!Array.isArray(raw)) return null;
  const limit = clamp(options.limit ?? 50, 1, 200);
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
