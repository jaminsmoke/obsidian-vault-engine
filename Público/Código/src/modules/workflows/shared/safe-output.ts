/**
 * Salida defensiva de Print y Return (P259). Un pin `Any` puede traer
 * cualquier cosa; antes de pintarla se convierte en datos JSON planos:
 * referencias circulares → `[circular]`, profundidad, listas, claves y textos
 * acotados, y lo que no es JSON (BigInt, símbolos, funciones, errores, NaN…)
 * pasa a texto. Lo que ya es JSON dentro de los límites sale igual.
 * El resultado se pinta siempre como texto: nada se interpreta como HTML,
 * Markdown ni comando.
 */
export type SafeOutputLimits = {
  /** Profundidad máxima de objetos y listas anidados. */
  depth: number;
  /** Elementos por lista. */
  items: number;
  /** Claves por objeto. */
  keys: number;
  /** Caracteres por texto. */
  chars: number;
  /** Valores en total (protege de estructuras enormes). */
  total: number;
};

export const safeOutputLimits: SafeOutputLimits = { depth: 12, items: 2000, keys: 500, chars: 20_000, total: 100_000 };

export const CIRCULAR = "[circular]";
const DEEP = "[…]";

type State = { limits: SafeOutputLimits; seen: Set<object>; count: number };

function scalar(value: unknown, limits: SafeOutputLimits): unknown {
  switch (typeof value) {
    case "string":
      return value.length > limits.chars ? `${value.slice(0, limits.chars)}… (+${value.length - limits.chars})` : value;
    case "number":
      return Number.isFinite(value) ? value : String(value);
    case "bigint":
      return `${value.toString()}n`;
    case "symbol":
      return value.toString();
    case "function":
      return `[function ${value.name || "anonymous"}]`;
    default:
      return value;
  }
}

function keyText(key: unknown): string {
  if (typeof key === "string") return key;
  if (typeof key === "number" || typeof key === "boolean" || typeof key === "bigint") return String(key);
  if (typeof key === "symbol") return key.toString();
  return "[object]";
}

function copy(value: unknown, depth: number, state: State): unknown {
  state.count += 1;
  if (typeof value !== "object" || value === null) return scalar(value, state.limits);
  if (state.count > state.limits.total || depth >= state.limits.depth) return DEEP;
  if (state.seen.has(value)) return CIRCULAR;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? "Invalid Date" : value.toISOString();
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof RegExp) return value.toString();
  state.seen.add(value);
  try {
    if (Array.isArray(value) || value instanceof Set) {
      const list: unknown[] = Array.isArray(value) ? value : [...value];
      const out = list.slice(0, state.limits.items).map((item) => copy(item, depth + 1, state));
      if (list.length > state.limits.items) out.push(`… (+${list.length - state.limits.items})`);
      return out;
    }
    const entries: Array<[unknown, unknown]> = value instanceof Map
      ? [...(value as Map<unknown, unknown>).entries()]
      : Object.entries(value);
    const out: Record<string, unknown> = {};
    for (const [key, item] of entries.slice(0, state.limits.keys)) {
      // Igual que JSON: una propiedad `undefined` no aparece.
      if (item === undefined) continue;
      out[keyText(key)] = copy(item, depth + 1, state);
    }
    if (entries.length > state.limits.keys) out["…"] = `+${entries.length - state.limits.keys}`;
    return out;
  } finally {
    state.seen.delete(value);
  }
}

/** Copia segura para pintar; nunca lanza. `undefined` suelto se conserva (se ve «Sin valor»). */
export function safeOutput(value: unknown, limits: SafeOutputLimits = safeOutputLimits): unknown {
  try {
    return copy(value, 0, { limits, seen: new Set(), count: 0 });
  } catch {
    // Getters que lanzan o proxies hostiles: mejor un texto que romper la vista.
    return DEEP;
  }
}
