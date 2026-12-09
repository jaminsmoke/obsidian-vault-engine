import { ItemView, Plugin, TFile, parseYaml, type WorkspaceLeaf } from "obsidian";
import { showPilot } from "./view";

const type = "composio-workflow-wasm-lab";
const copy = "P103 - Repositorios sin actividad.workflow";

class LabView extends ItemView {
  private lifecycle?: AbortController;

  getViewType() { return type; }
  getDisplayText() { return "P103 · Editor C++/WASM"; }

  async onOpen() {
    this.lifecycle = new AbortController();
    const vault = this.app.vault;
    try {
      await showPilot(this.contentEl, {
        parse: parseYaml,
        read: async () => {
          const saved = vault.getAbstractFileByPath(copy);
          return saved instanceof TFile ? vault.read(saved) : undefined;
        },
        save: async (source) => {
          const saved = vault.getAbstractFileByPath(copy);
          if (saved instanceof TFile) await vault.modify(saved, source);
          else await vault.create(copy, source);
        },
      }, this.lifecycle.signal);
    } catch (error) {
      if (!this.lifecycle.signal.aborted) this.contentEl.createEl("p", { text: String(error) });
    }
  }

  async onClose() {
    this.lifecycle?.abort();
  }
}

export default class WorkflowWasmLab extends Plugin {
  onload() {
    this.registerView(type, (leaf: WorkspaceLeaf) => new LabView(leaf));
    this.addCommand({
      id: "open",
      name: "Abrir editor de workflows",
      callback: async () => {
        const leaf = this.app.workspace.getLeavesOfType(type)[0] ?? this.app.workspace.getLeaf("tab");
        await leaf.setViewState({ type, active: true });
        await this.app.workspace.revealLeaf(leaf);
      },
    });
  }
}
