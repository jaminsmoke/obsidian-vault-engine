import { setIcon } from "obsidian";
import { t } from "../../../core/i18n";
import type { DashboardTarget } from "../model/dashboard";
import type { VaultTreeRole } from "../model/tree";
import type { ProjectVaultSnapshot, ScopeUserRule } from "../model/types";
import {
  ancestorDisabled,
  ancestorMaxConsecutiveBlanks,
  ancestorMaxLines,
  ancestorMaxWarnings,
  effectiveUserRules,
} from "../model/user-rules";
import {
  clampMaxConsecutiveBlanks,
  clampMaxLines,
  clampMaxWarnings,
  tightenMaxLines,
  userRuleKindLabel,
  userRuleParamsSummary,
} from "../protocol/user-rules";
import { panelChip } from "./panel-chips";
import { actionButton, numberInput, renderRuleCreateForm } from "./panel-rule-form";
import { evaluateUserRuleCached } from "../evaluation/cached";
import type { RuleEvalAdapter } from "../evaluation/types";
import { runPanelLintRule, userRuleScopePath } from "./panel-lint-rule";

export { runPanelLintRule, userRuleScopePath };

export type PanelUserRulesOptions = {
  snapshot: ProjectVaultSnapshot;
  target: DashboardTarget;
  /** Borrador de instancias del propio ámbito (se guarda con Guardar cambios). */
  ownRules: ScopeUserRule[];
  scopeLabel: (role: VaultTreeRole) => string;
  onChange: (rules: ScopeUserRule[]) => void;
  /** Ejecuta el lint de una regla a demanda (P208); nunca automático. */
  onRunLint?: (ruleId: string) => void;
};

/**
 * Sección «Reglas» (tuyas) del panel (P206): efectivas del ámbito con
 * origen y estado; propias editables y heredadas apagables/estrechables.
 * Los cambios viven en el borrador del modal hasta Guardar cambios.
 */
export function renderPanelUserRules(
  parent: HTMLElement,
  options: PanelUserRulesOptions,
): void {
  const { snapshot, target, ownRules } = options;
  parent.createEl("p", { cls: "ve-modal-hint", text: t("vs.panel.userRulesIntro") });

  const effective = effectiveUserRules(snapshot, target, ownRules);
  if (effective.length === 0) {
    parent.createEl("p", { cls: "ve-modal-hint", text: t("vs.panel.ruleEmpty") });
  }

  for (const rule of effective) {
    const row = parent.createDiv({ cls: "ve-vault-user-rule-row" });
    row.dataset.ruleId = rule.id;

    const head = row.createDiv({ cls: "ve-vault-rule-head" });
    const icon = head.createSpan({ cls: "ve-vault-rule-icon" });
    setIcon(icon, "ruler");
    head.createSpan({
      cls: "ve-vault-rule-name",
      text: rule.name ?? userRuleKindLabel(rule.kind),
    });
    const originHost = head.createSpan({ cls: "ve-vault-rule-origin" });
    const originIcon = originHost.createSpan();
    setIcon(originIcon, "corner-up-left");
    originHost.createSpan({
      text:
        rule.origin === target.kind
          ? t("vs.panel.ruleOriginOwn")
          : t("vs.panel.ruleOriginInherited", {
              level: options.scopeLabel(rule.origin),
            }),
    });

    const meta = row.createDiv({ cls: "ve-vault-rule-meta" });
    meta.createSpan({
      text: userRuleParamsSummary(rule.kind, rule.params),
    });
    const stateHost = meta.createSpan({ cls: "ve-vault-rule-state-text" });
    stateHost.dataset.state = rule.enabled ? "enabled" : "disabled";
    const stateIcon = stateHost.createSpan({ cls: "ve-vault-rule-state-icon" });
    setIcon(stateIcon, rule.enabled ? "check" : "circle-slash");
    stateHost.createSpan({
      text: rule.enabled ? t("vs.panel.ruleActive") : t("vs.panel.ruleDisabled"),
    });
    const status = meta.createSpan({ cls: "ve-vault-rule-status" });
    status.dataset.ruleStatus = rule.id;
    if (rule.locked && rule.lockedBy) {
      const lockHost = meta.createSpan({ cls: "ve-vault-rule-state" });
      panelChip(
        lockHost,
        rule.lockedBy === target.kind
          ? t("vs.panel.ruleLockedHere")
          : t("vs.panel.ruleLockedAt", { level: options.scopeLabel(rule.lockedBy) }),
        { kind: "neutral", icon: "lock" },
      );
    }

    const blockedByAncestor =
      rule.locked && rule.lockedBy !== undefined && rule.lockedBy !== target.kind;
    const own = ownRules.find((candidate) => candidate.id === rule.id);
    const ancestorMin = ancestorMaxLines(snapshot, target, rule.id);
    const ancestorWarn = ancestorMaxWarnings(snapshot, target, rule.id);
    const config = row.createDiv({ cls: "ve-vault-rule-config" });
    const actions = row.createDiv({ cls: "ve-vault-rule-actions" });

    if (rule.kind === "lintClean" && rule.enabled) {
      actionButton(actions, "play", t("vs.panel.ruleRunLint"), () => {
        options.onRunLint?.(rule.id);
      });
    }

    if (blockedByAncestor) {
      // Sin acciones: solo el nivel que bloqueó puede desbloquear (P210).
    } else if (own) {
      if (rule.kind === "maxLinesPerFile") {
        numberInput(
          actions,
          t("vs.panel.ruleMaxLinesLabel"),
          own.params?.maxLines ?? rule.params.maxLines,
          ancestorMin,
          (value) => {
            options.onChange(
              ownRules.map((candidate) =>
                candidate.id === rule.id
                  ? { ...candidate, params: { maxLines: tightenMaxLines(ancestorMin, value) } }
                  : candidate,
              ),
            );
          },
        );
      }
      if (rule.kind === "lintClean") {
        const scriptWrap = config.createSpan({ cls: "ve-vault-rule-number" });
        scriptWrap.createSpan({
          cls: "ve-vault-rule-number-label",
          text: t("vs.panel.ruleLintScriptLabel"),
        });
        const scriptInput = scriptWrap.createEl("input", {
          cls: "ve-vault-rule-input ve-vault-rule-input-inline",
          type: "text",
        });
        scriptInput.value = own.params?.script ?? rule.params.script ?? "lint";
        scriptInput.setAttribute("aria-label", t("vs.panel.ruleLintScriptLabel"));
        scriptInput.addEventListener("change", () => {
          const script = scriptInput.value.trim();
          if (!/^[a-zA-Z0-9][a-zA-Z0-9:_-]*$/.test(script)) return;
          options.onChange(
            ownRules.map((candidate) =>
              candidate.id === rule.id
                ? { ...candidate, params: { ...candidate.params, script } }
                : candidate,
            ),
          );
        });
        numberInput(
          config,
          t("vs.panel.ruleMaxWarningsLabel"),
          own.params?.maxWarnings ?? rule.params.maxWarnings,
          ancestorWarn,
          (value) => {
            const clamped = clampMaxWarnings(value);
            options.onChange(
              ownRules.map((candidate) =>
                candidate.id === rule.id
                  ? {
                      ...candidate,
                      params: {
                        ...candidate.params,
                        maxWarnings:
                          ancestorWarn === undefined ? clamped : Math.min(clamped, ancestorWarn),
                      },
                    }
                  : candidate,
              ),
            );
          },
        );
      }
      if (rule.kind === "markdownClean") {
        const ancestorBlanks = ancestorMaxConsecutiveBlanks(snapshot, target, rule.id);
        numberInput(
          actions,
          t("vs.panel.ruleMaxBlanksLabel"),
          own.params?.maxConsecutiveBlanks ?? rule.params.maxConsecutiveBlanks,
          ancestorBlanks,
          (value) => {
            const clamped = clampMaxConsecutiveBlanks(value);
            options.onChange(
              ownRules.map((candidate) =>
                candidate.id === rule.id
                  ? {
                      ...candidate,
                      params: {
                        ...candidate.params,
                        maxConsecutiveBlanks:
                          ancestorBlanks === undefined
                            ? clamped
                            : Math.min(clamped, ancestorBlanks),
                      },
                    }
                  : candidate,
              ),
            );
          },
        );
      }
      if (own.enabled === false) {
        if (!ancestorDisabled(snapshot, target, rule.id)) {
          actionButton(actions, "power", t("vs.panel.ruleEnableHere"), () => {
            options.onChange(
              ownRules.map((candidate) =>
                candidate.id === rule.id ? { ...candidate, enabled: true } : candidate,
              ),
            );
          });
        }
      } else {
        actionButton(actions, "power-off", t("vs.panel.ruleDisableHere"), () => {
          options.onChange(
            ownRules.map((candidate) =>
              candidate.id === rule.id ? { ...candidate, enabled: false } : candidate,
            ),
          );
        });
      }
      actionButton(actions, "trash-2", t("vs.panel.ruleRemoveHere"), () => {
        options.onChange(ownRules.filter((candidate) => candidate.id !== rule.id));
      });
      if (own.locked) {
        actionButton(actions, "lock-open", t("vs.panel.ruleUnlockHere"), () => {
          options.onChange(
            ownRules.map((candidate) =>
              candidate.id === rule.id ? { ...candidate, locked: false } : candidate,
            ),
          );
        });
      } else {
        actionButton(actions, "lock", t("vs.panel.ruleLockHere"), () => {
          options.onChange(
            ownRules.map((candidate) =>
              candidate.id === rule.id ? { ...candidate, locked: true } : candidate,
            ),
          );
        });
      }
    } else {
      if (rule.kind === "maxLinesPerFile") {
      const tightenInput = numberInput(
        actions,
        t("vs.panel.ruleMaxLinesLabel"),
        ancestorMin,
        ancestorMin,
        () => undefined,
      );
      const tightenButton = actionButton(actions, "arrow-down-wide-narrow", t("vs.panel.ruleTightenHere"), () => {
        const parsed = Number.parseInt(tightenInput.value, 10);
        if (!Number.isFinite(parsed) || parsed <= 0) return;
        if (ancestorMin !== undefined && parsed >= ancestorMin) return;
        options.onChange([
          ...ownRules,
          { id: rule.id, kind: rule.kind, params: { maxLines: clampMaxLines(parsed) } },
        ]);
      });
      tightenButton.disabled =
        ancestorMin !== undefined &&
        !(Number.parseInt(tightenInput.value, 10) > 0 && Number.parseInt(tightenInput.value, 10) < ancestorMin);
      tightenInput.addEventListener("input", () => {
        const parsed = Number.parseInt(tightenInput.value, 10);
        tightenButton.disabled =
          !Number.isFinite(parsed) ||
          parsed <= 0 ||
          (ancestorMin !== undefined && parsed >= ancestorMin);
      });
      }
      if (rule.kind === "lintClean") {
        const warnInput = numberInput(
          actions,
          t("vs.panel.ruleMaxWarningsLabel"),
          ancestorWarn,
          ancestorWarn,
          () => undefined,
        );
        const warnButton = actionButton(actions, "arrow-down-wide-narrow", t("vs.panel.ruleTightenHere"), () => {
          const parsed = Number.parseInt(warnInput.value, 10);
          if (!Number.isFinite(parsed) || parsed < 0) return;
          if (ancestorWarn !== undefined && parsed >= ancestorWarn) return;
          options.onChange([
            ...ownRules,
            { id: rule.id, kind: rule.kind, params: { maxWarnings: clampMaxWarnings(parsed) } },
          ]);
        });
        warnButton.disabled =
          ancestorWarn !== undefined &&
          !(Number.parseInt(warnInput.value, 10) >= 0 && Number.parseInt(warnInput.value, 10) < ancestorWarn);
        warnInput.addEventListener("input", () => {
          const parsed = Number.parseInt(warnInput.value, 10);
          warnButton.disabled =
            !Number.isFinite(parsed) ||
            parsed < 0 ||
            (ancestorWarn !== undefined && parsed >= ancestorWarn);
        });
      }
      if (rule.kind === "markdownClean") {
        const ancestorBlanks = ancestorMaxConsecutiveBlanks(snapshot, target, rule.id);
        const blanksInput = numberInput(
          actions,
          t("vs.panel.ruleMaxBlanksLabel"),
          ancestorBlanks,
          ancestorBlanks,
          () => undefined,
        );
        const blanksButton = actionButton(actions, "arrow-down-wide-narrow", t("vs.panel.ruleTightenHere"), () => {
          const parsed = Number.parseInt(blanksInput.value, 10);
          if (!Number.isFinite(parsed) || parsed < 0) return;
          if (ancestorBlanks !== undefined && parsed >= ancestorBlanks) return;
          options.onChange([
            ...ownRules,
            { id: rule.id, kind: rule.kind, params: { maxConsecutiveBlanks: clampMaxConsecutiveBlanks(parsed) } },
          ]);
        });
        blanksButton.disabled =
          ancestorBlanks !== undefined &&
          !(Number.parseInt(blanksInput.value, 10) >= 0 && Number.parseInt(blanksInput.value, 10) < ancestorBlanks);
        blanksInput.addEventListener("input", () => {
          const parsed = Number.parseInt(blanksInput.value, 10);
          blanksButton.disabled =
            !Number.isFinite(parsed) ||
            parsed < 0 ||
            (ancestorBlanks !== undefined && parsed >= ancestorBlanks);
        });
      }
      if (!ancestorDisabled(snapshot, target, rule.id)) {
        actionButton(actions, "power-off", t("vs.panel.ruleDisableHere"), () => {
          options.onChange([...ownRules, { id: rule.id, kind: rule.kind, enabled: false }]);
        });
      }
      actionButton(actions, "lock", t("vs.panel.ruleLockHere"), () => {
        options.onChange([...ownRules, { id: rule.id, kind: rule.kind, locked: true }]);
      });
    }
  }

  renderRuleCreateForm(parent, {
    ownRules,
    effectiveIds: effective.map((rule) => rule.id),
    openByDefault: effective.length === 0,
    onChange: options.onChange,
  });
}


/** Pinta el estado de evaluación de cada regla en su fila (P207), sin bloquear. */
export async function refreshPanelRuleStatuses(
  contentEl: HTMLElement,
  adapter: RuleEvalAdapter,
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  ownRules: ScopeUserRule[],
): Promise<void> {
  const scopePath = userRuleScopePath(snapshot, target);
  const rules = effectiveUserRules(snapshot, target, ownRules);
  for (const rule of rules) {
    const el = contentEl.querySelector<HTMLElement>(
      `[data-rule-status="${CSS.escape(rule.id)}"]`,
    );
    if (!el) continue;
    if (!rule.enabled) {
      el.textContent = t("vs.panel.ruleEvalOff");
      el.dataset.status = "off";
      continue;
    }
    if (rule.kind === "lintClean") {
      // El lint solo se ejecuta a demanda explícita (P208), nunca al abrir.
      el.textContent = t("vs.panel.ruleEvalNotRun");
      el.dataset.status = "unknown";
      continue;
    }
    el.textContent = t("vs.panel.ruleEvalChecking");
    delete el.dataset.status;
    try {
      const result = await evaluateUserRuleCached(adapter, rule, scopePath);
      if (!el.isConnected) return;
      el.dataset.status = result.status;
      const worst = result.offenders[0];
      el.textContent =
        result.status === "ok"
          ? t("vs.panel.ruleEvalOk", { count: result.scanned })
          : result.status === "fail"
            ? worst?.target
              ? t("vs.panel.ruleLinkFail", { count: result.violationCount })
              : rule.kind === "markdownClean"
                ? t("vs.panel.ruleMarkdownFail", { count: result.violationCount })
                : t("vs.panel.ruleEvalFail", { count: result.violationCount })
            : result.status === "unknown"
              ? t("vs.panel.ruleEvalUnknown", { count: result.scanned })
              : t("vs.panel.ruleEvalError");
      if (result.offenders.length > 0) {
        el.setAttribute(
          "title",
          result.offenders
            .map((o) =>
              o.detail
                ? `${o.path} — ${o.detail}`
                : o.target
                  ? `${o.path} → ${o.target}`
                  : `${o.path}: ${o.lines}`,
            )
            .join("\n"),
        );
      }
    } catch {
      if (el.isConnected) {
        el.dataset.status = "error";
        el.textContent = t("vs.panel.ruleEvalError");
      }
    }
  }
}

