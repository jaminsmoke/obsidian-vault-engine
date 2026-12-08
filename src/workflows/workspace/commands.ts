import { Modal, Notice, Setting, type App } from "obsidian";
import type ComposioToolsPlugin from "../../main";
import {
  canUseWorkspaces,
  createWorkspaceFamily,
  createWorkspacePackage,
  createWorkspaceWorkflow,
  ensureWorkspacesRoot,
  openCreatedWorkflow,
} from "./create";
import { workspaceFolderForFile } from "./format";
import { workspaceCheck } from "./package";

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
    contentEl.createEl("h2", { text: "Crear family" });
    contentEl.createEl("p", {
      text: "Carpeta de agrupación bajo Workspaces/. Puede quedar vacía hasta que añadas workspaces.",
      cls: "composio-modal-hint",
    });
    new Setting(contentEl)
      .setName("Nombre")
      .addText((text) => {
        text.setPlaceholder("GitHub");
        text.onChange((value) => { this.nameValue = value; });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Crear").setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.onCreate(this.nameValue);
      this.close();
    } catch (error) {
      new Notice(`Composio: ${error instanceof Error ? error.message : String(error)}`);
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
    contentEl.createEl("h2", { text: "Crear workspace" });
    contentEl.createEl("p", {
      text: "Mínimo: carpeta con workspace.json y un Flujo.workflow. Solo esas carpetas cuentan como paquetes.",
      cls: "composio-modal-hint",
    });

    new Setting(contentEl)
      .setName("Nombre")
      .setDesc("Título de la carpeta del workspace.")
      .addText((text) => {
        text.setPlaceholder("Ejemplo");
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
        .setName("Family (opcional)")
        .setDesc("Vacío = workspace directamente bajo Workspaces/.")
        .addText((text) => {
          text.setPlaceholder("GitHub");
          text.onChange((value) => { this.familyValue = value; });
        });
    }

    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Crear").setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.options.onCreate(this.titleValue, this.familyValue.trim());
      this.close();
    } catch (error) {
      new Notice(`Composio: ${error instanceof Error ? error.message : String(error)}`);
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
    contentEl.createEl("h2", { text: "Añadir en Workspaces" });
    contentEl.createEl("p", {
      text: "¿Qué quieres crear bajo la raíz?",
      cls: "composio-modal-hint",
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

class CreateWorkflowModal extends Modal {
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
    contentEl.createEl("h2", { text: "Crear workflow" });
    contentEl.createEl("p", {
      text: "Se crea un .workflow mínimo (nodo de inicio). No añade Base ni work page.",
      cls: "composio-modal-hint",
    });
    new Setting(contentEl)
      .setName("Nombre")
      .setDesc("Nombre del archivo (sin ruta). Ejemplo: Segundo flujo → segundo-flujo.workflow")
      .addText((text) => {
        text.setPlaceholder("Segundo flujo");
        text.onChange((value) => { this.nameValue = value; });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });
    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Crear").setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.onCreate(this.nameValue);
      this.close();
    } catch (error) {
      new Notice(`Composio: ${error instanceof Error ? error.message : String(error)}`);
      this.busy = false;
    }
  }
}

function requireActive(plugin: ComposioToolsPlugin): boolean {
  if (canUseWorkspaces(plugin.settings)) return true;
  if (!plugin.settings.workspacesEnabled) {
    new Notice("Composio: activa Workspaces en Ajustes para crear paquetes.");
  } else {
    new Notice("Composio: configura la Project API key para usar Workspaces.");
  }
  return false;
}

export function openCreateFamilyModal(plugin: ComposioToolsPlugin): void {
  if (!requireActive(plugin)) return;
  new CreateFamilyModal(plugin.app, async (name) => {
    const path = await createWorkspaceFamily(plugin.app, name);
    new Notice(`Composio: family creada en ${path}.`);
  }).open();
}

export function openCreateWorkspaceModal(
  plugin: ComposioToolsPlugin,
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
      new Notice(`Composio: workspace creado en ${created.folder}.`);
      await openCreatedWorkflow(plugin.app, created.workflowPath);
    },
  }).open();
}

export function openRootCreateChooser(plugin: ComposioToolsPlugin): void {
  if (!requireActive(plugin)) return;
  new ChooseRootCreateModal(plugin.app, (kind) => {
    if (kind === "family") openCreateFamilyModal(plugin);
    else openCreateWorkspaceModal(plugin);
  }).open();
}

/** Abre el modal para añadir un `.workflow` dentro de la carpeta del workspace. */
export function openCreateWorkflowModal(
  plugin: ComposioToolsPlugin,
  workspaceFolder: string,
): void {
  if (!requireActive(plugin)) return;
  new CreateWorkflowModal(plugin.app, async (name) => {
    const created = await createWorkspaceWorkflow(plugin.app, workspaceFolder, name);
    new Notice(
      created.updatedManifest
        ? `Composio: workflow creado y marcado como primario en ${created.workflowPath}.`
        : `Composio: workflow creado en ${created.workflowPath}.`,
    );
    await openCreatedWorkflow(plugin.app, created.workflowPath);
  }).open();
}

/** Sincroniza la raíz Workspaces/ con el ajuste y registra comandos. */
export function registerWorkspaceCommands(plugin: ComposioToolsPlugin): void {
  const syncRoot = (): void => {
    if (!canUseWorkspaces(plugin.settings)) return;
    void ensureWorkspacesRoot(plugin.app).catch(() => {});
  };

  plugin.app.workspace.onLayoutReady(syncRoot);

  plugin.addCommand({
    id: "create-workspace",
    name: "Crear workspace…",
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      if (!checking) openCreateWorkspaceModal(plugin);
      return true;
    },
  });

  plugin.addCommand({
    id: "create-workspace-family",
    name: "Crear family de workspace…",
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      if (!checking) openCreateFamilyModal(plugin);
      return true;
    },
  });

  plugin.addCommand({
    id: "create-workspace-workflow",
    name: "Crear workflow en el workspace activo…",
    checkCallback: (checking) => {
      if (!canUseWorkspaces(plugin.settings)) return false;
      const folder = workspaceFolderFromActiveFile(plugin);
      if (!folder) return false;
      if (!checking) openCreateWorkflowModal(plugin, folder);
      return true;
    },
  });

  plugin.registerEvent(
    plugin.app.workspace.on("layout-change", syncRoot),
  );
}

function workspaceFolderFromActiveFile(plugin: ComposioToolsPlugin): string | undefined {
  const file = plugin.app.workspace.getActiveFile();
  if (!file) return undefined;
  return workspaceFolderForFile(file.path, workspaceCheck(plugin.app.vault));
}

/** Activa Workspaces (crea la raíz) o solo desactiva el uso; no borra la carpeta. */
export async function applyWorkspacesEnabled(
  plugin: ComposioToolsPlugin,
  enabled: boolean,
): Promise<{ ok: boolean; error?: string }> {
  if (enabled) {
    if (!plugin.settings.projectApiKey.trim()) {
      return { ok: false, error: "Configura la Project API key antes de activar Workspaces." };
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
