import type { TFile } from "obsidian";
import type { WorkflowHost } from "../host";

/** Escucha `file-open` y dispara eventos de workflow coincidentes (P155). */
export function registerFileOpenEvents(plugin: WorkflowHost): void {
  plugin.registerEvent(plugin.app.workspace.on("file-open", (file: TFile | null) => {
    if (!file) return;
    void plugin.workflows.onFileOpen(file);
  }));
}
