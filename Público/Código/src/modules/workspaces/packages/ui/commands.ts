import { Modal, Notice, Setting, type App } from "obsidian";
import { t } from "../../../../core/i18n";
import { noticeError } from "../../../../core/runtime/notice";
import type VaultEnginePlugin from "../../../../main";
import {
  canUseWorkspaces,
  createWorkspaceFamily,
  createWorkspacePackage,
  createWorkspaceWorkpage,
  createWorkspaceWorkflow,
  ensureWorkspacesRoot,
  openCreatedFile,
  openCreatedWorkflow,
  type WorkflowTemplateId,
} from "../lifecycle/create";
import { workspaceFolderForFile } from "../manifest/format";
import { workspaceCheck } from "../manifest/package";
import { workflowTemplateChoices } from "../../workflows/templates/catalog";
import { WorkflowPicker } from "../../workflows/ui/picker";

class CreateFamilyModal extends Modal {
  private nameValue = "";
  private busy = false;

  constructor(
    app: App,
    private readonly onCreate: (name: string) => Promise<void>,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("ws.createFamilyTitle") });
    contentEl.createEl("p", {
      text: t("ws.familyHint"),
      cls: "ve-modal-hint",
    });
    new Setting(contentEl)
      .setName(t("ws.name"))
      .addText((text) => {
        text.setPlaceholder("GitHub");
        text.onChange((value) => { this.nameValue = value; });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText(t("ws.create")).setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.onCreate(this.nameValue);
      this.close();
    } catch (error) {
      noticeError(error);
      this.busy = false;
    }
  }
}

class CreateWorkspaceModal extends Modal {
  private titleValue = "";
  private familyValue = "";
  private busy = false;

  constructor(
    app: App,
    private readonly options: {
      /** Family fija (p. ej. desde el «+» de una family). */
      lockedFamily?: string;
      onCreate: (title: string, family: string) => Promise<void>;
    },
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("ws.createWorkspaceTitle") });
    contentEl.createEl("p", {
      text: t("ws.workspaceHint"),
      cls: "ve-modal-hint",
    });

    new Setting(contentEl)
      .setName(t("ws.name"))
      .setDesc(t("ws.workspaceNameDesc"))
      .addText((text) => {
        text.setPlaceholder(t("ws.workspacePlaceholder"));
        text.onChange((value) => { this.titleValue = value; });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });

    if (this.options.lockedFamily) {
      this.familyValue = this.options.lockedFamily;
      new Setting(contentEl)
        .setName("Family")
        .setDesc(this.options.lockedFamily)
        .setDisabled(true);
    } else {
      new Setting(contentEl)
        .setName(t("ws.familyOptional"))
        .setDesc(t("ws.familyEmptyDesc"))
        .addText((text) => {
          text.setPlaceholder("GitHub");
          text.onChange((value) => { this.familyValue = value; });
        });
    }

    new Setting(contentEl).addButton((button) => {
      button.setButtonText(t("ws.create")).setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.options.onCreate(this.titleValue, this.familyValue.trim());
      this.close();
    } catch (error) {
      noticeError(error);
      this.busy = false;
    }
  }
}

class ChooseRootCreateModal extends Modal {
  constructor(
    app: App,
    private readonly onPick: (kind: "family" | "workspace") => void,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("ws.addInRoot") });
    contentEl.createEl("p", {
      text: t("ws.whatInRoot"),
      cls: "ve-modal-hint",
    });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Family").onClick(() => {
        this.close();
        this.onPick("family");
      });
    });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Workspace").setCta().onClick(() => {
        this.close();
        this.onPick("workspace");
      });
    });
  }
}

class CreateNamedFileModal extends Modal {
  private nameValue = "";
  private busy = false;

  constructor(
    app: App,
    private readonly options: {
      heading: string;
      hint: string;
      placeholder: string;
      nameDesc: string;
      onCreate: (name: string) => Promise<void>;
    },
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: this.options.heading });
    contentEl.createEl("p", {
      text: this.options.hint,
      cls: "ve-modal-hint",
    });
    new Setting(contentEl)
      .setName(t("ws.name"))
      .setDesc(this.options.nameDesc)
      .addText((text) => {
        text.setPlaceholder(this.options.placeholder);
        text.onChange((value) => { this.nameValue = value; });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText(t("ws.create")).setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.options.onCreate(this.nameValue);
      this.close();
    } catch (error) {
      noticeError(error);
      this.busy = false;
    }
  }
}

class ChooseWorkspaceContentModal extends Modal {
  constructor(
    app: App,
    private readonly onPick: (kind: "workflow" | "workpage") => void,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("ws.addToWorkspace") });
    contentEl.createEl("p", {
      text: t("ws.whatInPackage"),
      cls: "ve-modal-hint",
    });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Workflow").setCta().onClick(() => {
        this.close();
        this.onPick("workflow");
      });
    });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Work page").onClick(() => {
        this.close();
        this.onPick("workpage");
      });
    });
  }
}

function requireActive(plugin: VaultEnginePlugin): boolean {
  if (canUseWorkspaces(plugin.settings)) return true;
  if (!plugin.settings.workspacesEnabled) {
    new Notice(t("ws.needEnable"));
  } else {
    new Notice(t("ws.needKey"));
  }
  return false;
}

export function openCreateFamilyModal(plugin: VaultEnginePlugin): void {
  if (!requireActive(plugin)) return;
  new CreateFamilyModal(plugin.app, async (name) => {
    const path = await createWorkspaceFamily(plugin.app, name);
    new Notice(t("ws.familyCreated", { path }));
  }).open();
}

export function openCreateWorkspaceModal(
  plugin: VaultEnginePlugin,
  lockedFamily?: string,
): void {
  if (!requireActive(plugin)) return;
  new CreateWorkspaceModal(plugin.app, {
    lockedFamily,
    onCreate: async (title, family) => {
      const created = await createWorkspacePackage(plugin.app, {
        title,
        family: lockedFamily || family || undefined,
      });
      new Notice(t("ws.workspaceCreated", { folder: created.folder }));
      await openCreatedWorkflow(plugin.app, created.workflowPath);
    },
  }).open();
}

export function openRootCreateChooser(plugin: VaultEnginePlugin): void {
  if (!requireActive(plugin)) return;
  new ChooseRootCreateModal(plugin.app, (kind) => {
    if (kind === "family") openCreateFamilyModal(plugin);
    else openCreateWorkspaceModal(plugin);
  }).open();
}

/** Abre el modal para añadir un `.workflow` dentro de la carpeta del workspace. */
export function openCreateWorkflowModal(
  plugin: VaultEnginePlugin,
  workspaceFolder: string,
): void {
  if (!requireActive(plugin)) return;
  new CreateNamedFileModal(plugin.app, {
    heading: t("ws.createWorkflowTitle"),
    hint: t("ws.workflowHint"),
    placeholder: t("ws.workflowPlaceholder"),
    nameDesc: t("ws.workflowNameDesc"),
    onCreate: async (name) => {
      await new Promise<void>((resolve, reject) => {
        new WorkflowPicker(
          plugin.app,
          t("wf.template.pick"),
          workflowTemplateChoices().map((choice) => ({
            value: choice.id,
            title: choice.title,
            detail: choice.detail,
            icon: choice.icon,
          })),
          (template: WorkflowTemplateId) => {
            void createWorkspaceWorkflow(plugin.app, workspaceFolder, name, template)
              .then(async (created) => {
                new Notice(
                  created.updatedManifest
                    ? t("ws.workflowCreatedPrimary", { path: created.workflowPath })
                    : t("ws.workflowCreated", { path: created.workflowPath }),
                );
                await openCreatedWorkflow(plugin.app, created.workflowPath);
                resolve();
              })
              .catch(reject);
          },
          () => resolve(),
        ).open();
      });
    },
  }).open();
}

/** Abre el modal para añadir un `.workpage` mínimo dentro del workspace. */
export function openCreateWorkpageModal(
  plugin: VaultEnginePlugin,
  workspaceFolder: string,
): void {
  if (!requireActive(plugin)) return;
  new CreateNamedFileModal(plugin.app, {
    heading: t("ws.createWorkpageTitle"),
    hint: t("ws.workpageHint"),
    placeholder: t("ws.workpagePlaceholder"),
    nameDesc: t("ws.workpageNameDesc"),
    onCreate: async (name) => {
      const created = await createWorkspaceWorkpage(plugin.app, workspaceFolder, name);
      new Notice(
        created.updatedManifest
          ? t("ws.workpageCreatedPrimary", { path: created.workpagePath })
          : t("ws.workpageCreated", { path: created.workpagePath }),
      );
      await openCreatedFile(plugin.app, created.workpagePath);
    },
  }).open();
}

/** Chooser Workflow / Work page desde el «+» del workspace. */
export function openWorkspaceContentChooser(
  plugin: VaultEnginePlugin,
  workspaceFolder: string,
): void {
  if (!requireActive(plugin)) return;
  new ChooseWorkspaceContentModal(plugin.app, (kind) => {
    if (kind === "workflow") openCreateWorkflowModal(plugin, workspaceFolder);
    else openCreateWorkpageModal(plugin, workspaceFolder);
  }).open();
}

/** Sincroniza la raíz Workspaces/ con el ajuste y registra comandos. */
export function registerWorkspaceCommands(plugin: VaultEnginePlugin): void {
  const syncRoot = (): void => {
    if (!canUseWorkspaces(plugin.settings)) return;
    void ensureWorkspacesRoot(plugin.app).catch(() => {});
  };

  plugin.app.workspace.onLayoutReady(syncRoot);

  plugin.addCommand({
    id: "create-workspace",
    name: t("ws.cmdCreateWorkspace"),
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      if (!checking) openCreateWorkspaceModal(plugin);
      return true;
    },
  });

  plugin.addCommand({
    id: "create-workspace-family",
    name: t("ws.cmdCreateFamily"),
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      if (!checking) openCreateFamilyModal(plugin);
      return true;
    },
  });

  plugin.addCommand({
    id: "create-workspace-workflow",
    name: t("ws.cmdCreateWorkflow"),
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      const folder = workspaceFolderFromActiveFile(plugin);
      if (!folder) return false;
      if (!checking) openCreateWorkflowModal(plugin, folder);
      return true;
    },
  });

  plugin.addCommand({
    id: "create-workspace-workpage",
    name: t("ws.cmdCreateWorkpage"),
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      const folder = workspaceFolderFromActiveFile(plugin);
      if (!folder) return false;
      if (!checking) openCreateWorkpageModal(plugin, folder);
      return true;
    },
  });

  plugin.registerEvent(
    plugin.app.workspace.on("layout-change", syncRoot),
  );
}

function workspaceFolderFromActiveFile(plugin: VaultEnginePlugin): string | undefined {
  const file = plugin.app.workspace.getActiveFile();
  if (!file) return undefined;
  return workspaceFolderForFile(file.path, workspaceCheck(plugin.app.vault));
}

/** Activa Workspaces (crea la raíz) o solo desactiva el uso; no borra la carpeta. */
export async function applyWorkspacesEnabled(
  plugin: VaultEnginePlugin,
  enabled: boolean,
): Promise<{ ok: boolean; error?: string }> {
  if (enabled) {
    if (!plugin.settings.projectApiKey.trim()) {
      return { ok: false, error: t("settings.workspacesNeedKey") };
    }
    plugin.settings.workspacesEnabled = true;
    await plugin.saveSettings();
    await ensureWorkspacesRoot(plugin.app);
    return { ok: true };
  }
  plugin.settings.workspacesEnabled = false;
  await plugin.saveSettings();
  return { ok: true };
}
