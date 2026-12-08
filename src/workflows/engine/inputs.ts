import type { StartNode, WorkflowInput } from "../nodes/types";

export type WorkflowInputs = Record<string, string | number | boolean>;

function expected(spec: WorkflowInput): string {
  if (spec.type === "text") return "un texto";
  return spec.type === "number" ? "un número" : "true o false";
}

function check(name: string, spec: WorkflowInput, value: unknown): string | number | boolean {
  if (spec.type === "text") {
    if (typeof value !== "string") throw new Error(`El parámetro \`${name}\` debe ser ${expected(spec)}.`);
    if (spec.options && !spec.options.includes(value)) {
      throw new Error(`El parámetro \`${name}\` debe ser uno de: ${spec.options.join(", ")}.`);
    }
    return value;
  }
  if (spec.type === "number") {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`El parámetro \`${name}\` debe ser ${expected(spec)}.`);
    }
    if (spec.min !== undefined && spec.max !== undefined && (value < spec.min || value > spec.max)) {
      throw new Error(`El parámetro \`${name}\` debe estar entre ${spec.min} y ${spec.max}.`);
    }
    if (spec.min !== undefined && value < spec.min) {
      throw new Error(`El parámetro \`${name}\` debe ser mayor o igual a ${spec.min}.`);
    }
    if (spec.max !== undefined && value > spec.max) {
      throw new Error(`El parámetro \`${name}\` debe ser menor o igual a ${spec.max}.`);
    }
    return value;
  }
  if (typeof value !== "boolean") throw new Error(`El parámetro \`${name}\` debe ser ${expected(spec)}.`);
  return value;
}

export function resolveInputs(start: StartNode, params: Record<string, unknown> = {}): WorkflowInputs {
  const declared = start.inputs ?? {};
  for (const name of Object.keys(params)) {
    if (params[name] === undefined) continue;
    if (!declared[name]) throw new Error(`El workflow no declara el parámetro \`${name}\`.`);
  }
  const inputs: WorkflowInputs = {};
  for (const [name, spec] of Object.entries(declared)) {
    const value = params[name] ?? spec.default;
    if (value === undefined) throw new Error(`Falta el parámetro \`${name}\`.`);
    inputs[name] = check(name, spec, value);
  }
  return inputs;
}

/** Verdadero cuando la ejecución no cambia ningún valor predeterminado. */
export function usesOnlyDefaults(start: StartNode, params: Record<string, unknown> = {}): boolean {
  try {
    const inputs = resolveInputs(start, params);
    return Object.entries(start.inputs ?? {}).every(([name, spec]) => inputs[name] === spec.default);
  } catch {
    return false;
  }
}

/** Clave estable de una ejecución: la misma ruta con los mismos parámetros. */
export function runKey(path: string, params?: Record<string, unknown>): string {
  const entries = Object.entries(params ?? {})
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return entries.length ? `${path}?${JSON.stringify(entries)}` : path;
}
