import { setIcon } from "obsidian";
import { fixedRuleRows } from "../../model/fixed-rules";
import type { ProjectVaultSnapshot } from "../../model/types";
import type { DashboardTarget } from "../../model/dashboard";
import { panelChip } from "./panel-chips";

/** Filas de reglas del sistema: cabecera nombre+valor y porqué debajo (P210/P211). */
export function renderPanelFixedRules(
  contentEl: HTMLElement,
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): void {
  for (const row of fixedRuleRows(snapshot, target)) {
    const item = contentEl.createDiv({ cls: "ve-vault-fixed-row" });
    item.dataset.rule = row.id;

    const head = item.createDiv({ cls: "ve-vault-fixed-head" });
    const icon = head.createSpan({ cls: "ve-vault-fixed-icon" });
    setIcon(icon, "lock");
    head.createSpan({ cls: "ve-vault-fixed-name", text: row.label });

    const valueHost = head.createSpan({ cls: "ve-vault-fixed-value" });
    let chip: HTMLElement;
    if (row.valueKind === "allowed") {
      chip = panelChip(valueHost, row.valueLabel, {
        kind: "access",
        value: "allow",
        icon: "shield-check",
      });
    } else if (row.valueKind === "blocked") {
      chip = panelChip(valueHost, row.valueLabel, {
        kind: "access",
        value: "deny",
        icon: "shield-x",
      });
    } else {
      chip = panelChip(valueHost, row.valueLabel, { kind: "neutral", icon: "lock" });
    }
    if (row.id === "zone-names" || row.id === "project-id") {
      chip.querySelector(".ve-vault-chip-text")?.classList.add("ve-vault-mono");
    }

    item.createDiv({ cls: "ve-vault-fixed-why", text: row.why });
  }
}
