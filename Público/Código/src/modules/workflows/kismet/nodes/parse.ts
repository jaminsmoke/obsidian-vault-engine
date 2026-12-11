import { isRecord } from "../../../../core/data/guards";
import type { VeColumn } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { MAX_WORKFLOW_ITEMS, DEFAULT_DATAVIEW_LIMIT } from "../../../../core/runtime/time/limits";
import type { EventKind, EventNode, WorkflowNode } from "./types";
import { isEventKind } from "./event-presentation";
import {
  DEBOUNCE_DEFAULT_MS, DEBOUNCE_MAX_MS, DEBOUNCE_MIN_MS, INTERVAL_MAX_MS, INTERVAL_MIN_MS,
  parseClockTime, parseDuration, parseWeekdays,
} from "./schedule";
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

/** Ajustes del nodo dataview, compartidos por el Canvas y el panel Details. */
export type DataviewSettings = { query: string; limit: number; origin?: string };

export function parseDataviewSettings(data: unknown, id: string): DataviewSettings {
  if (!isRecord(data)) throw new Error(t("wfe.expectedObject", { where: id }));
  const query = string(data.query);
  if (!query) throw new Error(t("wfe.dataviewNoQuery", { id }));
  return {
    query,
    origin: string(data.origin),
    limit: positiveInt(data.limit, DEFAULT_DATAVIEW_LIMIT, MAX_WORKFLOW_ITEMS, "limit"),
  };
}

/** Ajustes de un nodo if, compartidos por el Canvas y el panel Details. */
export function parseIfSettings(data: unknown, where: string): IfSettings {
  if (!isRecord(data)) throw new Error(t("wfe.expectedObject", { where }));
  const op = option(data.op, ifOperators);
  if (!op) throw new Error(t("wfe.ifBadOp", { where }));
  const template = inputName(data.value) !== undefined;
  if (op === "older-than-days" && !template
    && (typeof data.value !== "number" || !Number.isFinite(data.value) || data.value < 0)) {
    throw new Error(t("wfe.ifDaysThreshold", { where }));
  }
  if (op !== "exists" && data.value === undefined) throw new Error(t("wfe.missingValue", { where }));
  return { path: string(data.path), op, value: data.value };
}

/** Convierte lo escrito en el panel Details al valor que entiende el motor. */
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
    throw new Error(t("wfe.intRange", { field, max }));
  }
  return value;
}

export function parseWorkflowNode(data: unknown): WorkflowNode {
  if (!isRecord(data)) throw new Error(t("wfe.expectedNode"));
  const id = string(data.id);
  if (!id || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id)) {
    throw new Error(t("wfe.nodeIdInvalid"));
  }
  const label = string(data.label);
  switch (data.type) {
    case "start":
    case "event": {
      const kind = string(data.event) ?? (data.type === "start" ? "manual" : undefined);
      if (!kind) throw new Error(t("wfe.eventMissing", { id }));
      if (!isEventKind(kind)) {
        throw new Error(t("wfe.eventUnsupported", { id, event: kind }));
      }
      const name = string(data.name);
      if (kind === "custom" && (!name || !/^[a-z][a-z0-9._-]*$/.test(name) || name.length > 64)) {
        throw new Error(t("wfe.eventName", { id }));
      }
      const watchesNotes = kind === "file-open" || kind === "file-modify";
      const match = string(data.match);
      if (watchesNotes && !match) {
        throw new Error(t(kind === "file-open" ? "wfe.fileOpenMatch" : "wfe.fileModifyMatch", { id }));
      }
      return {
        id, label, type: "event", event: kind,
        legacyStart: data.type === "start",
        value: data.value,
        workflow: workflowId(data.workflow),
        inputs: parseInputs(data.inputs, id),
        vars: parseInputs(data.vars, id),
        name: kind === "custom" ? name : undefined,
        match: watchesNotes ? match : undefined,
        ...parseEventTiming(kind, data, id),
      };
    }
    case "return":
      return parseReturn(data, id, label);
    case "call": {
      const workflow = workflowId(data.workflow);
      if (!workflow) throw new Error(t("wfe.callNoWorkflow", { id }));
      if (data.with !== undefined && !isRecord(data.with)) throw new Error(t("wfe.withObject", { id }));
      const output = string(data.output);
      if (output !== undefined && !/^[a-z][a-z0-9_-]*$/.test(output)) {
        throw new Error(t("wfe.callOutputInvalid", { id }));
      }
      return {
        id, label, type: data.type, workflow,
        with: isRecord(data.with) ? data.with : undefined, output,
      };
    }
    case "tool": {
      const tool = string(data.tool);
      if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool)) throw new Error(t("wfe.toolInvalid", { id }));
      if (data.args !== undefined && !isRecord(data.args)) throw new Error(t("wfe.argsObject", { id }));
      if (data.paginate !== undefined && !isRecord(data.paginate)) {
        throw new Error(t("wfe.paginateObject", { id }));
      }
      const pagination = isRecord(data.paginate) ? data.paginate : undefined;
      const path = string(pagination?.path);
      if (pagination && !path) throw new Error(t("wfe.paginatePath", { id }));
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
    case "set": {
      const name = string(data.name);
      if (!name || !/^[a-z][a-z0-9_]*$/.test(name) || name.length > 64) {
        throw new Error(t("wfe.setName", { id }));
      }
      if (data.value === undefined) throw new Error(t("wfe.setValue", { id }));
      return { id, label, type: data.type, name, value: data.value };
    }
    case "dataview":
      return { id, label, type: data.type, ...parseDataviewSettings(data, id) };
    case "templater": {
      const template = string(data.template);
      if (!template) throw new Error(t("wfe.templaterTemplateMissing", { id }));
      if (data.open !== undefined && typeof data.open !== "boolean") {
        throw new Error(t("wfe.templaterOpenBoolean", { id }));
      }
      return {
        id, label, type: data.type, template,
        folder: string(data.folder), name: string(data.name),
        open: data.open === true ? true : undefined,
      };
    }
    case "if": {
      return { id, label, type: data.type, ...parseIfSettings(data, id) };
    }
    case "print": {
      const format = option(data.format ?? "auto", formats);
      if (!format) throw new Error(t("wfe.printFormat", { id }));
      const columns: VeColumn[] = [];
      if (data.columns !== undefined && !Array.isArray(data.columns)) {
        throw new Error(t("wfe.columnsList", { id }));
      }
      for (const column of Array.isArray(data.columns) ? data.columns as unknown[] : []) {
        if (!isRecord(column) || typeof column.path !== "string") {
          throw new Error(t("wfe.columnPath", { id }));
        }
        columns.push({ path: column.path, label: string(column.label), format: string(column.format), link: column.link === true });
      }
      const sort = isRecord(data.sort) ? data.sort : undefined;
      const path = string(sort?.path);
      if (data.sort !== undefined && !path) throw new Error(t("wfe.sortPath", { id }));
      const direction = option(sort?.direction ?? "asc", ["asc", "desc"]);
      const as = option(sort?.as ?? "text", ["text", "number", "date"]);
      if (!direction || !as) throw new Error(t("wfe.sortInvalid", { id }));
      return {
        id, label, type: data.type, format, columns, item: string(data.item), link: string(data.link),
        sort: path ? { path, direction, as } : undefined,
      };
    }
    default:
      throw new Error(t("wfe.unknownNodeType", { id }));
  }
}

function parseEventTiming(
  kind: EventKind, data: Record<string, unknown>, id: string,
): Pick<EventNode, "debounce" | "every" | "time" | "days"> {
  if (kind === "file-modify") {
    if (data.debounce === undefined) return { debounce: DEBOUNCE_DEFAULT_MS };
    const debounce = parseDuration(data.debounce, "s");
    if (debounce === undefined || debounce < DEBOUNCE_MIN_MS || debounce > DEBOUNCE_MAX_MS) {
      throw new Error(t("wfe.debounceInvalid", { id }));
    }
    return { debounce };
  }
  if (kind === "interval") {
    const every = parseDuration(data.every, "m");
    if (every === undefined || every < INTERVAL_MIN_MS || every > INTERVAL_MAX_MS) {
      throw new Error(t("wfe.everyInvalid", { id }));
    }
    return { every };
  }
  if (kind === "schedule") {
    const time = parseClockTime(data.time);
    if (!time) throw new Error(t("wfe.timeInvalid", { id }));
    const days = parseWeekdays(data.days);
    if (days === null) throw new Error(t("wfe.daysInvalid", { id }));
    return { time, days };
  }
  return {};
}
