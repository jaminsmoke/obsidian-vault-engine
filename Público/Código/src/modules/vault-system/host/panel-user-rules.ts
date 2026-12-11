import { setIcon } from "obsidian";
import { t } from "../../../core/i18n";
import type { DashboardTarget } from "../model/dashboard";
import type { VaultTreeRole } from "../model/tree";
import type { ProjectVaultSnapshot, ScopeUserRule } from "../model/types";
import {
  ancestorDisabled,
  ancestorMaxLines,
  effectiveUserRules,
} from "../model/user-rules";
import {
  clampMaxLines,
  tightenMaxLines,
  USER_RULE_CATALOG,
  userRuleKindLabel,
  userRuleParamsSummary,
} from "../protocol/user-rules";
import { panelChip } from "./panel-chips";
import {
  evaluateUserRuleCached,
  type RuleEvalAdapter,
} from "./user-rule-evaluation";

export type PanelUserRulesOptions = {
  snapshot: ProjectVaultSnapshot;
  target: DashboardTarget;
  /** Borrador de instancias del propio ámbito (se guarda con Guardar cambios). */
  ownRules: ScopeUserRule[];
  scopeLabel: (role: VaultTreeRole) => string;
  onChange: (rules: ScopeUserRule[]) => void;
};

function numberInput(
  parent: HTMLElement,
  label: string,
  value: number | undefined,
  max: number | undefined,
  onCommit: (value: number) => void,
): HTMLInputElement {
  const wrap = parent.createSpan({ cls: "ve-vault-rule-number" });
  wrap.createSpan({ cls: "ve-vault-rule-number-label", text: label });
  const input = wrap.createEl("input", {
    cls: "ve-vault-rule-input ve-vault-rule-input-inline",
    type: "number",
  });
  input.value = value === undefined ? "" : String(value);
  if (max !== undefined) input.max = String(max);
  input.setAttribute("aria-label", label);
  input.addEventListener("change", () => {
    const parsed = Number.parseInt(input.value, 10);
    if (Number.isFinite(parsed)) onCommit(parsed);
  });
  return input;
}

function actionButton(
  parent: HTMLElement,
  icon: string,
  label: string,
  onClick: () => void,
): HTMLButtonElement {
  const button = parent.createEl("button", {
    cls: "ve-vault-rule-action-btn",
    type: "button",
  });
  const iconEl = button.createSpan({ cls: "ve-vault-rule-action-icon" });
  setIcon(iconEl, icon);
  button.createSpan({ text: label });
  button.addEventListener("click", onClick);
  return button;
}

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
      text: `${userRuleKindLabel(rule.kind)} · ${userRuleParamsSummary(rule.kind, rule.params)}`,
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
    const actions = row.createDiv({ cls: "ve-vault-rule-actions" });

    if (blockedByAncestor) {
      // Sin acciones: solo el nivel que bloqueó puede desbloquear (P210).
    } else if (own) {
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

  const form = parent.createDiv({ cls: "ve-vault-rule-create" });
  const formTitle = form.createDiv({ cls: "ve-vault-rule-create-title" });
  const formIcon = formTitle.createSpan({ cls: "ve-vault-rule-icon" });
  setIcon(formIcon, "plus");
  formTitle.createSpan({ text: t("vs.panel.ruleAdd") });

  const fields = form.createDiv({ cls: "ve-vault-rule-create-fields" });
  const nameInput = fields.createEl("input", {
    cls: "ve-vault-rule-input",
    type: "text",
    placeholder: t("vs.panel.ruleNamePlaceholder"),
  });
  nameInput.setAttribute("aria-label", t("vs.panel.ruleNamePlaceholder"));
  let newMaxLines = USER_RULE_CATALOG.maxLinesPerFile.defaultParams.maxLines;
  numberInput(fields, t("vs.panel.ruleMaxLinesLabel"), newMaxLines, undefined, (value) => {
    newMaxLines = clampMaxLines(value);
  });

  actionButton(form, "plus", t("vs.panel.ruleAdd"), () => {
    const taken = new Set([...ownRules.map((r) => r.id), ...effective.map((r) => r.id)]);
    let id: string;
    do {
      id = `max-lines-${Math.random().toString(36).slice(2, 8)}`;
    } while (taken.has(id));
    const name = nameInput.value.trim();
    options.onChange([
      ...ownRules,
      {
        id,
        kind: "maxLinesPerFile",
        ...(name ? { name: name.slice(0, 80) } : {}),
        enabled: true,
        params: { maxLines: newMaxLines },
      },
    ]);
  });
}

/** Ruta del subárbol que evalúa las reglas del ámbito abierto. */
export function userRuleScopePath(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): string {
  return target.kind === "project" ? snapshot.root : target.path;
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
            ? `${t("vs.panel.ruleEvalFail", { count: result.violationCount })}${worst ? ` — ${t("vs.panel.ruleEvalWorst", { path: worst.path, lines: worst.lines })}` : ""}`
            : result.status === "unknown"
              ? t("vs.panel.ruleEvalUnknown", { count: result.scanned })
              : t("vs.panel.ruleEvalError");
      if (result.offenders.length > 0) {
        el.setAttribute(
          "title",
          result.offenders.map((o) => `${o.path}: ${o.lines}`).join("\n"),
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
