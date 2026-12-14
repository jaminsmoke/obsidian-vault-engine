import { pinType, type PinType } from "../../pin-types";
import type { DataNode } from "../../types";

/** Subgrupos de la familia Datos (paleta, icono de cabecera y Details). */
export type DataGroup = "logic" | "object" | "convert" | "text" | "array" | "math" | "date";

/** Ajustes que puede usar una operación (campos del YAML además de `values`). */
export type DataSetting = "cmp" | "path" | "fields" | "count" | "element" | "template" | "pattern" | "direction" | "sortAs" | "pretty";

/** Pin declarado por una operación. `fallback` es el valor si no hay cable ni valor escrito. */
export type DataPinDecl = {
  key: string;
  type: PinType;
  /** Etiqueta literal (campos con nombre); si falta, se traduce `wf.data.pin.<key>`. */
  label?: string;
  optional?: boolean;
  fallback?: unknown;
};

type Spec = {
  group: DataGroup;
  settings: readonly DataSetting[];
  /** Ajustes obligatorios. */
  required?: readonly DataSetting[];
  /** `false` en lo que cambia dentro de la misma ejecución (`Now`). */
  cacheable?: boolean;
  inputs: (node: DataNode) => DataPinDecl[];
  outputs: (node: DataNode) => DataPinDecl[];
};

const any = pinType("Any");
const text = pinType("String");
const number = pinType("Number");
const boolean = pinType("Boolean");
const object = pinType("Object");
const list = pinType("Array");
const date = pinType("Date");

const pin = (key: string, type: PinType, extra: Partial<DataPinDecl> = {}): DataPinDecl => ({ key, type, ...extra });
const fixed = (...pins: DataPinDecl[]) => () => pins;
const result = (type: PinType) => fixed(pin("result", type));
const elementOf = (node: DataNode) => node.element ?? any;
const arrayOf = (element: PinType) => pinType("Array", element.name === "Array" || element.name === "Any" ? undefined : element.name);
const indexes = (node: DataNode) => Array.from({ length: node.count ?? 2 }, (_, index) => index);

/** Máximo de pines dinámicos (campos, elementos) de un nodo de Datos. */
export const MAX_DATA_PINS = 16;

/**
 * Operaciones de la familia Datos (P258, P259): pines, ajustes y grupo. La
 * evaluación vive en `engine/run/data`. Todas son puras (sin flujo).
 */
const dataOps = {
  // ── Comparar / lógica (P258)
  compare: { group: "logic", settings: ["cmp"], inputs: fixed(pin("a", any), pin("b", any)), outputs: result(boolean) },
  and: { group: "logic", settings: [], inputs: fixed(pin("a", boolean), pin("b", boolean)), outputs: result(boolean) },
  or: { group: "logic", settings: [], inputs: fixed(pin("a", boolean), pin("b", boolean)), outputs: result(boolean) },
  not: { group: "logic", settings: [], inputs: fixed(pin("a", boolean)), outputs: result(boolean) },
  exists: { group: "logic", settings: [], inputs: fixed(pin("value", any, { optional: true })), outputs: result(boolean) },
  "older-than": { group: "logic", settings: [], inputs: fixed(pin("date", date, { optional: true }), pin("days", number)), outputs: result(boolean) },
  select: {
    group: "logic", settings: [],
    inputs: fixed(pin("condition", boolean), pin("whenTrue", any, { optional: true }), pin("whenFalse", any, { optional: true })),
    outputs: fixed(pin("value", any)),
  },
  // ── Make / Break y Objeto / JSON (P258)
  "make-object": {
    group: "object", settings: ["fields"], required: ["fields"],
    inputs: (node) => (node.fields ?? []).map((field) => pin(field.name, field.type, { label: field.name, optional: true })),
    outputs: fixed(pin("result", object)),
  },
  "break-object": {
    group: "object", settings: ["fields"], required: ["fields"],
    inputs: fixed(pin("object", object)),
    outputs: (node) => (node.fields ?? []).map((field) => pin(field.name, field.type, { label: field.name })),
  },
  "make-array": {
    group: "object", settings: ["count", "element"],
    inputs: (node) => indexes(node).map((index) => pin(`item${index}`, elementOf(node), { label: `[${index}]`, optional: true })),
    outputs: (node) => [pin("result", arrayOf(elementOf(node)))],
  },
  "break-array": {
    group: "object", settings: ["count", "element"],
    inputs: fixed(pin("list", list)),
    outputs: (node) => [
      ...indexes(node).map((index) => pin(`item${index}`, elementOf(node), { label: `[${index}]` })),
      pin("length", number),
    ],
  },
  "get-field": {
    group: "object", settings: ["path", "element"], required: ["path"],
    inputs: fixed(pin("object", object)), outputs: (node) => [pin("value", elementOf(node))],
  },
  "set-field": {
    group: "object", settings: ["path"], required: ["path"],
    inputs: fixed(pin("object", object), pin("value", any, { optional: true })), outputs: result(object),
  },
  "parse-json": { group: "object", settings: [], inputs: fixed(pin("text", text)), outputs: fixed(pin("value", any)) },
  "to-json": { group: "object", settings: ["pretty"], inputs: fixed(pin("value", any, { optional: true })), outputs: result(text) },
  keys: { group: "object", settings: [], inputs: fixed(pin("object", object)), outputs: result(pinType("Array", "String")) },
  // ── Conversión (P258)
  "to-string": { group: "convert", settings: [], inputs: fixed(pin("value", any, { optional: true })), outputs: result(text) },
  "to-number": { group: "convert", settings: [], inputs: fixed(pin("value", any)), outputs: result(number) },
  "to-boolean": { group: "convert", settings: [], inputs: fixed(pin("value", any)), outputs: result(boolean) },
  // ── Texto (P259)
  join: { group: "text", settings: [], inputs: fixed(pin("list", list), pin("separator", text, { fallback: ", " })), outputs: result(text) },
  split: { group: "text", settings: [], inputs: fixed(pin("text", text), pin("separator", text, { fallback: "," })), outputs: result(pinType("Array", "String")) },
  replace: {
    group: "text", settings: [],
    inputs: fixed(pin("text", text), pin("search", text), pin("replacement", text, { fallback: "" })), outputs: result(text),
  },
  "text-contains": { group: "text", settings: [], inputs: fixed(pin("text", text), pin("search", text)), outputs: result(boolean) },
  "format-text": {
    group: "text", settings: ["template", "fields"], required: ["template"],
    inputs: (node) => (node.fields ?? []).map((field) => pin(field.name, field.type, { label: field.name, optional: true })),
    outputs: result(text),
  },
  "to-lower": { group: "text", settings: [], inputs: fixed(pin("text", text)), outputs: result(text) },
  "to-upper": { group: "text", settings: [], inputs: fixed(pin("text", text)), outputs: result(text) },
  trim: { group: "text", settings: [], inputs: fixed(pin("text", text)), outputs: result(text) },
  "text-length": { group: "text", settings: [], inputs: fixed(pin("text", text)), outputs: result(number) },
  // ── Listas (P259)
  "get-item": {
    group: "array", settings: ["element"],
    inputs: fixed(pin("list", list), pin("index", number, { fallback: 0 })), outputs: (node) => [pin("value", elementOf(node))],
  },
  first: { group: "array", settings: ["element"], inputs: fixed(pin("list", list)), outputs: (node) => [pin("value", elementOf(node))] },
  last: { group: "array", settings: ["element"], inputs: fixed(pin("list", list)), outputs: (node) => [pin("value", elementOf(node))] },
  "array-length": { group: "array", settings: [], inputs: fixed(pin("list", list)), outputs: result(number) },
  "array-contains": {
    group: "array", settings: [], inputs: fixed(pin("list", list), pin("value", any, { optional: true })), outputs: result(boolean),
  },
  filter: {
    group: "array", settings: ["path", "cmp"],
    inputs: fixed(pin("list", list), pin("value", any, { optional: true })), outputs: result(list),
  },
  "map-field": { group: "array", settings: ["path"], required: ["path"], inputs: fixed(pin("list", list)), outputs: result(list) },
  sort: { group: "array", settings: ["path", "direction", "sortAs"], inputs: fixed(pin("list", list)), outputs: result(list) },
  slice: {
    group: "array", settings: [],
    inputs: fixed(pin("list", list), pin("start", number, { fallback: 0 }), pin("end", number, { optional: true })), outputs: result(list),
  },
  concat: { group: "array", settings: [], inputs: fixed(pin("a", list), pin("b", list)), outputs: result(list) },
  unique: { group: "array", settings: [], inputs: fixed(pin("list", list)), outputs: result(list) },
  // ── Matemáticas (P259)
  add: { group: "math", settings: [], inputs: fixed(pin("a", number), pin("b", number)), outputs: result(number) },
  subtract: { group: "math", settings: [], inputs: fixed(pin("a", number), pin("b", number)), outputs: result(number) },
  multiply: { group: "math", settings: [], inputs: fixed(pin("a", number), pin("b", number)), outputs: result(number) },
  divide: { group: "math", settings: [], inputs: fixed(pin("a", number), pin("b", number)), outputs: result(number) },
  min: { group: "math", settings: [], inputs: fixed(pin("a", number), pin("b", number)), outputs: result(number) },
  max: { group: "math", settings: [], inputs: fixed(pin("a", number), pin("b", number)), outputs: result(number) },
  round: { group: "math", settings: [], inputs: fixed(pin("value", number), pin("decimals", number, { fallback: 0 })), outputs: result(number) },
  clamp: {
    group: "math", settings: [], inputs: fixed(pin("value", number), pin("min", number), pin("max", number)), outputs: result(number),
  },
  // ── Fechas (P259): texto ISO 8601
  now: { group: "date", settings: [], cacheable: false, inputs: fixed(), outputs: result(date) },
  "parse-date": { group: "date", settings: [], inputs: fixed(pin("text", text)), outputs: result(date) },
  "format-date": { group: "date", settings: ["pattern"], inputs: fixed(pin("date", date)), outputs: result(text) },
  "add-days": { group: "date", settings: [], inputs: fixed(pin("date", date), pin("days", number)), outputs: result(date) },
  "days-between": { group: "date", settings: [], inputs: fixed(pin("from", date), pin("to", date)), outputs: result(number) },
} as const satisfies Record<string, Spec>;

export type DataOp = keyof typeof dataOps;

/** Claves de pin fijas con etiqueta traducida (`wf.data.pin.<key>`). */
export type DataPinKey =
  | "a" | "b" | "value" | "result" | "date" | "days" | "condition" | "whenTrue" | "whenFalse"
  | "object" | "list" | "length" | "text"
  | "separator" | "search" | "replacement" | "index" | "start" | "end" | "decimals" | "min" | "max" | "from" | "to";

export const dataOpList = Object.keys(dataOps) as DataOp[];

export const dataGroups: readonly DataGroup[] = ["logic", "object", "convert", "text", "array", "math", "date"];

const specs: Record<DataOp, Spec> = dataOps;

export function dataSpec(op: DataOp): Spec {
  return specs[op];
}

export function isDataOp(value: unknown): value is DataOp {
  return typeof value === "string" && (dataOpList as readonly string[]).includes(value);
}

export const compareOps = ["eq", "neq", "gt", "gte", "lt", "lte"] as const;
