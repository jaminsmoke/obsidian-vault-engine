import { t } from "../../../../core/i18n";
import { PANEL_CLASS } from "./panel-classes";
import { detailRow } from "./panel-inputs";

export type PanelDetailsOptions = {
  title: string;
  targetKind: "project" | "zone" | "subvault";
  projectId?: string;
  path: string;
  onTitleChange: (value: string) => void;
};

/** Detalles de Zona (P213): solo lectura —nombre fijo, ruta y conteos—. */
function renderPanelZoneDetails(
  contentEl: HTMLElement,
  options: { zoneLabel: string; path: string; visible: number; total: number },
): void {
  detailRow(contentEl, t("vs.panel.zone"), options.zoneLabel, true);
  detailRow(contentEl, t("vs.panel.path"), options.path, true);
  detailRow(contentEl, t("vs.panel.subvaults"), `${options.visible}/${options.total}`, true);
}

/** Despacha por ámbito (P213): Zona solo lectura; Proyecto/SubVault nombre editable. */
export function renderPanelDetailsForNode(
  contentEl: HTMLElement,
  options: PanelDetailsOptions & { zoneLabel?: string; visible?: number; total?: number },
): void {
  if (
    options.targetKind === "zone" &&
    options.zoneLabel !== undefined &&
    options.visible !== undefined &&
    options.total !== undefined
  ) {
    renderPanelZoneDetails(contentEl, {
      zoneLabel: options.zoneLabel,
      path: options.path,
      visible: options.visible,
      total: options.total,
    });
    return;
  }
  renderPanelDetails(contentEl, options);
}

/** Detalles del ámbito (P209/P211): nombre editable + datos fijos en mono. */
function renderPanelDetails(
  contentEl: HTMLElement,
  options: PanelDetailsOptions,
): void {
  const nameRow = contentEl.createDiv({ cls: PANEL_CLASS.detailRow });
  const nameMain = nameRow.createDiv({ cls: "ve-vault-detail-main" });
  nameMain.createSpan({ cls: PANEL_CLASS.detailLabel, text: t("vs.panel.titleField") });
  nameMain.createSpan({
    cls: "ve-vault-detail-desc",
    text: t("vs.panel.titleFieldDesc"),
  });
  const input = nameRow.createEl("input", {
    cls: "ve-vault-rule-input ve-vault-detail-input",
    type: "text",
  });
  input.value = options.title;
  input.setAttribute("aria-label", t("vs.panel.titleField"));
  input.addEventListener("input", () => {
    options.onTitleChange(input.value);
  });

  if (options.targetKind === "project" && options.projectId) {
    detailRow(contentEl, t("vs.fixed.projectId"), options.projectId, true);
  }
  detailRow(contentEl, t("vs.panel.path"), options.path, true);
}
