import { getByPath } from "../../../../../core/data";
import { isRecord } from "../../../../../core/data/guards";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { dataSpec, type DataOp, type DataPinDecl } from "../../../kismet/nodes/families/data/ops";
import { dataPinLabel } from "../../../kismet/nodes/node-pins";
import { formatPinType } from "../../../kismet/nodes/pin-types";
import { pinValueMatches } from "../../../kismet/nodes/pin-values";
import type { DataNode } from "../../../kismet/nodes/types";
import type { PureOutputs } from "../pure";
import { arrayOperations, dateOperations, mathOperations, textOperations } from "./collections";
import { compareValues, textOf, toBoolean, toNumber, type DataArgs, type Evaluate, type DataContext, DAY } from "./shared";

/** Copia del objeto con `path` (con puntos) cambiado; crea los objetos intermedios. */
function setPath(target: Record<string, unknown>, path: string, value: unknown): Record<string, unknown> {
  const [head = "", ...rest] = path.split(".");
  const copy = { ...target };
  if (!rest.length) {
    copy[head] = value;
    return copy;
  }
  const inner = copy[head];
  copy[head] = setPath(isRecord(inner) ? inner : {}, rest.join("."), value);
  return copy;
}

function checked(name: string, decl: DataPinDecl, value: unknown): unknown {
  if (value === undefined || pinValueMatches(decl.type, value)) return value;
  throw new Error(t("wfe.data.fieldWrongType", { name, type: formatPinType(decl.type) }));
}

const operations: Record<DataOp, Evaluate> = {
  compare: ({ a, b }, node) => ({ result: compareValues(node.cmp ?? "eq", a, b) }),
  and: ({ a, b }) => ({ result: a === true && b === true }),
  or: ({ a, b }) => ({ result: a === true || b === true }),
  not: ({ a }) => ({ result: a !== true }),
  exists: ({ value }) => ({ result: value !== undefined && value !== null }),
  "older-than": ({ date, days }, _node, { now }) => {
    if (typeof date !== "string") return { result: false };
    const time = Date.parse(date);
    return { result: Number.isFinite(time) && time <= now - (days as number) * DAY };
  },
  select: ({ condition, whenTrue, whenFalse }) => ({ value: condition === true ? whenTrue : whenFalse }),
  "make-object": (args, node) => {
    const result: Record<string, unknown> = {};
    for (const field of node.fields ?? []) if (args[field.name] !== undefined) result[field.name] = args[field.name];
    return { result };
  },
  "break-object": ({ object }, node) => {
    const source = isRecord(object) ? object : {};
    const spec = dataSpec("break-object").outputs(node);
    return Object.fromEntries(spec.map((decl) => [decl.key, checked(decl.key, decl, source[decl.key])]));
  },
  "make-array": (args, node) => ({
    result: Array.from({ length: node.count ?? 2 }, (_, index) => args[`item${index}`]).filter((item) => item !== undefined),
  }),
  "break-array": ({ list }, node) => {
    const items = Array.isArray(list) ? list as unknown[] : [];
    const outputs: Record<string, unknown> = { length: items.length };
    const element = dataSpec("break-array").outputs(node);
    for (const decl of element) {
      if (decl.key === "length") continue;
      const index = Number(decl.key.slice(4));
      outputs[decl.key] = checked(`[${index}]`, decl, items[index]);
    }
    return outputs;
  },
  "get-field": ({ object }, node) => {
    const [decl] = dataSpec("get-field").outputs(node);
    const value = getByPath(object, node.path ?? "");
    return { value: decl ? checked(node.path ?? "", decl, value) : value };
  },
  "set-field": ({ object, value }, node) => {
    if (!isRecord(object)) throw new Error(t("wfe.data.notObject", { path: node.path ?? "" }));
    return { result: setPath(object, node.path ?? "", value) };
  },
  "parse-json": ({ text }) => {
    try {
      return { value: JSON.parse(text as string) as unknown };
    } catch (error) {
      throw new Error(t("wfe.data.notJson", { message: errorMessage(error) }), { cause: error });
    }
  },
  "to-json": ({ value }, node) => {
    try {
      return { result: JSON.stringify(value ?? null, null, node.pretty ? 2 : undefined) };
    } catch (error) {
      throw new Error(t("wfe.data.toJson", { message: errorMessage(error) }), { cause: error });
    }
  },
  keys: ({ object }) => ({ result: isRecord(object) ? Object.keys(object) : [] }),
  "to-string": ({ value }) => ({ result: textOf(value) }),
  "to-number": ({ value }) => ({ result: toNumber(value) }),
  "to-boolean": ({ value }) => ({ result: toBoolean(value) }),
  ...textOperations,
  ...arrayOperations,
  ...mathOperations,
  ...dateOperations,
};

function literal(decl: DataPinDecl, value: unknown): unknown {
  if (value === undefined) return decl.fallback;
  const fixed = decl.type.name === "String" && (typeof value === "number" || typeof value === "boolean") ? String(value) : value;
  if (!pinValueMatches(decl.type, fixed)) {
    throw new Error(t("wfe.pinValueType", { pin: dataPinLabel(decl), type: formatPinType(decl.type) }));
  }
  return fixed;
}

/**
 * Evalúa un nodo de Datos (P258): cada entrada sale de su cable (`read`) o,
 * sin cable, del valor escrito en `values` o del predeterminado del pin.
 */
export async function evaluateDataNode(
  node: DataNode, read: (pin: string) => Promise<unknown>, context: DataContext,
): Promise<PureOutputs> {
  const args: DataArgs = {};
  for (const decl of dataSpec(node.op).inputs(node)) {
    const wired = await read(decl.key);
    const value = wired !== undefined ? wired : literal(decl, node.values?.[decl.key]);
    if (value === undefined && !decl.optional) throw new Error(t("wfe.data.missingInput", { pin: dataPinLabel(decl) }));
    args[decl.key] = value;
  }
  return operations[node.op](args, node, context);
}
