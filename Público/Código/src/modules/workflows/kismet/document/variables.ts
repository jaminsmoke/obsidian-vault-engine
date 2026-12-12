import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { formatPinType, parsePinType, pinType, type PinType } from "../nodes/pin-types";
import { pinValueMatches } from "../nodes/pin-values";
import type { EventNode, WorkflowInput, WorkflowNode } from "../nodes/types";

/**
 * Variables del workflow (P257): se declaran en el panel Details y se guardan
 * en el propio `.workflow`, en el campo de primer nivel `variables`:
 * `{ "variables": { "total": { "type": "Number", "default": 0 } } }`.
 * Conviven con las `vars` heredadas de los eventos (`event.vars`).
 */
export type WorkflowVariable = { type: PinType; default?: unknown };
export type WorkflowVariables = Readonly<Record<string, WorkflowVariable>>;

/** Variable visible en el workflow: tipo, valor inicial y, si viene de `event.vars`, su spec. */
export type DeclaredVariable = WorkflowVariable & { legacy?: WorkflowInput };

export const VARIABLE_NAME = /^[a-z][a-z0-9_]*$/;

/** Nombre válido de variable: minúsculas, números y guiones bajos (máx. 64). */
export function variableNameProblem(name: string): string | undefined {
  return VARIABLE_NAME.test(name) && name.length <= 64 ? undefined : t("wfe.varName", { name });
}

/** Lee `variables` del documento; lanza con un mensaje claro si algo no encaja. */
export function parseWorkflowVariables(raw: unknown): WorkflowVariables {
  if (raw === undefined) return {};
  if (!isRecord(raw)) throw new Error(t("wfe.varsNotObject"));
  const variables: Record<string, WorkflowVariable> = {};
  for (const [name, spec] of Object.entries(raw)) {
    const problem = variableNameProblem(name);
    if (problem) throw new Error(problem);
    const type = isRecord(spec) ? parsePinType(spec.type) : undefined;
    if (!isRecord(spec) || !type || type.name === "Any") throw new Error(t("wfe.varBadType", { name }));
    if (spec.default !== undefined && !pinValueMatches(type, spec.default)) {
      throw new Error(t("wfe.varBadDefault", { name, type: formatPinType(type) }));
    }
    variables[name] = spec.default === undefined ? { type } : { type, default: spec.default };
  }
  return variables;
}

/** Forma serializable de las variables (orden de inserción). */
export function variablesRecord(variables: WorkflowVariables): Record<string, { type: string; default?: unknown }> {
  return Object.fromEntries(Object.entries(variables).map(([name, variable]) => [
    name, variable.default === undefined
      ? { type: formatPinType(variable.type) }
      : { type: formatPinType(variable.type), default: variable.default },
  ]));
}

/** Tipo de pin equivalente a una `var` heredada del evento. */
export function legacyVariableType(spec: WorkflowInput): PinType {
  return pinType(spec.type === "number" ? "Number" : spec.type === "boolean" ? "Boolean" : "String");
}

function eventsOf(nodes: Iterable<WorkflowNode>, event?: EventNode): EventNode[] {
  if (event) return [event];
  return [...nodes].filter((node): node is EventNode => node.type === "event");
}

/**
 * Variables que ve el workflow: las del documento y las `vars` de los eventos
 * (de `event` si se indica; si no, de todos). Si un nombre está en ambos, manda
 * el evento, que es lo que ya ejecutaba el motor.
 */
export function declaredVariables(
  graph: { nodes: ReadonlyMap<string, WorkflowNode>; variables?: WorkflowVariables }, event?: EventNode,
): Record<string, DeclaredVariable> {
  const declared: Record<string, DeclaredVariable> = { ...graph.variables };
  for (const source of eventsOf(graph.nodes.values(), event)) {
    for (const [name, spec] of Object.entries(source.vars ?? {})) {
      declared[name] = spec.default === undefined
        ? { type: legacyVariableType(spec), legacy: spec }
        : { type: legacyVariableType(spec), default: spec.default, legacy: spec };
    }
  }
  return declared;
}

/** Solo los tipos, para tipar los pines de `Get`/`Set`. */
export function variableTypes(declared: Readonly<Record<string, WorkflowVariable>>): Record<string, PinType> {
  return Object.fromEntries(Object.entries(declared).map(([name, variable]) => [name, variable.type]));
}

/** Fila editable del panel Details: nombre, tipo (`File`, `Array<File>`…) y valor inicial como texto. */
export type VariableRow = { name: string; type: string; fallback: string };

/** Texto del valor inicial: las cadenas tal cual; el resto, en JSON. */
export function variableDefaultText(value: unknown): string {
  if (value === undefined) return "";
  return typeof value === "string" ? value : JSON.stringify(value);
}

function parseDefault(name: string, type: PinType, text: string): unknown {
  const fail = () => new Error(t("wfe.varBadDefault", { name, type: formatPinType(type) }));
  let value: unknown = text;
  if (type.name === "Number") value = text.trim() === "" ? Number.NaN : Number(text);
  else if (type.name === "Boolean") value = text === "true" ? true : text === "false" ? false : undefined;
  else if (type.name === "Array" || type.name === "Object") {
    try {
      value = JSON.parse(text) as unknown;
    } catch {
      throw fail();
    }
  }
  if (!pinValueMatches(type, value)) throw fail();
  return value;
}

export function variableRows(variables: WorkflowVariables): VariableRow[] {
  return Object.entries(variables).map(([name, variable]) => ({
    name, type: formatPinType(variable.type), fallback: variableDefaultText(variable.default),
  }));
}

/**
 * Variables listas para guardar a partir de las filas del panel. Valida
 * nombres (únicos, sin chocar con las `vars` de los eventos), tipos y valores.
 */
export function variablesFromRows(
  rows: readonly VariableRow[], reserved: Iterable<string> = [],
): Record<string, { type: string; default?: unknown }> {
  const taken = new Set(reserved);
  const variables: Record<string, WorkflowVariable> = {};
  for (const row of rows) {
    const name = row.name.trim();
    const problem = variableNameProblem(name);
    if (problem) throw new Error(problem);
    if (name in variables || taken.has(name)) throw new Error(t("wfe.varDuplicated", { name }));
    const type = parsePinType(row.type);
    if (!type || type.name === "Any") throw new Error(t("wfe.varBadType", { name }));
    variables[name] = row.fallback === "" ? { type } : { type, default: parseDefault(name, type, row.fallback) };
  }
  return variablesRecord(variables);
}
