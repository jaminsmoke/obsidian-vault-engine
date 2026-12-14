import { isRecord } from "../../core/data/guards";
import { t } from "../../core/i18n";
import { errorMessage } from "../../core/runtime/errors";
import {
  DEFAULT_DATAVIEW_LIMIT,
  MAX_WORKFLOW_ITEMS,
} from "../../core/runtime/time/limits";
import { hasIntegrationConsent, pluginState } from "./plugins";

/** Permisos mínimos que necesita el adaptador; el opt-in vive en integrations.dataview. */
export type DataviewConsent = { integrations: Record<string, boolean> };

export type DataviewQueryOptions = {
  /** Filas máximas que se devuelven al workflow. */
  limit: number;
  /** Nota que ejecuta la consulta; resuelve rutas relativas y `this`. */
  origin?: string;
};

const MAX_DEPTH = 6;
const MAX_KEYS = 100;

type DataviewApi = {
  tryQuery?: (source: string, originFile?: string) => Promise<unknown>;
  query?: (source: string, originFile?: string) => Promise<unknown>;
};

function invoke(fn: unknown, api: unknown, source: string, originFile?: string): Promise<unknown> {
  const callable = fn as (...args: unknown[]) => unknown;
  const result: unknown = Reflect.apply(callable, api, [source, originFile]);
  return Promise.resolve(result);
}

function apiOf(app: unknown): DataviewApi | null {
  if (typeof app !== "object" || app === null) return null;
  const manager = (app as { plugins?: unknown }).plugins;
  if (!isRecord(manager)) return null;
  const entries = manager.plugins;
  if (!isRecord(entries)) return null;
  const dataview = entries.dataview;
  if (!isRecord(dataview)) return null;
  const api = dataview.api;
  if (!isRecord(api)) return null;
  const tryQuery = api.tryQuery;
  const query = api.query;
  if (typeof tryQuery !== "function" && typeof query !== "function") return null;
  return {
    tryQuery: typeof tryQuery === "function"
      ? (source, originFile) => invoke(tryQuery, api, source, originFile)
      : undefined,
    query: typeof query === "function"
      ? (source, originFile) => invoke(query, api, source, originFile)
      : undefined,
  };
}

type IsoLike = { toISO?: () => string | null };

function isoOf(value: unknown): string {
  const record = value as IsoLike;
  if (typeof record.toISO === "function") {
    const text = record.toISO();
    if (typeof text === "string" && text) return text;
  }
  return "[fecha no válida]";
}

function isLink(value: Record<string, unknown>): boolean {
  return typeof value.path === "string" && typeof value.type === "string";
}

/** Convierte un Literal de Dataview en un valor JSON sencillo para el motor. */
function plain(value: unknown, depth = 0, seen = new Set<unknown>()): unknown {
  if (value === null || value === undefined) return null;
  if (typeof value === "bigint") return value.toString();
  const kind = typeof value;
  if (kind === "string" || kind === "number" || kind === "boolean") return value;
  if (kind !== "object") return null;
  if (value instanceof Date) return value.toISOString();

  const record = value as Record<string, unknown>;
  if (record.isLuxonDateTime === true) return isoOf(value);
  if (record.isLuxonDuration === true) return isoOf(value);
  if (isLink(record)) return record.path;
  if (depth >= MAX_DEPTH) return "[…]";
  if (seen.has(record)) return "[…]";

  seen.add(record);
  try {
    if (Array.isArray(record)) {
      return record.slice(0, MAX_WORKFLOW_ITEMS).map((entry) => plain(entry, depth + 1, seen));
    }
    // DataArray envuelve un array en `values`; se expande para no devolver su API interna.
    if (Array.isArray(record.values) && typeof record.array === "function") {
      return (record.values as unknown[])
        .slice(0, MAX_WORKFLOW_ITEMS)
        .map((entry) => plain(entry, depth + 1, seen));
    }
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(record).slice(0, MAX_KEYS)) {
      out[key] = plain(record[key], depth + 1, seen);
    }
    return out;
  } finally {
    seen.delete(record);
  }
}

function resultOf(value: unknown): unknown {
  if (!isRecord(value) || value.successful !== false) {
    if (isRecord(value) && value.successful === true && "value" in value) return value.value;
    return value;
  }
  const detail = typeof value.error === "string" ? value.error : t("wfe.dataviewBadResult");
  throw new Error(detail);
}

function arrayOf(value: unknown): unknown[] | null {
  if (Array.isArray(value)) return value as unknown[];
  if (isRecord(value) && Array.isArray(value.values) && typeof value.array === "function") {
    return value.values as unknown[];
  }
  return null;
}

function taskRow(task: Record<string, unknown>, seen: Set<unknown>): Record<string, unknown> {
  return {
    text: plain(task.text, 0, seen),
    completed: plain(task.completed, 0, seen),
    path: plain(task.path, 0, seen),
    line: plain(task.line, 0, seen),
    tags: plain(task.tags, 0, seen),
    due: plain(task.due, 0, seen),
    link: plain(task.link, 0, seen),
  };
}

/** Aplana un `Grouping<SListItem>` de Dataview, conservando solo tareas. */
function collectTasks(
  value: unknown, out: Record<string, unknown>[], max: number, seen: Set<unknown>,
): void {
  if (out.length >= max) return;
  const list = arrayOf(value);
  if (!list) return;
  for (const entry of list) {
    if (out.length >= max) break;
    if (!isRecord(entry)) continue;
    const rows = arrayOf(entry.rows);
    if (rows) {
      if (seen.has(entry)) continue;
      seen.add(entry);
      collectTasks(rows, out, max, seen);
      seen.delete(entry);
      continue;
    }
    out.push(taskRow(entry, seen));
  }
}

/** Acepta una ruta o un wikilink (`[[Nota#Sección|alias]]`) como origen. */
function originPath(origin?: string): string | undefined {
  const text = origin?.trim();
  if (!text) return undefined;
  const link = /^\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]$/.exec(text);
  return link?.[1]?.trim() || text;
}

/** Normaliza el resultado de `dv.query`/`dv.tryQuery` a filas con claves. */
export function dataviewRows(result: unknown, limit: number): Record<string, unknown>[] {
  if (!isRecord(result) || typeof result.type !== "string") {
    throw new Error(t("wfe.dataviewBadResult"));
  }
  const max = Math.min(Math.max(1, Math.floor(limit)), MAX_WORKFLOW_ITEMS);
  const seen = new Set<unknown>();

  if (result.type === "table") {
    const headers = Array.isArray(result.headers) ? result.headers.map(String) : [];
    const values = Array.isArray(result.values) ? result.values : [];
    return values.slice(0, max).map((row, index) => {
      const cells = Array.isArray(row) ? row : [];
      const out: Record<string, unknown> = {};
      headers.forEach((header, column) => {
        out[header || `col${column + 1}`] = plain(cells[column], 0, seen);
      });
      if (!headers.length) out.row = index;
      return out;
    });
  }

  if (result.type === "list") {
    const values = Array.isArray(result.values) ? result.values : [];
    return values.slice(0, max).map((value) => ({ value: plain(value, 0, seen) }));
  }

  if (result.type === "task") {
    const rows: Record<string, unknown>[] = [];
    collectTasks(result.values, rows, max, seen);
    return rows;
  }

  throw new Error(t("wfe.dataviewUnsupported", { type: result.type }));
}

/**
 * Ejecuta una consulta DQL con la API del plugin Dataview.
 *
 * Requiere opt-in explícito (`integrations.dataview`) y el plugin habilitado.
 * Cualquier fallo se lanza como error del nodo, nunca tumba la ejecución entera.
 */
export async function runDataviewQuery(
  app: unknown,
  settings: DataviewConsent,
  source: string,
  options: DataviewQueryOptions = { limit: DEFAULT_DATAVIEW_LIMIT },
): Promise<Record<string, unknown>[]> {
  if (!hasIntegrationConsent(settings, "dataview")) {
    throw new Error(t("wfe.dataviewNoConsent"));
  }
  if (pluginState(app, "dataview") !== "enabled") {
    throw new Error(t("wfe.dataviewMissing"));
  }
  const api = apiOf(app);
  if (!api) throw new Error(t("wfe.dataviewMissing"));

  const query = source.trim();
  if (!query) throw new Error(t("wfe.dataviewEmptyQuery"));
  const origin = originPath(options.origin);

  let result: unknown;
  try {
    result = api.tryQuery
      ? await api.tryQuery(query, origin)
      : await api.query?.(query, origin);
  } catch (error) {
    throw new Error(t("wfe.dataviewQuery", { message: errorMessage(error) }), { cause: error });
  }
  return dataviewRows(resultOf(result), options.limit);
}
