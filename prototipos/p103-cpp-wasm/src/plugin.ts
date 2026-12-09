import { ItemView, Notice, Plugin, TFile, parseYaml, stringifyYaml, type WorkspaceLeaf } from "obsidian";
import { showEditor } from "./view";

const type = "composio-workflow-wasm-lab";
const isWorkflow = (path: string) => path.toLowerCase().endsWith(".workflow");

class EditorView extends ItemView {
  private lifecycle?: AbortController;
  private initial?: string | null;

  getViewType() { return type; }
  getDisplayText() { return "Workflows Editor"; }

  async onOpen() { await this.load(this.initial); }

  async load(initial?: string | null) {
    this.initial = initial;
    this.lifecycle?.abort();
    const lifecycle = new AbortController();
    this.lifecycle = lifecycle;
    const vault = this.app.vault;
    try {
      await showEditor(this.contentEl, {
        parse: parseYaml,
        stringify: stringifyYaml,
        files: () => vault.getFiles().map((file) => file.path).filter(isWorkflow).sort(),
        load: async (path) => {
          const file = vault.getAbstractFileByPath(path);
          if (!(file instanceof TFile) || !isWorkflow(file.path)) throw new Error("No se encuentra el workflow " + path);
          return vault.read(file);
        },
        save: async (path, source, expected) => {
          const file = vault.getAbstractFileByPath(path);
          if (file instanceof TFile) {
            if (expected === undefined) throw new Error("Ya existe ese archivo. Ábrelo para editarlo o usa otro nombre.");
            await vault.process(file, (current) => {
              if (current !== expected) throw new Error("El archivo cambió fuera del editor. Abre la versión actual antes de guardar.");
              return source;
            });
          } else if (expected === undefined && !file) {
            await vault.create(path, source);
          } else {
            throw new Error("El destino ya no está disponible.");
          }
        },
      }, lifecycle.signal, initial);
    } catch (error) {
      if (!lifecycle.signal.aborted) this.contentEl.createEl("p", { text: String(error) });
    }
  }

  async onClose() { this.lifecycle?.abort(); }
}

export default class WorkflowWasmLab extends Plugin {
  onload() {
    this.registerView(type, (leaf: WorkspaceLeaf) => new EditorView(leaf));
    this.addRibbonIcon("workflow", "Workflows Editor", () => { void this.open(); });
    this.addCommand({ id: "open", name: "Abrir Workflows Editor", callback: () => { void this.open(); } });
    this.addCommand({ id: "new", name: "Crear workflow en el editor", callback: () => { void this.open(null); } });
    this.addCommand({
      id: "open-active",
      name: "Editar el workflow activo",
      checkCallback: (checking) => {
        const path = this.app.workspace.getActiveFile()?.path;
        if (!path || !isWorkflow(path)) return false;
        if (!checking) void this.open(path);
        return true;
      },
    });
  }

  private async open(start?: string | null) {
    try {
      const current = start === undefined ? this.app.workspace.getLeavesOfType(type)[0] : undefined;
      if (current) {
        await this.app.workspace.revealLeaf(current);
        return;
      }
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.setViewState({ type, active: true });
      if (start !== undefined && leaf.view instanceof EditorView) await leaf.view.load(start);
      await this.app.workspace.revealLeaf(leaf);
    } catch (error) {
      new Notice(String(error));
    }
  }
}
