import { optionalLayersForTarget, type RuleLayer } from "../protocol/rules";
import { USER_RULE_CATALOG } from "../protocol/user-rules";
import type { DashboardTarget } from "./dashboard";
import type { VaultTreeRole } from "./tree";
import type {
  ProjectVaultSnapshot,
  ScopeUserRule,
  UserRuleKind,
  UserRuleParams,
} from "./types";

export type EffectiveUserRule = {
  id: string;
  kind: UserRuleKind;
  name?: string;
  enabled: boolean;
  params: Required<UserRuleParams>;
  /** Nivel que define la regla por primera vez. */
  origin: VaultTreeRole;
  enabledSource?: VaultTreeRole;
  paramsSource?: VaultTreeRole;
  /** ¿Hay instancia propia en el nivel abierto (definición u override)? */
  ownDefined: boolean;
  /** Bloqueada por algún nivel (primer `locked: true` de arriba abajo). */
  locked: boolean;
  lockedBy?: VaultTreeRole;
};

function cloneRules(rules: ScopeUserRule[] | undefined): ScopeUserRule[] {
  return rules ? (JSON.parse(JSON.stringify(rules)) as ScopeUserRule[]) : [];
}

/** Reglas del propio ámbito abierto, tal cual están guardadas (copia). */
export function ownScopeUserRules(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): ScopeUserRule[] {
  const layers = optionalLayersForTarget(snapshot, target);
  const own = layers[layers.length - 1];
  return cloneRules(own?.rules.customRules);
}

/** Mínimo heredado de `maxLines` para `id` desde los niveles superiores al abierto. */
export function ancestorMaxLines(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  id: string,
): number | undefined {
  const layers = optionalLayersForTarget(snapshot, target);
  const ancestors = layers.slice(0, -1);
  let min: number | undefined;
  for (const layer of ancestors) {
    const rule = layer.rules.customRules?.find((candidate) => candidate.id === id);
    const maxLines = rule?.params?.maxLines;
    if (maxLines !== undefined) min = min === undefined ? maxLines : Math.min(min, maxLines);
  }
  return min;
}

/** Mínimo heredado de `maxWarnings` para `id` desde los niveles superiores. */
export function ancestorMaxWarnings(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  id: string,
): number | undefined {
  const layers = optionalLayersForTarget(snapshot, target);
  let min: number | undefined;
  for (const layer of layers.slice(0, -1)) {
    const rule = layer.rules.customRules?.find((candidate) => candidate.id === id);
    const value = rule?.params?.maxWarnings;
    if (value !== undefined) min = min === undefined ? value : Math.min(min, value);
  }
  return min;
}

/** Mínimo heredado de `maxConsecutiveBlanks` para `id` desde los niveles superiores. */
export function ancestorMaxConsecutiveBlanks(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  id: string,
): number | undefined {
  const layers = optionalLayersForTarget(snapshot, target);
  let min: number | undefined;
  for (const layer of layers.slice(0, -1)) {
    const rule = layer.rules.customRules?.find((candidate) => candidate.id === id);
    const value = rule?.params?.maxConsecutiveBlanks;
    if (value !== undefined) min = min === undefined ? value : Math.min(min, value);
  }
  return min;
}

/** True si algún nivel superior apagó la regla `id` (abajo ya no se reactiva). */
export function ancestorDisabled(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  id: string,
): boolean {
  const layers = optionalLayersForTarget(snapshot, target);
  return layers
    .slice(0, -1)
    .some((layer) => layer.rules.customRules?.some((rule) => rule.id === id && rule.enabled === false));
}

function layersWithOwnOverride(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  ownOverride: ScopeUserRule[] | undefined,
): RuleLayer[] {
  const layers = optionalLayersForTarget(snapshot, target);
  if (ownOverride === undefined || layers.length === 0) return layers;
  const last = layers[layers.length - 1];
  return [
    ...layers.slice(0, -1),
    { scope: last.scope, rules: { ...last.rules, customRules: ownOverride } },
  ];
}

/**
 * Reglas personalizadas efectivas para el ámbito (P206): se heredan hacia
 * abajo campo a campo (enabled/params ganan en el nivel más específico) y
 * `maxLines` nunca afloja lo heredado (manda el mínimo definido).
 */
export function effectiveUserRules(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  ownOverride?: ScopeUserRule[],
): EffectiveUserRule[] {
  const layers = layersWithOwnOverride(snapshot, target, ownOverride);
  const targetRole = target.kind;
  const ids: string[] = [];
  for (const layer of layers) {
    for (const rule of layer.rules.customRules ?? []) {
      if (!ids.includes(rule.id)) ids.push(rule.id);
    }
  }

  const effective: EffectiveUserRule[] = [];
  for (const id of ids) {
    const instances = layers
      .map((layer) => ({ role: layer.scope, rule: layer.rules.customRules?.find((r) => r.id === id) }))
      .filter((entry) => entry.rule !== undefined);

    const last = instances[instances.length - 1];
    if (!last?.rule) continue;
    const kind = last.rule.kind;
    const matching = instances.filter((entry) => entry.rule?.kind === kind);
    const origin = instances[0]?.role ?? targetRole;

    // Apagar es monótono hacia abajo: un nivel que apaga no se reactiva abajo.
    const disabledEntry = matching.find((entry) => entry.rule?.enabled === false);
    const enabledEntry = disabledEntry
      ?? [...matching].reverse().find((entry) => entry.rule?.enabled !== undefined);
    const enabled = !disabledEntry;

    let maxLines: number | undefined;
    let maxWarnings: number | undefined;
    let maxBlanks: number | undefined;
    let paramsSource: VaultTreeRole | undefined;
    for (const entry of matching) {
      const candidate = entry.rule?.params?.maxLines;
      if (candidate !== undefined && (maxLines === undefined || candidate <= maxLines)) {
        maxLines = candidate;
        paramsSource = entry.role;
      }
      const candidateWarnings = entry.rule?.params?.maxWarnings;
      if (candidateWarnings !== undefined && (maxWarnings === undefined || candidateWarnings <= maxWarnings)) {
        maxWarnings = candidateWarnings;
        paramsSource = entry.role;
      }
      const candidateBlanks = entry.rule?.params?.maxConsecutiveBlanks;
      if (candidateBlanks !== undefined && (maxBlanks === undefined || candidateBlanks <= maxBlanks)) {
        maxBlanks = candidateBlanks;
        paramsSource = entry.role;
      }
    }
    const scriptEntry = [...matching]
      .reverse()
      .find((entry) => entry.rule?.params?.script !== undefined);

    const name = [...matching].reverse().find((entry) => entry.rule?.name)?.rule?.name;
    const lockedEntry = matching.find((entry) => entry.rule?.locked === true);

    effective.push({
      id,
      kind,
      ...(name ? { name } : {}),
      enabled,
      params: {
        maxLines: maxLines ?? USER_RULE_CATALOG.maxLinesPerFile.defaultParams.maxLines ?? 1000,
        script: scriptEntry?.rule?.params?.script ?? USER_RULE_CATALOG.lintClean.defaultParams.script ?? "lint",
        maxWarnings: maxWarnings ?? 0,
        maxConsecutiveBlanks:
          maxBlanks ?? USER_RULE_CATALOG.markdownClean.defaultParams.maxConsecutiveBlanks ?? 2,
      },
      origin,
      ...(enabledEntry ? { enabledSource: enabledEntry.role } : {}),
      ...(paramsSource ? { paramsSource } : {}),
      ownDefined: instances.some((entry) => entry.role === targetRole),
      locked: lockedEntry !== undefined,
      ...(lockedEntry ? { lockedBy: lockedEntry.role } : {}),
    });
  }
  return effective;
}
