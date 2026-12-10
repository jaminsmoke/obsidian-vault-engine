import { Modal, Notice, Setting, type App } from "obsidian";
import { t } from "../../../core/i18n";
import { noticeError } from "../../../core/runtime/notice";
import type VaultEnginePlugin from "../../../main";
import type { VaultZone } from "../../vault-system";
import { workflowTemplateChoices } from "../templates/catalog";
import { WorkflowPicker } from "../ui/picker";
import {
  resolveLogicalFolder,
  validateWorkflowCreation,
  workflowFilePreview,
  workflowTitleChanges,
  workpageFileFromTitle,
} from "./validation";
import {
  canUseLogicalWorkflows,
  createLogicalWorkflow,
  createLogicalWorkpage,
  defaultLogicalFolder,
  openCreatedFile,
  openCreatedWorkflow,
  type WorkflowTemplateId,
} from "./create";

function ensureLogicalReady(plugin: VaultEnginePlugin): boolean {
  if (canUseLogicalWorkflows(plugin.settings)) return true;
  new Notice(t("ws.needKey"));
  return false;
}

class CreateWorkflowModal extends Modal {
  private titleValue = "";
  private folderValue = "";
  private zone: VaultZone = "public";
  private busy = false;
  private errorEl: HTMLElement | undefined;
  private previewEl: HTMLElement | undefined;
  private targetEl: HTMLElement | undefined;
  private readonly initialFolder: string;

  constructor(
    app: App,
    private readonly initial: { zone: VaultZone; folder: string },
    private readonly onCreate: (opts: {
      title: string;
      zone: VaultZone;
      folder: string;
      template: WorkflowTemplateId;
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
    contentEl.createEl("h2", { text: t("ws.createWorkflowTitle") });
    contentEl.createEl("p", { text: t("ws.workflowHint"), cls: "ve-modal-hint" });

    new Setting(contentEl)
      .setName(t("ws.name"))
      .addText((text) => {
        text.setPlaceholder(t("ws.workflowPlaceholder"));
        text.onChange((value) => {
          this.titleValue = value;
          this.updatePreview();
        });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });

    this.previewEl = contentEl.createEl("p", {
      cls: "ve-workflow-file-preview",
      attr: { "aria-live": "polite" },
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

    this.errorEl = contentEl.createEl("p", { cls: "mod-warning", attr: { role: "alert", "aria-live": "polite" } });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText(t("ws.create")).setCta().onClick(() => void this.submit());
    });
  }

  private updatePreview(): void {
    const el = this.previewEl;
    if (!el) return;
    const file = workflowFilePreview(this.titleValue);
    if (!file) {
      el.setText("");
      return;
    }
    const changes = workflowTitleChanges(this.titleValue, file);
    el.setText(
      t(changes ? "ws.workflowFilePreviewChanged" : "ws.workflowFilePreview", { file }),
    );
    this.updateTargetPreview();
  }

  private updateTargetPreview(): void {
    const el = this.targetEl;
    if (!el) return;
    const file = workflowFilePreview(this.titleValue);
    if (!file) {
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
    this.errorEl?.setText("");
    const options = { title: this.titleValue, zone: this.zone, folder: this.folderValue };
    try {
      await validateWorkflowCreation(options, (path) => this.app.vault.adapter.exists(path));
      await new Promise<void>((resolve, reject) => {
        new WorkflowPicker(
          this.app,
          t("wf.template.pick"),
          workflowTemplateChoices().map((choice) => ({
            value: choice.id,
            title: choice.title,
            detail: choice.detail,
            icon: choice.icon,
          })),
          (template: WorkflowTemplateId) => {
            void this.onCreate({ ...options, template }).then(() => {
              this.close();
              resolve();
            }).catch(reject);
          },
          () => {
            this.busy = false;
            resolve();
          },
        ).open();
      });
    } catch (error) {
      this.errorEl?.setText(error instanceof Error ? error.message : String(error));
      this.busy = false;
    }
  }
}

class CreateWorkpageModal extends Modal {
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

/** Comandos para crear workflows y work pages bajo Lógica. */
export function registerLogicalWorkflowCommands(plugin: VaultEnginePlugin): void {
  plugin.addCommand({
    id: "create-logical-workflow",
    name: t("ws.cmdCreateWorkflow"),
    callback: () => {
      if (!ensureLogicalReady(plugin)) return;
      const initial = defaultLogicalFolder(plugin.app);
      new CreateWorkflowModal(plugin.app, initial, async (opts) => {
        const { workflowPath } = await createLogicalWorkflow(plugin.app, opts);
        new Notice(t("ws.workflowCreated", { path: workflowPath }));
        await openCreatedWorkflow(plugin.app, workflowPath);
      }).open();
    },
  });

  plugin.addCommand({
    id: "create-logical-workpage",
    name: t("ws.cmdCreateWorkpage"),
    callback: () => {
      if (!ensureLogicalReady(plugin)) return;
      const initial = defaultLogicalFolder(plugin.app);
      new CreateWorkpageModal(plugin.app, initial, async (opts) => {
        const { workpagePath } = await createLogicalWorkpage(plugin.app, opts);
        new Notice(t("ws.workpageCreated", { path: workpagePath }));
        await openCreatedFile(plugin.app, workpagePath);
      }).open();
    },
  });
}
