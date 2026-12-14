import { t } from "../../../../core/i18n";
import { effectiveUserRules } from "../../model/user-rules";
import { PANEL_CLASS } from "./panel-classes";
import { renderRuleCreateForm } from "./panel-rule-form";
import { renderUserRuleRow, type UserRuleRowContext } from "./panel-user-rule-row";

export type PanelUserRulesOptions = UserRuleRowContext;

/**
 * Sección «Reglas» (tuyas) del panel (P206): efectivas del ámbito con
 * origen y estado; propias editables y heredadas apagables/estrechables.
 * Los cambios viven en el borrador del modal hasta Guardar cambios.
 * Filas en `panel-user-rule-row`, estado en `panel-user-rule-status` (P232).
 */
export function renderPanelUserRules(
  parent: HTMLElement,
  options: PanelUserRulesOptions,
): void {
  const { snapshot, target, ownRules } = options;
  parent.createEl("p", { cls: PANEL_CLASS.hint, text: t("vs.panel.userRulesIntro") });

  const effective = effectiveUserRules(snapshot, target, ownRules);
  if (effective.length === 0) {
    parent.createEl("p", { cls: PANEL_CLASS.hint, text: t("vs.panel.ruleEmpty") });
  }
  for (const rule of effective) renderUserRuleRow(parent, rule, options);

  renderRuleCreateForm(parent, {
    ownRules,
    effectiveIds: effective.map((rule) => rule.id),
    openByDefault: effective.length === 0,
    onChange: options.onChange,
  });
}
