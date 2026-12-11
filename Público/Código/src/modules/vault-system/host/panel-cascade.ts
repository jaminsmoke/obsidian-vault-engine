import { t } from "../../../core/i18n";
import { cascadeRows } from "../model/cascade";
import type { DashboardTarget } from "../model/dashboard";
import type { VaultTreeRole } from "../model/tree";
import type { ProjectVaultSnapshot, PublicAccess } from "../model/types";

/** Tabla campo × Project / Zona / SubVault → efectivo con su fuente (P197). */
export function renderCascadeTable(
  contentEl: HTMLElement,
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  nodeRole: VaultTreeRole,
  displayAccess: (value: PublicAccess | undefined) => string,
  scopeLabel: (role: VaultTreeRole) => string,
): void {
  contentEl.createEl("h3", { text: t("vs.panel.cascade") });
  const table = contentEl.createEl("table", { cls: "ve-vault-cascade" });
  const head = table.createEl("thead").createEl("tr");
  for (const label of [
    "",
    t("vs.panel.scope.project"),
    t("vs.panel.scope.zone"),
    t("vs.panel.scope.subvault"),
    t("vs.panel.cascadeEffective"),
  ]) {
    head.createEl("th", { text: label });
  }

  const body = table.createEl("tbody");
  for (const row of cascadeRows(snapshot, target)) {
    const tr = body.createEl("tr");
    tr.createEl("th", {
      text:
        row.field === "title"
          ? t("vs.panel.titleField")
          : t("vs.panel.publicAccess"),
    });
    const access = row.field === "publicAccess";
    const cell = (value: string | undefined): void => {
      const text =
        value === undefined
          ? "—"
          : access
            ? displayAccess(value as PublicAccess)
            : value;
      tr.createEl("td", { text });
    };
    cell(row.levels.project);
    cell(row.levels.zone);
    cell(row.levels.subvault);

    const effective =
      row.effective === undefined
        ? "—"
        : access
          ? displayAccess(row.effective as PublicAccess)
          : row.effective;
    const source = row.source
      ? row.source === nodeRole
        ? t("vs.panel.sourceOwn")
        : t("vs.panel.sourceInherited", { level: scopeLabel(row.source) })
      : "";
    tr.createEl("td", { text: source ? `${effective} · ${source}` : effective });
  }
}
