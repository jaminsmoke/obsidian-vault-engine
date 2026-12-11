import { setIcon } from "obsidian";
import { fixedRuleRows } from "../model/fixed-rules";
import type { ProjectVaultSnapshot } from "../model/types";
import type { DashboardTarget } from "../model/dashboard";
import { panelChip } from "./panel-chips";

/** Filas de reglas fijas del protocolo: candado, nombre, valor y porqué (P205). */
export function renderPanelFixedRules(
  contentEl: HTMLElement,
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): void {
  for (const row of fixedRuleRows(snapshot, target)) {
    const item = contentEl.createDiv({ cls: "ve-vault-fixed-row" });
    item.dataset.rule = row.id;

    const icon = item.createSpan({ cls: "ve-vault-fixed-icon" });
    setIcon(icon, "lock");

    const main = item.createDiv({ cls: "ve-vault-fixed-main" });
    main.createSpan({ cls: "ve-vault-fixed-name", text: row.label });
    main.createSpan({ cls: "ve-vault-fixed-why", text: row.why });

    const valueHost = item.createSpan({ cls: "ve-vault-fixed-value" });
    if (row.valueKind === "allowed") {
      panelChip(valueHost, row.valueLabel, {
        kind: "access",
        value: "allow",
        icon: "shield-check",
      });
    } else if (row.valueKind === "blocked") {
      panelChip(valueHost, row.valueLabel, {
        kind: "access",
        value: "deny",
        icon: "shield-x",
      });
    } else {
      panelChip(valueHost, row.valueLabel, { kind: "neutral", icon: "lock" });
    }
  }
}
