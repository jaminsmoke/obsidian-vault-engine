import { setIcon } from "obsidian";
import {
  dashboardLabel,
  zoneSubvaultCounts,
  type DashboardTarget,
} from "../model/dashboard";
import { findSubvault, subvaultTypeDisplay } from "../model/tree";
import type { ProjectVaultSnapshot, VaultZone } from "../model/types";
import { panelChip } from "./panel-chips";
import { panelTargetIcon } from "./panel-sections";

/** Contenido navegable: fila clicable completa con icono, chips y chevron (P201). */
export function renderPanelChildren(
  contentEl: HTMLElement,
  snapshot: ProjectVaultSnapshot,
  children: DashboardTarget[],
  zoneDisplay: (zone: VaultZone) => string,
  onNavigate: (target: DashboardTarget) => void,
): void {
  const list = contentEl.createDiv({ cls: "ve-vault-node-list" });
  for (const child of children) {
    const sub =
      child.kind === "subvault" ? findSubvault(child.path, snapshot) : undefined;
    const row = list.createEl("button", {
      cls: "ve-vault-node-row",
      type: "button",
    });
    if (child.kind !== "project") row.setAttribute("title", child.path);
    const icon = row.createSpan({ cls: "ve-vault-node-icon" });
    setIcon(icon, panelTargetIcon(child.kind, sub?.protocol.type));
    const main = row.createDiv({ cls: "ve-vault-node-main" });
    main.createSpan({
      cls: "ve-vault-node-name",
      text: dashboardLabel(snapshot, child),
    });
    const chips = main.createDiv({ cls: "ve-vault-chips ve-vault-node-chips" });
    if (sub) {
      panelChip(chips, subvaultTypeDisplay(sub.protocol.type));
      panelChip(chips, zoneDisplay(sub.protocol.zone), {
        value: sub.protocol.zone,
      });
    } else if (child.kind === "zone") {
      const counts = zoneSubvaultCounts(snapshot, child.zone);
      panelChip(chips, zoneDisplay(child.zone), { value: child.zone });
      panelChip(chips, `${counts.visible}/${counts.total}`, {
        kind: "visibility",
        icon: "eye",
      });
    }
    const chevron = row.createSpan({ cls: "ve-vault-node-chevron" });
    setIcon(chevron, "chevron-right");
    row.addEventListener("click", () => onNavigate(child));
  }
}
