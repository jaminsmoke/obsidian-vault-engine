import { isRecord } from "../../blocks/helpers";
import type { ComposioColumn } from "../../blocks/types";
import { t } from "../../i18n";
import type { WorkflowNode } from "./types";
import { inputName, parseInputs } from "./inputs";
import { parseReturn, workflowId } from "./outputs";

export const ifOperators = ["eq", "neq", "gt", "gte", "lt", "lte", "exists", "older-than-days"] as const;
export type IfOperator = (typeof ifOperators)[number];

export const ifOperatorLabels: Record<IfOperator, string> = {
  get eq() { return t("wf.op.eq"); },
  get neq() { return t("wf.op.neq"); },
  get gt() { return t("wf.op.gt"); },
  get gte() { return t("wf.op.gte"); },
  get lt() { return t("wf.op.lt"); },
  get lte() { return t("wf.op.lte"); },
  get exists() { return t("wf.op.exists"); },
  get "older-than-days"() { return t("wf.op.olderThanDays"); },
};

export type IfSettings = { path?: string; op: IfOperator; value?: unknown };

/** Ajustes de un nodo if, compartidos por el Canvas y el inspector. */
export function parseIfSettings(data: unknown, where: string): IfSettings {
  if (!isRecord(data)) throw new Error(`Se esperaba un objeto en ${where}.`);
  const op = option(data.op, ifOperators);
  if (!op) throw new Error(`Operador de if inválido en ${where}.`);
  const template = inputName(data.value) !== undefined;
  if (op === "older-than-days" && !template
    && (typeof data.value !== "number" || !Number.isFinite(data.value) || data.value < 0)) {
    throw new Error(`El umbral de días en ${where} debe ser un número mayor o igual a cero.`);
  }
  if (op !== "exists" && data.value === undefined) throw new Error(`Falta value en ${where}.`);
  return { path: string(data.path), op, value: data.value };
}

/** Convierte lo escrito en el inspector al valor que entiende el motor. */
export function ifValueFromText(op: IfOperator, text: string): unknown {
  if (op === "exists") return undefined;
  const trimmed = text.trim();
  if (!trimmed) return undefined;
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}
const formats = ["auto", "text", "json", "list", "table"] as const;

function string(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function option<const T extends readonly string[]>(value: unknown, values: T): T[number] | undefined {
  return typeof value === "string" && values.includes(value) ? value : undefined;
}

function positiveInt(value: unknown, fallback: number, max: number, field: string): number {
  if (value === undefined) return fallback;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > max) {
    throw new Error(`${field} debe ser un entero entre 1 y ${max}.`);
  }
  return value;
}

export function parseWorkflowNode(data: unknown): WorkflowNode {
  if (!isRecord(data)) throw new Error("Se esperaba un nodo en YAML.");
  const id = string(data.id);
  if (!id || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id)) {
    throw new Error("Cada nodo necesita un id de letras, números, guiones o guiones bajos.");
  }
  const label = string(data.label);
  switch (data.type) {
    case "start":
      return {
        id, label, type: data.type, value: data.value,
        workflow: workflowId(data.workflow), inputs: parseInputs(data.inputs, id),
      };
    case "return":
      return parseReturn(data, id, label);
    case "call": {
      const workflow = workflowId(data.workflow);
      if (!workflow) throw new Error(`Falta el identificador del workflow en ${id}.`);
      if (data.with !== undefined && !isRecord(data.with)) throw new Error(`with debe ser un objeto en ${id}.`);
      const output = string(data.output);
      if (output !== undefined && !/^[a-z][a-z0-9_-]*$/.test(output)) {
        throw new Error(`La salida elegida en ${id} no es un nombre válido.`);
      }
      return {
        id, label, type: data.type, workflow,
        with: isRecord(data.with) ? data.with : undefined, output,
      };
    }
    case "tool": {
      const tool = string(data.tool);
      if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool)) throw new Error(`Falta una herramienta válida en ${id}.`);
      if (data.args !== undefined && !isRecord(data.args)) throw new Error(`args debe ser un objeto en ${id}.`);
      if (data.paginate !== undefined && !isRecord(data.paginate)) {
        throw new Error(`paginate debe ser un objeto en ${id}.`);
      }
      const pagination = isRecord(data.paginate) ? data.paginate : undefined;
      const path = string(pagination?.path);
      if (pagination && !path) throw new Error(`Falta paginate.path en ${id}.`);
      return {
        id, label, type: data.type, tool, account: string(data.account),
        args: isRecord(data.args) ? data.args : {},
        paginate: path && pagination ? {
          path,
          pageSize: positiveInt(pagination.pageSize, 100, 100, "pageSize"),
          maxPages: positiveInt(pagination.maxPages, 20, 20, "maxPages"),
        } : undefined,
      };
    }
    case "for":
      return { id, label, type: data.type, path: string(data.path) };
    case "if": {
      return { id, label, type: data.type, ...parseIfSettings(data, id) };
    }
    case "print": {
      const format = option(data.format ?? "auto", formats);
      if (!format) throw new Error(`Formato de resultado inválido en ${id}.`);
      const columns: ComposioColumn[] = [];
      if (data.columns !== undefined && !Array.isArray(data.columns)) {
        throw new Error(`columns debe ser una lista en ${id}.`);
      }
      for (const column of Array.isArray(data.columns) ? data.columns as unknown[] : []) {
        if (!isRecord(column) || typeof column.path !== "string") {
          throw new Error(`Cada columna de ${id} necesita un path.`);
        }
        columns.push({ path: column.path, label: string(column.label), format: string(column.format), link: column.link === true });
      }
      const sort = isRecord(data.sort) ? data.sort : undefined;
      const path = string(sort?.path);
      if (data.sort !== undefined && !path) throw new Error(`Falta sort.path en ${id}.`);
      const direction = option(sort?.direction ?? "asc", ["asc", "desc"]);
      const as = option(sort?.as ?? "text", ["text", "number", "date"]);
      if (!direction || !as) throw new Error(`Orden inválido en ${id}.`);
      return {
        id, label, type: data.type, format, columns, item: string(data.item), link: string(data.link),
        sort: path ? { path, direction, as } : undefined,
      };
    }
    default:
      throw new Error(`Tipo de nodo desconocido en ${id}.`);
  }
}
