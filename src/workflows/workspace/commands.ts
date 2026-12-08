import { Modal, Notice, Setting, TFile, normalizePath, type App } from "obsidian";
import type ComposioToolsPlugin from "../../main";
import { WORKFLOW_FORMAT_VERSION, serializeWorkflowDocument } from "../canvas/format";
import {
  WORKSPACE_FORMAT_VERSION,
  WORKSPACE_MANIFEST_NAME,
  WORKSPACES_ROOT,
  serializeWorkspaceManifest,
} from "./format";

function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9._-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function ensureFolder(app: App, path: string): Promise<void> {
  const normalized = normalizePath(path);
  if (app.vault.getAbstractFileByPath(normalized)) return;
  const parent = normalized.includes("/") ? normalized.slice(0, normalized.lastIndexOf("/")) : "";
  if (parent) await ensureFolder(app, parent);
  if (!app.vault.getAbstractFileByPath(normalized)) await app.vault.createFolder(normalized);
}

function minimalWorkflow(id: string): string {
  return serializeWorkflowDocument({
    composioWorkflowVersion: WORKFLOW_FORMAT_VERSION,
    nodes: [
      {
        id: "inicio-card",
        type: "text",
        x: 0,
        y: 0,
        width: 260,
        height: 120,
        text: "```composio-workflow\ntype: start\nid: inicio\nworkflow: "
          + id
          + "\nlabel: Inicio\n```",
      },
    ],
    edges: [],
  });
}

class CreateWorkspaceModal extends Modal {
  private titleValue = "";
  private familyValue = "";
  private busy = false;

  constructor(
    app: App,
    private readonly onCreate: (title: string, family: string) => Promise<void>,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: "Crear workspace" });
    contentEl.createEl("p", {
      text: "Se crea bajo Workspaces/ (opcionalmente dentro de una family). Solo esas carpetas con workspace.json cuentan como paquetes.",
      cls: "composio-modal-hint",
    });

    new Setting(contentEl)
      .setName("Nombre")
      .setDesc("Título de la carpeta del workspace.")
      .addText((text) => {
        text.setPlaceholder("Repositorios sin actividad");
        text.onChange((value) => { this.titleValue = value; });
        text.inputEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter") void this.submit();
        });
      });

    new Setting(contentEl)
      .setName("Family (opcional)")
      .setDesc("Agrupación bajo Workspaces/, p. ej. GitHub. Vacío = workspace en la raíz.")
      .addText((text) => {
        text.setPlaceholder("GitHub");
        text.onChange((value) => { this.familyValue = value; });
      });

    new Setting(contentEl).addButton((button) => {
      button.setButtonText("Crear").setCta().onClick(() => void this.submit());
    });
  }

  private async submit(): Promise<void> {
    if (this.busy) return;
    const title = this.titleValue.trim();
    if (!title) {
      new Notice("Composio: indica un nombre para el workspace.");
      return;
    }
    this.busy = true;
    try {
      await this.onCreate(title, this.familyValue.trim());
      this.close();
    } catch (error) {
      new Notice(`Composio: ${error instanceof Error ? error.message : String(error)}`);
      this.busy = false;
    }
  }
}

/** Asegura la raíz Workspaces/ y registra el comando de creación guiada. */
export function registerWorkspaceCommands(plugin: ComposioToolsPlugin): void {
  plugin.app.workspace.onLayoutReady(() => {
    void ensureFolder(plugin.app, WORKSPACES_ROOT).catch(() => {});
  });

  plugin.addCommand({
    id: "create-workspace",
    name: "Crear workspace…",
    callback: () => {
      new CreateWorkspaceModal(plugin.app, async (title, family) => {
        const folderName = title.trim();
        const slug = slugify(folderName);
        if (!slug) throw new Error("El nombre no deja un identificador válido.");
        const familySlug = family ? slugify(family) : "";
        if (family && !familySlug) throw new Error("El nombre de la family no es válido.");

        const familyFolder = familySlug ? normalizePath(`${WORKSPACES_ROOT}/${family.trim()}`) : "";
        const workspaceFolder = normalizePath(
          familyFolder ? `${familyFolder}/${folderName}` : `${WORKSPACES_ROOT}/${folderName}`,
        );
        if (plugin.app.vault.getAbstractFileByPath(workspaceFolder)) {
          throw new Error(`Ya existe ${workspaceFolder}.`);
        }

        await ensureFolder(plugin.app, WORKSPACES_ROOT);
        if (familyFolder) await ensureFolder(plugin.app, familyFolder);
        await ensureFolder(plugin.app, workspaceFolder);

        const workflowId = familySlug ? `${familySlug}.${slug}` : slug;
        const workflowFile = "Flujo.workflow";
        await plugin.app.vault.create(
          normalizePath(`${workspaceFolder}/${workflowFile}`),
          minimalWorkflow(workflowId),
        );
        await plugin.app.vault.create(
          normalizePath(`${workspaceFolder}/${WORKSPACE_MANIFEST_NAME}`),
          serializeWorkspaceManifest({
            composioWorkspaceVersion: WORKSPACE_FORMAT_VERSION,
            id: workflowId,
            title: folderName,
            family: family || undefined,
            workflow: workflowFile,
          }),
        );
        new Notice(`Composio: workspace creado en ${workspaceFolder}.`);
        const file = plugin.app.vault.getAbstractFileByPath(
          normalizePath(`${workspaceFolder}/${workflowFile}`),
        );
        if (file instanceof TFile) await plugin.app.workspace.getLeaf(true).openFile(file);
      }).open();
    },
  });
}
