import { setIcon } from "obsidian";
import { t, type MessageKey } from "../../../core/i18n";
import type { DashboardTarget } from "../model/dashboard";
import type { VaultTreeRole } from "../model/tree";
import type { ProjectVaultSnapshot, ScopeUserRule } from "../model/types";
import {
  ancestorDisabled,
  ancestorParamLimit,
  type EffectiveUserRule,
  type NumericUserRuleParam,
} from "../model/user-rules";
import {
  NUMERIC_RULE_LIMITS,
  addOwnOverride,
  limitWithinAncestor,
  parseTightenValue,
  patchOwnRule,
  patchOwnRuleParams,
  removeOwnRule,
  type NumericRuleLimit,
} from "../model/user-rule-drafts";
import {
  USER_RULE_DEFAULTS,
  isValidScriptName,
  userRuleKindLabel,
  userRuleParamsSummary,
} from "../protocol/user-rules";
import { panelChip } from "./panel-chips";
import { actionButton, numberInput, ruleIcon, textInput } from "./panel-inputs";

/** Contexto compartido por todas las filas de la sección «Reglas». */
export type UserRuleRowContext = {
  snapshot: ProjectVaultSnapshot;
  target: DashboardTarget;
  ownRules: ScopeUserRule[];
  scopeLabel: (role: VaultTreeRole) => string;
  onChange: (rules: ScopeUserRule[]) => void;
  onRunLint?: (ruleId: string) => void;
};

const LIMIT_LABEL: Record<NumericUserRuleParam, MessageKey> = {
  maxLines: "vs.panel.ruleMaxLinesLabel",
  maxWarnings: "vs.panel.ruleMaxWarningsLabel",
  maxConsecutiveBlanks: "vs.panel.ruleMaxBlanksLabel",
};

const TIGHTEN_ICON = "arrow-down-wide-narrow";

/** Una fila de regla efectiva: cabecera, metadatos y controles según su origen. */
export function renderUserRuleRow(
  parent: HTMLElement,
  rule: EffectiveUserRule,
  ctx: UserRuleRowContext,
): void {
  const row = parent.createDiv({ cls: "ve-vault-user-rule-row" });
  row.dataset.ruleId = rule.id;
  renderRuleHead(row, rule, ctx);
  renderRuleMeta(row, rule, ctx);

  const config = row.createDiv({ cls: "ve-vault-rule-config" });
  const actions = row.createDiv({ cls: "ve-vault-rule-actions" });
  if (rule.kind === "lintClean" && rule.enabled) {
    actionButton(actions, "play", t("vs.panel.ruleRunLint"), () => {
      ctx.onRunLint?.(rule.id);
    });
  }

  const blockedByAncestor =
    rule.locked && rule.lockedBy !== undefined && rule.lockedBy !== ctx.target.kind;
  // Bloqueada arriba: solo el nivel que bloqueó puede desbloquear (P210).
  if (blockedByAncestor) return;
  const own = ctx.ownRules.find((candidate) => candidate.id === rule.id);
  if (own) renderOwnRuleControls(config, actions, rule, own, ctx);
  else renderInheritedRuleControls(actions, rule, ctx);
}

function renderRuleHead(row: HTMLElement, rule: EffectiveUserRule, ctx: UserRuleRowContext): void {
  const head = row.createDiv({ cls: "ve-vault-rule-head" });
  ruleIcon(head, "ruler");
  head.createSpan({
    cls: "ve-vault-rule-name",
    text: rule.name ?? userRuleKindLabel(rule.kind),
  });
  const originHost = head.createSpan({ cls: "ve-vault-rule-origin" });
  setIcon(originHost.createSpan(), "corner-up-left");
  originHost.createSpan({
    text:
      rule.origin === ctx.target.kind
        ? t("vs.panel.ruleOriginOwn")
        : t("vs.panel.ruleOriginInherited", { level: ctx.scopeLabel(rule.origin) }),
  });
}

function renderRuleMeta(row: HTMLElement, rule: EffectiveUserRule, ctx: UserRuleRowContext): void {
  const meta = row.createDiv({ cls: "ve-vault-rule-meta" });
  meta.createSpan({ text: userRuleParamsSummary(rule.kind, rule.params) });
  const stateHost = meta.createSpan({ cls: "ve-vault-rule-state-text" });
  stateHost.dataset.state = rule.enabled ? "enabled" : "disabled";
  setIcon(
    stateHost.createSpan({ cls: "ve-vault-rule-state-icon" }),
    rule.enabled ? "check" : "circle-slash",
  );
  stateHost.createSpan({
    text: rule.enabled ? t("vs.panel.ruleActive") : t("vs.panel.ruleDisabled"),
  });
  const status = meta.createSpan({ cls: "ve-vault-rule-status" });
  status.dataset.ruleStatus = rule.id;
  if (rule.locked && rule.lockedBy) {
    panelChip(
      meta.createSpan({ cls: "ve-vault-rule-state" }),
      rule.lockedBy === ctx.target.kind
        ? t("vs.panel.ruleLockedHere")
        : t("vs.panel.ruleLockedAt", { level: ctx.scopeLabel(rule.lockedBy) }),
      { kind: "neutral", icon: "lock" },
    );
  }
}

/** Instancia propia: parámetros editables, apagar/encender, quitar y bloquear. */
function renderOwnRuleControls(
  config: HTMLElement,
  actions: HTMLElement,
  rule: EffectiveUserRule,
  own: ScopeUserRule,
  ctx: UserRuleRowContext,
): void {
  const { snapshot, target, ownRules, onChange } = ctx;
  if (rule.kind === "lintClean") {
    textInput(
      config,
      t("vs.panel.ruleLintScriptLabel"),
      own.params?.script ?? rule.params.script ?? USER_RULE_DEFAULTS.script,
      (value) => {
        const script = value.trim();
        if (!isValidScriptName(script)) return;
        onChange(patchOwnRuleParams(ownRules, rule.id, { script }));
      },
    );
  }
  const limit = NUMERIC_RULE_LIMITS[rule.kind];
  if (limit) {
    const ancestor = ancestorParamLimit(snapshot, target, rule.id, limit.param);
    numberInput(
      rule.kind === "lintClean" ? config : actions,
      t(LIMIT_LABEL[limit.param]),
      own.params?.[limit.param] ?? rule.params[limit.param],
      ancestor,
      (value) => {
        onChange(
          patchOwnRuleParams(ownRules, rule.id, {
            [limit.param]: limitWithinAncestor(limit, ancestor, value),
          }),
        );
      },
    );
  }

  if (own.enabled !== false) {
    actionButton(actions, "power-off", t("vs.panel.ruleDisableHere"), () => {
      onChange(patchOwnRule(ownRules, rule.id, { enabled: false }));
    });
  } else if (!ancestorDisabled(snapshot, target, rule.id)) {
    actionButton(actions, "power", t("vs.panel.ruleEnableHere"), () => {
      onChange(patchOwnRule(ownRules, rule.id, { enabled: true }));
    });
  }
  actionButton(actions, "trash-2", t("vs.panel.ruleRemoveHere"), () => {
    onChange(removeOwnRule(ownRules, rule.id));
  });
  if (own.locked) {
    actionButton(actions, "lock-open", t("vs.panel.ruleUnlockHere"), () => {
      onChange(patchOwnRule(ownRules, rule.id, { locked: false }));
    });
  } else {
    actionButton(actions, "lock", t("vs.panel.ruleLockHere"), () => {
      onChange(patchOwnRule(ownRules, rule.id, { locked: true }));
    });
  }
}

/** Regla heredada: estrechar su límite, apagarla o bloquearla aquí (override). */
function renderInheritedRuleControls(
  actions: HTMLElement,
  rule: EffectiveUserRule,
  ctx: UserRuleRowContext,
): void {
  const { snapshot, target, ownRules, onChange } = ctx;
  const limit = NUMERIC_RULE_LIMITS[rule.kind];
  if (limit) renderTightenControl(actions, rule, limit, ctx);
  if (!ancestorDisabled(snapshot, target, rule.id)) {
    actionButton(actions, "power-off", t("vs.panel.ruleDisableHere"), () => {
      onChange(addOwnOverride(ownRules, { id: rule.id, kind: rule.kind, enabled: false }));
    });
  }
  actionButton(actions, "lock", t("vs.panel.ruleLockHere"), () => {
    onChange(addOwnOverride(ownRules, { id: rule.id, kind: rule.kind, locked: true }));
  });
}

/** Input + botón «Estrechar aquí», habilitado solo con un valor que estreche. */
function renderTightenControl(
  actions: HTMLElement,
  rule: EffectiveUserRule,
  limit: NumericRuleLimit,
  ctx: UserRuleRowContext,
): void {
  const ancestor = ancestorParamLimit(ctx.snapshot, ctx.target, rule.id, limit.param);
  const input = numberInput(
    actions,
    t(LIMIT_LABEL[limit.param]),
    ancestor,
    ancestor,
    () => undefined,
  );
  const button = actionButton(actions, TIGHTEN_ICON, t("vs.panel.ruleTightenHere"), () => {
    const value = parseTightenValue(input.value, limit, ancestor);
    if (value === undefined) return;
    ctx.onChange(
      addOwnOverride(ctx.ownRules, {
        id: rule.id,
        kind: rule.kind,
        params: { [limit.param]: value },
      }),
    );
  });
  const sync = (): void => {
    button.disabled = parseTightenValue(input.value, limit, ancestor) === undefined;
  };
  sync();
  input.addEventListener("input", sync);
}
