import { t } from "../../../core/i18n";

export type PanelDetailsOptions = {
  title: string;
  targetKind: "project" | "zone" | "subvault";
  projectId?: string;
  path: string;
  onTitleChange: (value: string) => void;
};

/** Detalles de Zona (P213): solo lectura —nombre fijo, ruta y conteos—. */
export function renderPanelZoneDetails(
  contentEl: HTMLElement,
  options: { zoneLabel: string; path: string; visible: number; total: number },
): void {
  const row = (label: string, value: string): void => {
    const line = contentEl.createDiv({ cls: "ve-vault-detail-row" });
    line.createSpan({ cls: "ve-vault-detail-label", text: label });
    line.createSpan({ cls: "ve-vault-detail-value ve-vault-mono", text: value });
  };
  row(t("vs.panel.zone"), options.zoneLabel);
  row(t("vs.panel.path"), options.path);
  row(t("vs.panel.subvaults"), `${options.visible}/${options.total}`);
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
export function renderPanelDetails(
  contentEl: HTMLElement,
  options: PanelDetailsOptions,
): void {
  const nameRow = contentEl.createDiv({ cls: "ve-vault-detail-row" });
  const nameMain = nameRow.createDiv({ cls: "ve-vault-detail-main" });
  nameMain.createSpan({ cls: "ve-vault-detail-label", text: t("vs.panel.titleField") });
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

  const metaRow = (label: string, value: string): void => {
    const row = contentEl.createDiv({ cls: "ve-vault-detail-row" });
    row.createSpan({ cls: "ve-vault-detail-label", text: label });
    row.createSpan({ cls: "ve-vault-detail-value ve-vault-mono", text: value });
  };
  if (options.targetKind === "project" && options.projectId) {
    metaRow(t("vs.fixed.projectId"), options.projectId);
  }
  metaRow(t("vs.panel.path"), options.path);
}
