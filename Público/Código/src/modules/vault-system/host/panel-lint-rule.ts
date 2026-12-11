import { Modal, Notice, type App } from "obsidian";
import { t } from "../../../core/i18n";
import {
  isTrustedNotePath,
  type SafeModeSettings,
} from "../../../core/security/policy/safe-mode";
import type { DashboardTarget } from "../model/dashboard";
import type { ProjectVaultSnapshot, ScopeUserRule } from "../model/types";
import { effectiveUserRules } from "../model/user-rules";
import {
  decideLintRun,
  executeResolvedLint,
  resolveLintCommand,
  type ResolvedLintCommand,
} from "../evaluation/lint";
import { defaultLintExec } from "./lint-exec";
import { lintSafeModeBlock } from "../evaluation/lint-bin";
import type { RuleEvalAdapter } from "../evaluation/types";

/** Ruta del subárbol que evalúa las reglas del ámbito abierto. */
export function userRuleScopePath(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): string {
  return target.kind === "project" ? snapshot.root : target.path;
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
    el.textContent =
      lintSafeModeBlock(scopePath) === "root"
        ? t("vs.panel.ruleLintBlockedRoot")
        : t("vs.panel.ruleLintBlockedSafeMode");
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
        : (result.detail ?? t("vs.panel.ruleEvalError"));
  if (result.command) el.setAttribute("title", result.command);
  new Notice(el.textContent);
}
