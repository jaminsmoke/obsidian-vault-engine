import { getByPath } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { pinValueMatches } from "../../../kismet/nodes/pin-values";
import { MAX_WORKFLOW_ITEMS } from "../../../../../core/runtime/time/limits";
import { sortRows } from "../values";
import { compareValues, DAY, textOf, type Evaluate } from "./shared";

type TextOp = "join" | "split" | "replace" | "text-contains" | "format-text" | "to-lower" | "to-upper" | "trim" | "text-length";
type ArrayOp = "get-item" | "first" | "last" | "array-length" | "array-contains" | "filter" | "map-field" | "sort" | "slice" | "concat" | "unique";
type MathOp = "add" | "subtract" | "multiply" | "divide" | "min" | "max" | "round" | "clamp";
type DateOp = "now" | "parse-date" | "format-date" | "add-days" | "days-between";

const items = (value: unknown): unknown[] => Array.isArray(value) ? value as unknown[] : [];
const str = (value: unknown): string => typeof value === "string" ? value : textOf(value);
const num = (value: unknown): number => value as number;

/** Lista resultado: misma cota que el resto del motor. */
function bounded(list: unknown[]): unknown[] {
  if (list.length > MAX_WORKFLOW_ITEMS) throw new Error(t("wfe.maxItems", { max: MAX_WORKFLOW_ITEMS }));
  return list;
}

/** Clave de igualdad por valor (objetos y listas por su JSON). */
function sameKey(value: unknown): unknown {
  if (typeof value !== "object" || value === null) return value;
  return `json:${textOf(value)}`;
}

function element(value: unknown, node: Parameters<Evaluate>[1]): unknown {
  if (value === undefined || !node.element || pinValueMatches(node.element, value)) return value;
  throw new Error(t("wfe.data.fieldWrongType", { name: "value", type: node.element.name }));
}

function index(list: unknown[], at: number): unknown {
  if (!Number.isInteger(at)) throw new Error(t("wfe.data.index", { index: at, length: list.length }));
  const position = at < 0 ? list.length + at : at;
  if (position < 0 || position >= list.length) throw new Error(t("wfe.data.index", { index: at, length: list.length }));
  return list[position];
}

const pad = (value: number, size = 2) => String(value).padStart(size, "0");

/** Fecha ISO o error claro. */
function time(value: unknown): number {
  const parsed = typeof value === "string" ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(parsed)) throw new Error(t("wfe.data.invalidDate", { value: textOf(value).slice(0, 60) }));
  return parsed;
}

/** `YYYY-MM-DD HH:mm:ss` en hora local; el resto del patrón sale tal cual. */
function formatDate(at: number, pattern: string): string {
  const date = new Date(at);
  const tokens: Record<string, string> = {
    YYYY: String(date.getFullYear()), MM: pad(date.getMonth() + 1), DD: pad(date.getDate()),
    HH: pad(date.getHours()), mm: pad(date.getMinutes()), ss: pad(date.getSeconds()),
  };
  return pattern.replace(/YYYY|MM|DD|HH|mm|ss/g, (token) => tokens[token] ?? token);
}

function rounded(value: number, decimals: number): number {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 12) throw new Error(t("wfe.data.decimals"));
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function finite(value: number): number {
  if (!Number.isFinite(value)) throw new Error(t("wfe.data.notFinite"));
  return value;
}

export const textOperations: Record<TextOp, Evaluate> = {
  join: ({ list, separator }) => ({ result: items(list).map(str).join(str(separator)) }),
  split: ({ text, separator }) => ({ result: bounded(str(text).split(str(separator))) }),
  replace: ({ text, search, replacement }) => ({
    result: str(search) ? str(text).split(str(search)).join(str(replacement)) : str(text),
  }),
  "text-contains": ({ text, search }) => ({ result: str(text).includes(str(search)) }),
  "format-text": (args, node) => ({
    result: (node.template ?? "").replace(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g, (whole, name: string) => {
      const known = node.fields?.some((field) => field.name === name);
      return known ? textOf(args[name]) : whole;
    }),
  }),
  "to-lower": ({ text }) => ({ result: str(text).toLowerCase() }),
  "to-upper": ({ text }) => ({ result: str(text).toUpperCase() }),
  trim: ({ text }) => ({ result: str(text).trim() }),
  "text-length": ({ text }) => ({ result: [...str(text)].length }),
};

export const arrayOperations: Record<ArrayOp, Evaluate> = {
  "get-item": ({ list, index: at }, node) => ({ value: element(index(items(list), num(at)), node) }),
  first: ({ list }, node) => {
    const all = items(list);
    if (!all.length) throw new Error(t("wfe.data.emptyList"));
    return { value: element(all[0], node) };
  },
  last: ({ list }, node) => {
    const all = items(list);
    if (!all.length) throw new Error(t("wfe.data.emptyList"));
    return { value: element(all[all.length - 1], node) };
  },
  "array-length": ({ list }) => ({ result: items(list).length }),
  "array-contains": ({ list, value }) => {
    const key = sameKey(value);
    return { result: items(list).some((item) => sameKey(item) === key) };
  },
  filter: ({ list, value }, node) => ({
    result: items(list).filter((item) => compareValues(node.cmp ?? "eq", getByPath(item, node.path), value)),
  }),
  "map-field": ({ list }, node) => ({ result: items(list).map((item) => getByPath(item, node.path)) }),
  sort: ({ list }, node) => ({
    result: sortRows(items(list), { path: node.path ?? "", as: node.sortAs ?? "text", direction: node.direction ?? "asc" }),
  }),
  slice: ({ list, start, end }) => ({ result: items(list).slice(num(start), end === undefined ? undefined : num(end)) }),
  concat: ({ a, b }) => ({ result: bounded([...items(a), ...items(b)]) }),
  unique: ({ list }) => {
    const seen = new Set<unknown>();
    return {
      result: items(list).filter((item) => {
        const key = sameKey(item);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }),
    };
  },
};

export const mathOperations: Record<MathOp, Evaluate> = {
  add: ({ a, b }) => ({ result: finite(num(a) + num(b)) }),
  subtract: ({ a, b }) => ({ result: finite(num(a) - num(b)) }),
  multiply: ({ a, b }) => ({ result: finite(num(a) * num(b)) }),
  divide: ({ a, b }) => {
    if (num(b) === 0) throw new Error(t("wfe.data.divideByZero"));
    return { result: finite(num(a) / num(b)) };
  },
  min: ({ a, b }) => ({ result: Math.min(num(a), num(b)) }),
  max: ({ a, b }) => ({ result: Math.max(num(a), num(b)) }),
  round: ({ value, decimals }) => ({ result: rounded(num(value), num(decimals)) }),
  clamp: ({ value, min, max }) => {
    if (num(min) > num(max)) throw new Error(t("wfe.data.clamp"));
    return { result: Math.min(Math.max(num(value), num(min)), num(max)) };
  },
};

export const dateOperations: Record<DateOp, Evaluate> = {
  // Now lee el reloj en cada evaluación (no se cachea); el resto usa el instante de la ejecución.
  now: (_args, _node, { clock }) => ({ result: new Date(clock()).toISOString() }),
  "parse-date": ({ text }) => ({ result: new Date(time(text)).toISOString() }),
  "format-date": ({ date }, node) => ({ result: formatDate(time(date), node.pattern || "YYYY-MM-DD") }),
  "add-days": ({ date, days }) => ({ result: new Date(time(date) + num(days) * DAY).toISOString() }),
  "days-between": ({ from, to }) => ({ result: Math.trunc((time(to) - time(from)) / DAY) }),
};
