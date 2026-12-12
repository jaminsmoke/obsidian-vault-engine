import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { option, string } from "../../fields";
import { parsePinType } from "../../pin-types";
import type { DataField, DataNode, WorkflowNode } from "../../types";
import { compareOps, dataSpec, isDataOp, MAX_DATA_PINS, type DataSetting } from "./ops";

const FIELD_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;

/**
 * Campos con tipo: `{ titulo: String, n: Number }` o una lista de nombres
 * (`[titulo, n]`, tipo `Any`). También acepta el texto del panel Details:
 * `titulo: String, n`.
 */
export function parseDataFields(value: unknown, id: string): DataField[] {
  let entries: Array<[string, unknown]>;
  if (typeof value === "string") {
    entries = value.split(",").map((part) => part.trim()).filter(Boolean).map((part) => {
      const [name = "", type] = part.split(":").map((piece) => piece.trim());
      return [name, type];
    });
  } else if (Array.isArray(value)) {
    entries = value.map((name) => [typeof name === "string" ? name : "", undefined]);
  } else if (isRecord(value)) {
    entries = Object.entries(value);
  } else {
    throw new Error(t("wfe.data.fields", { id }));
  }
  if (entries.length > MAX_DATA_PINS) throw new Error(t("wfe.data.tooMany", { id, max: MAX_DATA_PINS }));
  const seen = new Set<string>();
  return entries.map(([name, raw]) => {
    if (!FIELD_NAME.test(name) || seen.has(name)) throw new Error(t("wfe.data.fieldName", { id, name }));
    seen.add(name);
    const type = raw === undefined || raw === null || raw === "" ? parsePinType("Any") : parsePinType(raw);
    if (!type) throw new Error(t("wfe.data.fieldType", { id, name }));
    return { name, type };
  });
}

function setting(node: DataNode, data: Record<string, unknown>, key: DataSetting, id: string): void {
  const value = data[key];
  if (value === undefined) return;
  const bad = () => new Error(t("wfe.data.setting", { id, setting: key }));
  switch (key) {
    case "cmp": {
      const cmp = option(value, compareOps);
      if (!cmp) throw bad();
      node.cmp = cmp;
      return;
    }
    case "path":
    case "template":
    case "pattern": {
      const text = key === "path" ? string(value) : typeof value === "string" ? value : undefined;
      if (text === undefined) throw bad();
      node[key] = text;
      return;
    }
    case "fields":
      node.fields = parseDataFields(value, id);
      return;
    case "count":
      if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > MAX_DATA_PINS) {
        throw new Error(t("wfe.data.tooMany", { id, max: MAX_DATA_PINS }));
      }
      node.count = value;
      return;
    case "element": {
      const type = parsePinType(value);
      if (!type) throw bad();
      node.element = type;
      return;
    }
    case "direction": {
      const direction = option(value, ["asc", "desc"] as const);
      if (!direction) throw bad();
      node.direction = direction;
      return;
    }
    case "sortAs": {
      const as = option(value, ["text", "number", "date"] as const);
      if (!as) throw bad();
      node.sortAs = as;
      return;
    }
    case "pretty":
      if (typeof value !== "boolean") throw bad();
      node.pretty = value;
      return;
  }
}

/** Nodo de la familia Datos (P258): `op`, ajustes de esa operación y valores de entrada. */
export function parseDataNode(data: Record<string, unknown>, id: string, label: string | undefined): WorkflowNode {
  if (!isDataOp(data.op)) throw new Error(t("wfe.data.op", { id }));
  const spec = dataSpec(data.op);
  const node: DataNode = { id, label, type: "data", op: data.op };
  for (const key of spec.settings) setting(node, data, key, id);
  for (const key of spec.required ?? []) {
    if (node[key] === undefined) throw new Error(t("wfe.data.required", { id, setting: key }));
  }
  if (data.values !== undefined) {
    if (!isRecord(data.values)) throw new Error(t("wfe.data.values", { id }));
    const inputs = new Set(spec.inputs(node).map((pin) => pin.key));
    for (const key of Object.keys(data.values)) {
      if (!inputs.has(key)) throw new Error(t("wfe.data.unknownValue", { id, pin: key }));
    }
    node.values = { ...data.values };
  }
  return node;
}
