import { t } from "../../../../core/i18n";
import type { DashboardTarget } from "../../model/dashboard";
import type { ProjectVaultSnapshot, ScopeUserRule } from "../../model/types";
import { effectiveUserRules, type EffectiveUserRule } from "../../model/user-rules";
import { evaluateUserRuleCached } from "../../evaluation/cached";
import type { RuleEvalAdapter, RuleEvaluation, RuleOffender } from "../../evaluation/types";
import { userRuleScopePath } from "./panel-lint-rule";

/** Texto de estado de una regla evaluada (P207). */
function ruleStatusText(rule: EffectiveUserRule, result: RuleEvaluation): string {
  switch (result.status) {
    case "ok":
      return t("vs.panel.ruleEvalOk", { count: result.scanned });
    case "fail":
      if (result.offenders[0]?.target) {
        return t("vs.panel.ruleLinkFail", { count: result.violationCount });
      }
      return rule.kind === "markdownClean"
        ? t("vs.panel.ruleMarkdownFail", { count: result.violationCount })
        : t("vs.panel.ruleEvalFail", { count: result.violationCount });
    case "unknown":
      return t("vs.panel.ruleEvalUnknown", { count: result.scanned });
    default:
      return t("vs.panel.ruleEvalError");
  }
}

function offenderLine(offender: RuleOffender): string {
  if (offender.detail) return `${offender.path} — ${offender.detail}`;
  if (offender.target) return `${offender.path} → ${offender.target}`;
  return `${offender.path}: ${offender.lines}`;
}

/** Estado estático (sin evaluar): apagada o lint a demanda (P208). */
function staticRuleStatus(rule: EffectiveUserRule): { text: string; status: string } | null {
  if (!rule.enabled) return { text: t("vs.panel.ruleEvalOff"), status: "off" };
  // El lint solo se ejecuta a demanda explícita (P208), nunca al abrir.
  if (rule.kind === "lintClean") return { text: t("vs.panel.ruleEvalNotRun"), status: "unknown" };
  return null;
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
  for (const rule of effectiveUserRules(snapshot, target, ownRules)) {
    const el = contentEl.querySelector<HTMLElement>(
      `[data-rule-status="${CSS.escape(rule.id)}"]`,
    );
    if (!el) continue;
    const fixed = staticRuleStatus(rule);
    if (fixed) {
      el.textContent = fixed.text;
      el.dataset.status = fixed.status;
      continue;
    }
    el.textContent = t("vs.panel.ruleEvalChecking");
    delete el.dataset.status;
    try {
      const result = await evaluateUserRuleCached(adapter, rule, scopePath);
      if (!el.isConnected) return;
      el.dataset.status = result.status;
      el.textContent = ruleStatusText(rule, result);
      if (result.offenders.length > 0) {
        el.setAttribute("title", result.offenders.map(offenderLine).join("\n"));
      }
    } catch {
      if (el.isConnected) {
        el.dataset.status = "error";
        el.textContent = t("vs.panel.ruleEvalError");
      }
    }
  }
}
