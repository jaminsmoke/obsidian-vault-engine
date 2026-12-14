import { Setting, setIcon } from "obsidian";
import { t } from "../../../../core/i18n";
import { PANEL_CLASS } from "./panel-classes";
import {
  projectVaultIconStatus,
  syncProjectVaultIcons,
} from "../../../../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../../../../main";
import type { ProjectVaultSnapshot } from "../../model/types";
import {
  missingScaffoldFiles,
  planEmptyProjectVault,
} from "../../scaffold/scaffold-plan";
import { scaffoldEmptyProjectVault } from "../scaffold";
import { openDocumentMoves } from "../document-moves-modal";
import { applyProjectVaultHygiene, pendingProjectVaultHygiene } from "../hygiene";
import { ensureHygieneConsent } from "../hygiene-consent";
import { privateIgnore } from "../init-project";
import type { EffectiveUserRule } from "../../model/user-rules";
import {
  userRuleKindLabel,
  userRuleParamsSummary,
} from "../../protocol/user-rules";
import { evaluateUserRuleCached } from "../../evaluation/cached";
import { ruleEvalAdapterForApp } from "../obsidian";
import { panelChip } from "./panel-chips";
import { healthSummary } from "./panel-health-summary";
import { errorText, noticeError } from "../notices";

type HealthItemId = "gitignore" | "hygiene" | "structure" | "icons";

type HealthItem = {
  id: string;
  label: string;
  ok: boolean | null;
  detail: string;
  actionLabel?: string;
  action?: () => Promise<void>;
};

export type PanelHealthOptions = {
  /** Subconjunto de comprobaciones que afectan al nodo abierto. */
  items?: HealthItemId[];
  /** Organizar documentos solo tiene sentido en el Project. */
  organize?: boolean;
  /** Reglas personalizadas efectivas del ámbito (evaluadas en Salud, P207). */
  userRules?: EffectiveUserRule[];
  /** Ruta del subárbol a evaluar para esas reglas. */
  ruleScopePath?: string;
};

async function healthItems(
  plugin: VaultEnginePlugin,
  snapshot: ProjectVaultSnapshot,
  refresh: () => Promise<void>,
  options: PanelHealthOptions = {},
): Promise<HealthItem[]> {
  const adapter = plugin.app.vault.adapter;
  const ruleAdapter = ruleEvalAdapterForApp(plugin.app);
  const privateFolder = snapshot.protocol.zones.private;

  let ignoreOk = false;
  let ignoreDetail: string;
  try {
    const state = await privateIgnore(plugin.app, privateFolder, false);
    ignoreOk = state === "unchanged";
    ignoreDetail = ignoreOk
      ? t("vs.panel.healthOk")
      : t("vs.panel.healthGitignoreMissing", { folder: privateFolder });
  } catch {
    ignoreDetail = t("vs.panel.healthCheckError");
  }

  const hygiene = pendingProjectVaultHygiene(plugin.app);
  const hygieneOk =
    hygiene.filtersAdded.length === 0 && !hygiene.showUnsupportedFiles;

  const plan = planEmptyProjectVault({
    id: snapshot.protocol.id,
    title: snapshot.protocol.title,
  });
  let missing: string[] = [];
  let structureError = false;
  try {
    missing = await missingScaffoldFiles(plan, (path) => adapter.exists(path));
  } catch {
    structureError = true;
  }

  const icons = projectVaultIconStatus(plugin.app, plugin.settings);

  const fixed: HealthItem[] = [
    {
      id: "gitignore",
      label: t("vs.panel.healthGitignore"),
      ok: ignoreOk,
      detail: ignoreDetail,
      actionLabel: t("vs.panel.healthApplyIgnore"),
      action: ignoreOk
        ? undefined
        : async () => {
            await privateIgnore(plugin.app, privateFolder, true);
            await refresh();
          },
    },
    {
      id: "hygiene",
      label: t("vs.panel.healthHygiene"),
      ok: hygieneOk,
      detail: hygieneOk
        ? t("vs.panel.healthOk")
        : t("vs.panel.healthHygienePending"),
      actionLabel: t("vs.panel.healthApplyHygiene"),
      action: hygieneOk
        ? undefined
        : async () => {
            if (!(await ensureHygieneConsent(plugin))) return;
            applyProjectVaultHygiene(plugin.app);
            await refresh();
          },
    },
    {
      id: "structure",
      label: t("vs.panel.healthStructure"),
      ok: structureError ? null : missing.length === 0,
      detail: structureError
        ? t("vs.panel.healthCheckError")
        : missing.length === 0
          ? t("vs.panel.healthOk")
          : t("vs.panel.healthStructureMissing", { count: missing.length }),
      actionLabel: t("vs.panel.healthComplete"),
      action:
        structureError || missing.length === 0
          ? undefined
          : async () => {
              await scaffoldEmptyProjectVault(plugin.app, {
                id: snapshot.protocol.id,
                title: snapshot.protocol.title,
              });
              await refresh();
            },
    },
    {
      id: "icons",
      label: t("vs.panel.healthIcons"),
      ok: icons.applicable ? icons.pending === 0 : null,
      detail: !icons.applicable
        ? t("vs.panel.healthIconsNa")
        : icons.pending === 0
          ? t("vs.panel.healthOk")
          : t("vs.panel.healthIconsPending", { count: icons.pending }),
      actionLabel: t("vs.panel.healthSyncIcons"),
      action:
        !icons.applicable || icons.pending === 0
          ? undefined
          : async () => {
              syncProjectVaultIcons(plugin.app, plugin.settings);
              await refresh();
            },
    },
  ];

  const ruleItems: HealthItem[] = [];
  for (const rule of options.userRules ?? []) {
    // lintClean nunca se auto-ejecuta (P208): solo a demanda desde su fila.
    if (!rule.enabled || rule.kind === "lintClean") continue;
    const label = `${rule.name ?? userRuleKindLabel(rule.kind)} · ${userRuleParamsSummary(rule.kind, rule.params)}`;
    try {
      const result = await evaluateUserRuleCached(ruleAdapter, rule, options.ruleScopePath ?? "");
      const worst = result.offenders[0];
      ruleItems.push({
        id: `rule:${rule.id}`,
        label,
        ok: result.status === "ok" ? true : result.status === "fail" ? false : null,
        detail:
          result.status === "ok"
            ? t("vs.panel.ruleEvalOk", { count: result.scanned })
            : result.status === "fail"
              ? `${worst?.target ? t("vs.panel.ruleLinkFail", { count: result.violationCount }) : rule.kind === "markdownClean" ? t("vs.panel.ruleMarkdownFail", { count: result.violationCount }) : t("vs.panel.ruleEvalFail", { count: result.violationCount })}${worst ? ` — ${worst.detail ?? (worst.target ? t("vs.panel.ruleLinkWorst", { path: worst.path, target: worst.target }) : t("vs.panel.ruleEvalWorst", { path: worst.path, lines: worst.lines }))}` : ""}`
              : t("vs.panel.ruleEvalUnknown", { count: result.scanned }),
      });
    } catch {
      ruleItems.push({
        id: `rule:${rule.id}`,
        label,
        ok: null,
        detail: t("vs.panel.ruleEvalError"),
      });
    }
  }

  return [...fixed, ...ruleItems];
}

/** Palabra del estado: el icono y el color nunca van solos (P201). */
function healthStatusText(ok: boolean | null): string {
  if (ok === true) return t("vs.panel.healthStatusOk");
  if (ok === false) return t("vs.panel.healthStatusPending");
  return t("vs.panel.healthStatusNa");
}

async function runHealth(action: () => Promise<void>): Promise<void> {
  try {
    await action();
  } catch (error) {
    noticeError(error);
  }
}

/** Sección Salud: estado real de gitignore, higiene, estructura e iconos. */
export function renderPanelHealth(
  contentEl: HTMLElement,
  plugin: VaultEnginePlugin,
  snapshot: ProjectVaultSnapshot,
  refresh: () => Promise<void>,
  options: PanelHealthOptions = {},
): void {
  const box = contentEl.createDiv({ cls: "ve-vault-health" });
  box.createEl("p", {
    text: t("vs.panel.healthChecking"),
    cls: PANEL_CLASS.hint,
  });

  void (async () => {
    try {
      const all = await healthItems(plugin, snapshot, refresh, options);
      const wanted = options.items;
      const items = wanted
        ? all.filter(
            (item) =>
              wanted.includes(item.id as HealthItemId) || item.id.startsWith("rule:"),
          )
        : all;
      if (!box.isConnected) return;
      box.empty();
      const summary = healthSummary(items);
      const summaryEl = box.createDiv({ cls: "ve-vault-health-summary" });
      summaryEl.dataset.state = summary.ok === summary.total ? "ok" : "bad";
      setIcon(
        summaryEl.createSpan({ cls: "ve-vault-health-summary-icon" }),
        summary.ok === summary.total ? "heart-pulse" : "alert-triangle",
      );
      summaryEl.createSpan({ text: t("vs.panel.healthSummary", summary) });
      const list = box.createDiv({ cls: "ve-vault-health-list" });
      for (const item of items) {
        const row = list.createDiv({ cls: "ve-vault-health-row" });
        row.dataset.state =
          item.ok === true ? "ok" : item.ok === false ? "bad" : "na";
        const icon = row.createSpan({ cls: "ve-vault-health-icon" });
        setIcon(
          icon,
          item.ok === true
            ? "check-circle"
            : item.ok === false
              ? "alert-triangle"
              : "minus-circle",
        );
        const main = row.createDiv({ cls: "ve-vault-health-main" });
        main.createDiv({ cls: "ve-vault-health-label", text: item.label });
        if (item.ok !== true) {
          main.createDiv({
            cls: "ve-vault-health-detail",
            text: item.detail,
          });
        }
        const statusHost = row.createSpan({ cls: "ve-vault-health-status" });
        panelChip(
          statusHost,
          healthStatusText(item.ok),
          item.ok === true
            ? { kind: "access", value: "allow", icon: "check" }
            : item.ok === false
              ? { kind: "access", value: "deny", icon: "alert-triangle" }
              : { kind: "neutral", icon: "minus-circle" },
        );
        if (item.action && item.actionLabel) {
          const action = item.action;
          const button = row.createEl("button", {
            cls: "ve-vault-health-action",
            text: item.actionLabel,
          });
          button.addEventListener("click", () => {
            void runHealth(action);
          });
        }
      }
      if (options.organize) {
        const tools = box.createDiv({ cls: "ve-vault-health-tools" });
        tools.createDiv({ cls: "ve-vault-health-tools-title", text: t("vs.panel.healthToolsHeading") });
        new Setting(tools)
          .setName(t("vs.panel.healthOrganize"))
          .setDesc(t("vs.panel.healthOrganizeDesc"))
          .addButton((button) =>
            button.setButtonText(t("vs.panel.openNode")).onClick(() => {
              openDocumentMoves(plugin);
            }),
          );
      }
    } catch (error) {
      box.empty();
      box.createEl("p", { text: errorText(error) });
    }
  })();
}
