import { t } from "../../../core/i18n";

export type PanelDetailsOptions = {
  title: string;
  targetKind: "project" | "zone" | "subvault";
  projectId?: string;
  path: string;
  onTitleChange: (value: string) => void;
};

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
