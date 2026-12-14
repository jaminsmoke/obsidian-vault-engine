import { setIcon } from "obsidian";
import { t } from "../../../../core/i18n";
import type { ScopeUserRule } from "../../model/types";
import type { UserRuleKind } from "../../model/types";
import {
  clampMaxConsecutiveBlanks,
  clampMaxLines,
  clampMaxWarnings,
  isValidScriptName,
  USER_RULE_DEFAULTS,
  USER_RULE_KINDS,
  userRuleKindLabel,
} from "../../protocol/user-rules";
import { PANEL_CLASS } from "./panel-classes";
import { actionButton, labeledField, numberInput, ruleIcon, textInput } from "./panel-inputs";

export type RuleCreateFormOptions = {
  ownRules: ScopeUserRule[];
  effectiveIds: string[];
  openByDefault: boolean;
  onChange: (rules: ScopeUserRule[]) => void;
};

/**
 * Formulario de alta de regla propia (P219): colapsable, con descripción por tipo.
 * P237: título «Nueva regla» (el «+ Añadir regla» queda solo en el botón final),
 * campos etiquetados en rejilla y parámetros del tipo en su propia fila.
 */
export function renderRuleCreateForm(parent: HTMLElement, options: RuleCreateFormOptions): void {
  const { ownRules } = options;
  const form = parent.createDiv({ cls: "ve-vault-rule-create" });
  const formTitle = form.createEl("button", {
    cls: "ve-vault-rule-create-title ve-vault-rule-create-toggle",
    type: "button",
  });
  ruleIcon(formTitle, "list-plus");
  formTitle.createSpan({ text: t("vs.panel.ruleNew") });
  const chevron = formTitle.createSpan({ cls: "ve-vault-rule-create-chevron" });
  setIcon(chevron, "chevron-down");

  const createBody = form.createDiv({ cls: "ve-vault-rule-create-body" });
  const formOpenByDefault = options.openByDefault;
  createBody.hidden = !formOpenByDefault;
  formTitle.setAttribute("aria-expanded", String(formOpenByDefault));
  formTitle.addEventListener("click", () => {
    createBody.hidden = !createBody.hidden;
    formTitle.setAttribute("aria-expanded", String(!createBody.hidden));
  });

  const fields = createBody.createDiv({ cls: "ve-vault-rule-create-fields" });
  const kindSelect = labeledField(fields, t("vs.panel.ruleKindLabel")).createEl("select", {
    cls: "ve-vault-rule-kind-select",
  });
  for (const kind of USER_RULE_KINDS) {
    const option = kindSelect.createEl("option", { text: userRuleKindLabel(kind) });
    option.value = kind;
  }
  kindSelect.setAttribute("aria-label", t("vs.panel.ruleKindLabel"));
  kindSelect.setAttribute("aria-describedby", "ve-vault-rule-kind-desc");
  const nameInput = labeledField(fields, t("vs.panel.ruleNamePlaceholder")).createEl("input", {
    cls: PANEL_CLASS.input,
    type: "text",
  });
  nameInput.setAttribute("aria-label", t("vs.panel.ruleNamePlaceholder"));

  const params = createBody.createDiv({ cls: "ve-vault-rule-create-params" });
  let newMaxLines = USER_RULE_DEFAULTS.maxLines;
  const maxLinesInput = numberInput(
    params,
    t("vs.panel.ruleMaxLinesLabel"),
    newMaxLines,
    undefined,
    (value) => {
      newMaxLines = clampMaxLines(value);
    },
  );

  const lintFields = params.createDiv({ cls: "ve-vault-rule-lint-fields" });
  const scriptInput = textInput(
    lintFields,
    t("vs.panel.ruleLintScriptLabel"),
    USER_RULE_DEFAULTS.script,
  );
  let newMaxWarnings: number = USER_RULE_DEFAULTS.maxWarnings;
  numberInput(
    lintFields,
    t("vs.panel.ruleMaxWarningsLabel"),
    newMaxWarnings,
    undefined,
    (value) => {
      newMaxWarnings = clampMaxWarnings(value);
    },
  );

  const kindDesc = createBody.createDiv({
    cls: "ve-vault-rule-kind-desc",
    attr: { id: "ve-vault-rule-kind-desc" },
  });
  const kindDescIcon = kindDesc.createSpan({ cls: "ve-vault-rule-kind-desc-icon" });
  setIcon(kindDescIcon, "info");
  const kindDescText = kindDesc.createSpan();

  const markdownFields = params.createDiv({ cls: "ve-vault-rule-lint-fields" });
  let newMaxBlanks = USER_RULE_DEFAULTS.maxConsecutiveBlanks;
  numberInput(
    markdownFields,
    t("vs.panel.ruleMaxBlanksLabel"),
    newMaxBlanks,
    undefined,
    (value) => {
      newMaxBlanks = clampMaxConsecutiveBlanks(value);
    },
  );

  const currentKind = (): UserRuleKind => kindSelect.value as UserRuleKind;
  const syncKindFields = (): void => {
    const kind = currentKind();
    maxLinesInput.closest(".ve-vault-rule-number")?.toggleAttribute("hidden", kind !== "maxLinesPerFile");
    lintFields.hidden = kind !== "lintClean";
    markdownFields.hidden = kind !== "markdownClean";
    kindDescText.setText(
      kind === "lintClean"
        ? t("vs.panel.ruleKindDescLintClean")
        : kind === "linkCheck"
          ? t("vs.panel.ruleKindDescLinkCheck")
          : kind === "markdownClean"
            ? t("vs.panel.ruleKindDescMarkdownClean")
            : t("vs.panel.ruleKindDescMaxLines"),
    );
  };
  kindSelect.addEventListener("change", syncKindFields);
  syncKindFields();

  const actions = createBody.createDiv({ cls: "ve-vault-rule-create-actions" });
  const addButton = actionButton(actions, "plus", t("vs.panel.ruleAdd"), () => {
    const kind = currentKind();
    const taken = new Set([...ownRules.map((r) => r.id), ...options.effectiveIds]);
    const prefix =
      kind === "lintClean" ? "lint" : kind === "linkCheck" ? "links" : kind === "markdownClean" ? "markdown" : "max-lines";
    let id: string;
    do {
      id = `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
    } while (taken.has(id));
    const name = nameInput.value.trim();
    const script = scriptInput.value.trim();
    if (kind === "lintClean" && !isValidScriptName(script)) return;
    options.onChange([
      ...ownRules,
      {
        id,
        kind,
        ...(name ? { name: name.slice(0, 80) } : {}),
        enabled: true,
        params:
          kind === "maxLinesPerFile"
            ? { maxLines: newMaxLines }
            : kind === "lintClean"
              ? { script, maxWarnings: newMaxWarnings }
              : kind === "markdownClean"
                ? { maxConsecutiveBlanks: newMaxBlanks }
                : {},
      },
    ]);
  });
  addButton.addClass("mod-cta");
}
