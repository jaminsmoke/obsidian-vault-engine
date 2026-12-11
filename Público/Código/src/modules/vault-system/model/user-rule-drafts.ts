import {
  clampMaxConsecutiveBlanks,
  clampMaxLines,
  clampMaxWarnings,
} from "../protocol/user-rules";
import type { NumericUserRuleParam } from "./user-rules";
import type { ScopeUserRule, UserRuleKind, UserRuleParams } from "./types";

/** Límite numérico editable de un tipo de regla (estrechable, nunca afloja). */
export type NumericRuleLimit = {
  param: NumericUserRuleParam;
  /** Valor mínimo aceptado al estrechar desde un nivel inferior. */
  min: number;
  clamp: (value: number) => number;
};

/** Límite numérico de cada tipo de regla que lo tiene (fuente única del panel). */
export const NUMERIC_RULE_LIMITS: Partial<Record<UserRuleKind, NumericRuleLimit>> = {
  maxLinesPerFile: { param: "maxLines", min: 1, clamp: clampMaxLines },
  lintClean: { param: "maxWarnings", min: 0, clamp: clampMaxWarnings },
  markdownClean: { param: "maxConsecutiveBlanks", min: 0, clamp: clampMaxConsecutiveBlanks },
};

/** Sustituye campos de la instancia propia `id` (el resto del borrador intacto). */
export function patchOwnRule(
  rules: readonly ScopeUserRule[],
  id: string,
  patch: Partial<Omit<ScopeUserRule, "id" | "kind">>,
): ScopeUserRule[] {
  return rules.map((rule) => (rule.id === id ? { ...rule, ...patch } : rule));
}

/** Fusiona parámetros en la instancia propia `id`. */
export function patchOwnRuleParams(
  rules: readonly ScopeUserRule[],
  id: string,
  params: UserRuleParams,
): ScopeUserRule[] {
  return rules.map((rule) =>
    rule.id === id ? { ...rule, params: { ...rule.params, ...params } } : rule,
  );
}

/** Quita la instancia propia `id` del borrador. */
export function removeOwnRule(rules: readonly ScopeUserRule[], id: string): ScopeUserRule[] {
  return rules.filter((rule) => rule.id !== id);
}

/** Añade un override propio sobre una regla heredada. */
export function addOwnOverride(
  rules: readonly ScopeUserRule[],
  override: ScopeUserRule,
): ScopeUserRule[] {
  return [...rules, override];
}

/** Recorta `value` a `limit` y a lo heredado: un nivel inferior nunca afloja. */
export function limitWithinAncestor(
  limit: NumericRuleLimit,
  ancestor: number | undefined,
  value: number,
): number {
  const clamped = limit.clamp(value);
  return ancestor === undefined ? clamped : Math.min(clamped, ancestor);
}

/**
 * Valor válido para estrechar una regla heredada desde el texto del input, o
 * `undefined` si no es entero, queda por debajo del mínimo o no estrecha.
 */
export function parseTightenValue(
  raw: string,
  limit: NumericRuleLimit,
  ancestor: number | undefined,
): number | undefined {
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < limit.min) return undefined;
  if (ancestor !== undefined && parsed >= ancestor) return undefined;
  return limit.clamp(parsed);
}
