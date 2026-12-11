import { Modal, Setting, type App } from "obsidian";
import { t } from "../../../../core/i18n";
import { noticeError } from "../../../../core/runtime/notice";
import type { VaultZone } from "../../../vault-system";
import { resolveLogicalFolder, workpageFileFromTitle } from "../validation";

/** Modal «Crear work page»: título, zona y carpeta bajo Lógica. */
export class CreateWorkpageModal extends Modal {
  private titleValue = "";
  private folderValue = "";
  private zone: VaultZone = "public";
  private busy = false;
  private targetEl: HTMLElement | undefined;
  private readonly initialFolder: string;

  constructor(
    app: App,
    private readonly initial: { zone: VaultZone; folder: string },
    private readonly onCreate: (opts: {
      title: string;
      zone: VaultZone;
      folder: string;
    }) => Promise<void>,
  ) {
    super(app);
    this.zone = initial.zone;
    this.folderValue = initial.folder;
    this.initialFolder = initial.folder;
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("ws.createWorkpageTitle") });
    contentEl.createEl("p", { text: t("ws.workpageHint"), cls: "ve-modal-hint" });

    new Setting(contentEl)
      .setName(t("ws.name"))
      .addText((text) => {
        text.setPlaceholder(t("ws.workpagePlaceholder"));
        text.onChange((value) => {
          this.titleValue = value;
          this.updateTargetPreview();
        });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });

    new Setting(contentEl)
      .setName(t("ws.zone"))
      .addDropdown((drop) => {
        drop.addOption("public", t("ws.zonePublic"));
        drop.addOption("private", t("ws.zonePrivate"));
        drop.setValue(this.zone);
        drop.onChange((value) => {
          this.zone = value === "private" ? "private" : "public";
          this.updateTargetPreview();
        });
      });

    let folderInput: { setValue(value: string): unknown } | null = null;
    new Setting(contentEl)
      .setName(t("ws.folderOptional"))
      .setDesc(
        this.initialFolder
          ? `${t("ws.folderOptionalDesc")} ${t("ws.folderFromActive")}`
          : t("ws.folderOptionalDesc"),
      )
      .addText((text) => {
        folderInput = text;
        text.setValue(this.folderValue);
        text.setPlaceholder("GitHub");
        text.onChange((value) => {
          this.folderValue = value;
          this.updateTargetPreview();
        });
      })
      .addExtraButton((button) => {
        button.setIcon("x").setTooltip(t("ws.clearFolder")).onClick(() => {
          this.folderValue = "";
          folderInput?.setValue("");
          this.updateTargetPreview();
        });
      });

    this.targetEl = contentEl.createEl("p", {
      cls: "ve-workflow-file-preview",
      attr: { "aria-live": "polite" },
    });
    this.updateTargetPreview();

    new Setting(contentEl).addButton((button) => {
      button.setButtonText(t("ws.create")).setCta().onClick(() => void this.submit());
    });
  }

  private updateTargetPreview(): void {
    const el = this.targetEl;
    if (!el) return;
    let file: string;
    try {
      file = workpageFileFromTitle(this.titleValue);
    } catch {
      el.setText("");
      return;
    }
    try {
      const folder = resolveLogicalFolder(this.zone, this.folderValue);
      el.setText(t("ws.targetPreview", { path: `${folder}/${file}` }));
    } catch (error) {
      el.setText(error instanceof Error ? error.message : String(error));
    }
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.onCreate({
        title: this.titleValue,
        zone: this.zone,
        folder: this.folderValue,
      });
      this.close();
    } catch (error) {
      noticeError(error);
      this.busy = false;
    }
  }
}
