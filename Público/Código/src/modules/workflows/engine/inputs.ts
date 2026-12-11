import { t } from "../../../core/i18n";
import type { EventNode, WorkflowInput } from "../kismet/nodes/types";

export type WorkflowInputs = Record<string, string | number | boolean>;
export type WorkflowVars = Record<string, unknown>;

function expected(spec: WorkflowInput): string {
  if (spec.type === "text") return t("wfe.typeText");
  return spec.type === "number" ? t("wfe.typeNumber") : t("wfe.typeBoolean");
}

function check(name: string, spec: WorkflowInput, value: unknown): string | number | boolean {
  if (spec.type === "text") {
    if (typeof value !== "string") throw new Error(t("wfe.paramType", { name, expected: expected(spec) }));
    if (spec.options && !spec.options.includes(value)) {
      throw new Error(t("wfe.paramOneOf", { name, options: spec.options.join(", ") }));
    }
    return value;
  }
  if (spec.type === "number") {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(t("wfe.paramType", { name, expected: expected(spec) }));
    }
    if (spec.min !== undefined && spec.max !== undefined && (value < spec.min || value > spec.max)) {
      throw new Error(t("wfe.paramBetween", { name, min: spec.min, max: spec.max }));
    }
    if (spec.min !== undefined && value < spec.min) {
      throw new Error(t("wfe.paramMin", { name, min: spec.min }));
    }
    if (spec.max !== undefined && value > spec.max) {
      throw new Error(t("wfe.paramMax", { name, max: spec.max }));
    }
    return value;
  }
  if (typeof value !== "boolean") throw new Error(t("wfe.paramType", { name, expected: expected(spec) }));
  return value;
}

export function resolveWorkflowInput(name: string, spec: WorkflowInput, value: unknown): string | number | boolean {
  const resolved = value ?? spec.default;
  if (resolved === undefined) throw new Error(t("wfe.paramMissing", { name }));
  return check(name, spec, resolved);
}

/** Valida un valor contra la declaración sin aplicar el valor predeterminado. */
export function validateWorkflowInput(
  name: string, spec: WorkflowInput, value: unknown,
): string | number | boolean {
  return check(name, spec, value);
}

export function resolveInputs(event: EventNode, params: Record<string, unknown> = {}): WorkflowInputs {
  const declared = event.inputs ?? {};
  for (const name of Object.keys(params)) {
    if (params[name] === undefined) continue;
    if (!declared[name]) throw new Error(t("wfe.paramUndeclared", { name }));
  }
  const inputs: WorkflowInputs = {};
  for (const [name, spec] of Object.entries(declared)) {
    inputs[name] = resolveWorkflowInput(name, spec, params[name]);
  }
  return inputs;
}

/** Verdadero cuando la ejecución no cambia ningún valor predeterminado. */
export function usesOnlyDefaults(event: EventNode, params: Record<string, unknown> = {}): boolean {
  try {
    const inputs = resolveInputs(event, params);
    return Object.entries(event.inputs ?? {}).every(([name, spec]) => inputs[name] === spec.default);
  } catch {
    return false;
  }
}

/** Clave estable de una ejecución, incluida la nota que aporta el contexto. */
export function runKey(
  path: string,
  event?: string,
  params?: Record<string, unknown>,
  origin?: string,
): string {
  const entries = Object.entries(params ?? {})
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return JSON.stringify([path, event, origin ?? path, entries]);
}
