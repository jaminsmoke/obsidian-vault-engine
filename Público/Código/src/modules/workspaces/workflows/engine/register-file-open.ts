import type { TFile } from "obsidian";
import type VaultEnginePlugin from "../../../../main";

/** Escucha `file-open` y dispara eventos de workflow coincidentes (P155). */
export function registerFileOpenEvents(plugin: VaultEnginePlugin): void {
  plugin.registerEvent(plugin.app.workspace.on("file-open", (file: TFile | null) => {
    if (!file) return;
    void plugin.workflows.onFileOpen(file);
  }));
}
