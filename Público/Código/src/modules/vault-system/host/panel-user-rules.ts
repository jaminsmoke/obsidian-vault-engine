import { Modal, Notice, setIcon, type App } from "obsidian";
import { t } from "../../../core/i18n";
import {
  isTrustedNotePath,
  type SafeModeSettings,
} from "../../../core/security/policy/safe-mode";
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
  USER_RULE_CATALOG,
  USER_RULE_KINDS,
  userRuleKindLabel,
  userRuleParamsSummary,
} from "../protocol/user-rules";
import type { UserRuleKind } from "../model/types";
import { panelChip } from "./panel-chips";
import {
  decideLintRun,
  defaultLintExec,
  evaluateUserRuleCached,
  executeResolvedLint,
  resolveLintCommand,
  type ResolvedLintCommand,
  type RuleEvalAdapter,
} from "./user-rule-evaluation";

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
        const scriptWrap = actions.createSpan({ cls: "ve-vault-rule-number" });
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
          actions,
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

  const form = parent.createDiv({ cls: "ve-vault-rule-create" });
  const formTitle = form.createEl("button", {
    cls: "ve-vault-rule-create-title ve-vault-rule-create-toggle",
    type: "button",
  });
  const formIcon = formTitle.createSpan({ cls: "ve-vault-rule-icon" });
  setIcon(formIcon, "plus");
  formTitle.createSpan({ text: t("vs.panel.ruleAdd") });
  const chevron = formTitle.createSpan({ cls: "ve-vault-rule-create-chevron" });
  setIcon(chevron, "chevron-down");

  const createBody = form.createDiv({ cls: "ve-vault-rule-create-body" });
  const formOpenByDefault = effective.length === 0;
  createBody.hidden = !formOpenByDefault;
  formTitle.setAttribute("aria-expanded", String(formOpenByDefault));
  formTitle.addEventListener("click", () => {
    createBody.hidden = !createBody.hidden;
    formTitle.setAttribute("aria-expanded", String(!createBody.hidden));
  });

  const fields = createBody.createDiv({ cls: "ve-vault-rule-create-fields" });
  const kindSelect = fields.createEl("select", { cls: "ve-vault-rule-kind-select" });
  for (const kind of USER_RULE_KINDS) {
    const option = kindSelect.createEl("option", { text: userRuleKindLabel(kind) });
    option.value = kind;
  }
  kindSelect.setAttribute("aria-label", t("vs.panel.ruleKindLabel"));
  kindSelect.setAttribute("aria-describedby", "ve-vault-rule-kind-desc");
  const nameInput = fields.createEl("input", {
    cls: "ve-vault-rule-input",
    type: "text",
    placeholder: t("vs.panel.ruleNamePlaceholder"),
  });
  nameInput.setAttribute("aria-label", t("vs.panel.ruleNamePlaceholder"));

  let newMaxLines = USER_RULE_CATALOG.maxLinesPerFile.defaultParams.maxLines ?? 1000;
  const maxLinesInput = numberInput(
    fields,
    t("vs.panel.ruleMaxLinesLabel"),
    newMaxLines,
    undefined,
    (value) => {
      newMaxLines = clampMaxLines(value);
    },
  );

  const lintFields = fields.createDiv({ cls: "ve-vault-rule-lint-fields" });
  const scriptWrap = lintFields.createSpan({ cls: "ve-vault-rule-number" });
  scriptWrap.createSpan({
    cls: "ve-vault-rule-number-label",
    text: t("vs.panel.ruleLintScriptLabel"),
  });
  const scriptInput = scriptWrap.createEl("input", {
    cls: "ve-vault-rule-input ve-vault-rule-input-inline",
    type: "text",
  });
  scriptInput.value = USER_RULE_CATALOG.lintClean.defaultParams.script ?? "lint";
  scriptInput.setAttribute("aria-label", t("vs.panel.ruleLintScriptLabel"));
  let newMaxWarnings = 0;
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

  const markdownFields = fields.createDiv({ cls: "ve-vault-rule-lint-fields" });
  let newMaxBlanks = USER_RULE_CATALOG.markdownClean.defaultParams.maxConsecutiveBlanks ?? 2;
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

  actionButton(createBody, "plus", t("vs.panel.ruleAdd"), () => {
    const kind = currentKind();
    const taken = new Set([...ownRules.map((r) => r.id), ...effective.map((r) => r.id)]);
    const prefix =
      kind === "lintClean" ? "lint" : kind === "linkCheck" ? "links" : kind === "markdownClean" ? "markdown" : "max-lines";
    let id: string;
    do {
      id = `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
    } while (taken.has(id));
    const name = nameInput.value.trim();
    const script = scriptInput.value.trim();
    if (kind === "lintClean" && !/^[a-zA-Z0-9][a-zA-Z0-9:_-]*$/.test(script)) return;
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

class LintConfirmModal extends Modal {
  private done = false;
  private rememberInput: HTMLInputElement | null = null;

  constructor(
    app: App,
    private readonly resolved: ResolvedLintCommand,
    private readonly onDone: (result: { confirmed: boolean; remember: boolean }) => void,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    this.titleEl.setText(t("vs.panel.ruleLintConfirmTitle"));

    const row = (label: string, value: string, mono = false): void => {
      const line = contentEl.createDiv({ cls: "ve-vault-detail-row" });
      line.createSpan({ cls: "ve-vault-detail-label", text: label });
      line.createSpan({
        cls: mono ? "ve-vault-detail-value ve-vault-mono" : "ve-vault-detail-value",
        text: value,
      });
    };
    row(
      t("vs.panel.ruleLintConfirmFolder"),
      this.resolved.scopePath || "/",
      true,
    );
    row(t("vs.panel.ruleLintConfirmCommand"), this.resolved.command, true);
    row(t("vs.panel.ruleLintConfirmScript"), this.resolved.scriptText, true);

    if (this.resolved.scopePath) {
      const label = contentEl.createEl("label", { cls: "ve-vault-lint-remember" });
      this.rememberInput = label.createEl("input", { type: "checkbox" });
      label.createSpan({ text: t("vs.panel.ruleLintRemember") });
    }

    const actions = contentEl.createDiv({ cls: "ve-vault-footer-actions" });
    actions.createEl("button", { text: t("common.cancel") }).addEventListener("click", () => {
      this.finish(false);
    });
    actions
      .createEl("button", { text: t("vs.panel.ruleRunLint"), cls: "mod-cta" })
      .addEventListener("click", () => {
        this.finish(true);
      });
  }

  private finish(confirmed: boolean): void {
    if (this.done) return;
    this.done = true;
    this.onDone({ confirmed, remember: this.rememberInput?.checked ?? false });
    this.close();
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.done) {
      this.done = true;
      this.onDone({ confirmed: false, remember: false });
    }
  }
}

function showLintConfirmModal(
  app: App,
  resolved: ResolvedLintCommand,
): Promise<{ confirmed: boolean; remember: boolean }> {
  return new Promise((resolve) => {
    new LintConfirmModal(app, resolved, resolve).open();
  });
}

/**
 * Ejecuta el lint de una regla a demanda (P208/P216): resuelve el comando
 * sin ejecutarlo, aplica modo seguro/confianza y confirma mostrando el
 * comando exacto salvo carpeta confiable o recordada.
 */
export async function runPanelLintRule(
  contentEl: HTMLElement,
  adapter: RuleEvalAdapter & { getBasePath?: () => string },
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  ownRules: ScopeUserRule[],
  ruleId: string,
  app: App,
  settings: Pick<SafeModeSettings, "modoSeguro" | "carpetasConfiables">,
  onRememberFolder: (folder: string) => Promise<void>,
): Promise<void> {
  const rule = effectiveUserRules(snapshot, target, ownRules).find(
    (candidate) => candidate.id === ruleId && candidate.kind === "lintClean" && candidate.enabled,
  );
  const el = contentEl.querySelector<HTMLElement>(
    `[data-rule-status="${CSS.escape(ruleId)}"]`,
  );
  if (!rule || !el) return;
  const script = rule.params.script ?? "lint";
  const scopePath = userRuleScopePath(snapshot, target);
  const basePath = typeof adapter.getBasePath === "function" ? adapter.getBasePath() : "";

  const resolved = await resolveLintCommand(adapter, basePath, scopePath, script);
  if (!el.isConnected) return;
  if (!resolved) {
    el.dataset.status = "unknown";
    el.textContent = t("vs.panel.ruleEvalLintNoScript", { script });
    return;
  }

  const trusted = isTrustedNotePath(scopePath ? `${scopePath}/package.json` : "package.json", {
    modoSeguro: true,
    carpetasConfiables: settings.carpetasConfiables,
  });
  const remembered = scopePath !== "" && trusted;
  const decision = decideLintRun({ modoSeguro: settings.modoSeguro, trusted, remembered });

  if (decision === "blocked-safe-mode") {
    el.dataset.status = "unknown";
    el.textContent = t("vs.panel.ruleLintBlockedSafeMode");
    new Notice(el.textContent);
    return;
  }

  if (decision === "confirm") {
    const answer = await showLintConfirmModal(app, resolved);
    if (!el.isConnected) return;
    if (!answer.confirmed) {
      el.dataset.status = "unknown";
      el.textContent = t("vs.panel.ruleEvalNotRun");
      return;
    }
    if (answer.remember && scopePath) {
      await onRememberFolder(scopePath);
    }
  }

  el.textContent = t("vs.panel.ruleEvalChecking");
  delete el.dataset.status;
  const result = await executeResolvedLint(
    defaultLintExec,
    resolved,
    rule.params.maxWarnings ?? 0,
  );
  if (!el.isConnected) return;
  el.dataset.status = result.status;
  el.textContent =
    result.status === "ok"
      ? t("vs.panel.ruleEvalLintOk")
      : result.status === "fail"
        ? t("vs.panel.ruleEvalLintFail", {
            errors: result.errors ?? 0,
            warnings: result.warnings ?? 0,
          })
        : t("vs.panel.ruleEvalError");
  if (result.command) el.setAttribute("title", result.command);
  new Notice(el.textContent);
}
