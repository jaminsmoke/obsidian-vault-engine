import { isRecord } from "../../../core/data/guards";
import { t } from "../../../core/i18n";
import type { ScopeUserRule, UserRuleKind, UserRuleParams } from "../model/types";

/** Catálogo cerrado de reglas personalizadas (P206): un tipo solo entra con su evaluador (P207). */
export type UserRuleCatalogEntry = {
  kind: UserRuleKind;
  defaultParams: Required<UserRuleParams>;
};

export const USER_RULE_CATALOG: Record<UserRuleKind, UserRuleCatalogEntry> = {
  maxLinesPerFile: {
    kind: "maxLinesPerFile",
    defaultParams: { maxLines: 1000 },
  },
};

export const USER_RULE_KINDS = Object.keys(USER_RULE_CATALOG) as UserRuleKind[];

/** Tope y suelo sanos para `maxLines` al parsear o editar. */
export const MAX_LINES_MIN = 1;
export const MAX_LINES_MAX = 1_000_000;

export function clampMaxLines(value: number): number {
  return Math.min(MAX_LINES_MAX, Math.max(MAX_LINES_MIN, Math.floor(value)));
}

/** Estrecha `value` contra lo heredado: un nivel inferior nunca afloja. */
export function tightenMaxLines(ancestorMin: number | undefined, value: number): number {
  const clamped = clampMaxLines(value);
  return ancestorMin === undefined ? clamped : Math.min(clamped, ancestorMin);
}

function parseUserRuleParams(raw: unknown): UserRuleParams | undefined {
  if (!isRecord(raw)) return undefined;
  const out: UserRuleParams = {};
  if (typeof raw.maxLines === "number" && Number.isFinite(raw.maxLines)) {
    out.maxLines = clampMaxLines(raw.maxLines);
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/** Parsea una regla de ámbito tolerante: id/kind desconocidos la descartan. */
export function parseScopeUserRule(raw: unknown): ScopeUserRule | undefined {
  if (!isRecord(raw)) return undefined;
  const id = typeof raw.id === "string" ? raw.id.trim() : "";
  if (!id || id.length > 64 || !/^[a-z0-9][a-z0-9-_]*$/i.test(id)) return undefined;
  const kind = raw.kind;
  if (typeof kind !== "string" || !(kind in USER_RULE_CATALOG)) return undefined;

  const rule: ScopeUserRule = { id, kind: kind as UserRuleKind };
  if (typeof raw.name === "string" && raw.name.trim()) {
    rule.name = raw.name.trim().slice(0, 80);
  }
  if (typeof raw.enabled === "boolean") rule.enabled = raw.enabled;
  if (typeof raw.locked === "boolean") rule.locked = raw.locked;
  const params = parseUserRuleParams(raw.params);
  if (params) rule.params = params;
  return rule;
}

/** Parsea la lista de un ámbito; ante ids repetidos manda la última. */
export function parseScopeUserRules(raw: unknown): ScopeUserRule[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const byId = new Map<string, ScopeUserRule>();
  for (const item of raw) {
    const parsed = parseScopeUserRule(item);
    if (parsed) byId.set(parsed.id, parsed);
  }
  const rules = [...byId.values()];
  return rules.length > 0 ? rules : undefined;
}

/** Resumen corto de parámetros para el panel (P206). */
export function userRuleParamsSummary(kind: UserRuleKind, params: UserRuleParams): string {
  if (kind === "maxLinesPerFile") {
    const maxLines = params.maxLines ?? USER_RULE_CATALOG.maxLinesPerFile.defaultParams.maxLines;
    return t("vs.panel.ruleMaxLinesSummary", { count: maxLines });
  }
  return "";
}

/** Etiqueta del tipo para el panel (P206). */
export function userRuleKindLabel(kind: UserRuleKind): string {
  return t("vs.panel.ruleKindMaxLines");
}
