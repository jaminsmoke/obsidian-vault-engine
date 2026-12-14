import { TFile } from "obsidian";
import type { WorkflowHost } from "../../host";
import { TRIGGER_TICK_MS } from "./triggers";

/**
 * Disparos automáticos de workflows:
 * - `file-open`: al abrir una nota (P155).
 * - `file-modify`: al dejar de editar una nota, con debounce (P244).
 * - `file-create` / `file-delete` / `file-rename`: suscripciones del workflow (P266).
 * - `interval` / `schedule`: un reloj cada 20 s revisa el registro (P244).
 * Todo se limpia al descargar el plugin.
 */
export function registerWorkflowTriggers(plugin: WorkflowHost): void {
  const { workspace, vault } = plugin.app;
  plugin.registerEvent(workspace.on("file-open", (file: TFile | null) => {
    if (!file) return;
    void plugin.workflows.onFileOpen(file);
  }));
  plugin.registerEvent(vault.on("modify", (file) => {
    if (file instanceof TFile) void plugin.workflows.onFileModify(file);
  }));
  plugin.registerEvent(vault.on("create", (file) => {
    plugin.workflows.scheduleCommands();
    if (file instanceof TFile) void plugin.workflows.onFileCreate(file);
  }));
  plugin.registerEvent(vault.on("delete", (file) => {
    plugin.workflows.scheduleCommands();
    void plugin.workflows.onFileDelete(file.path);
  }));
  plugin.registerEvent(vault.on("rename", (file, previous) => {
    plugin.workflows.scheduleCommands();
    if (file instanceof TFile) void plugin.workflows.onFileRename(file, previous);
  }));
  // P267: los comandos de los eventos `command` siguen a los cambios de la bóveda.
  plugin.registerEvent(vault.on("modify", () => { plugin.workflows.scheduleCommands(); }));
  void plugin.workflows.syncCommands();
  plugin.registerInterval(window.setInterval(() => {
    void plugin.workflows.tick();
  }, TRIGGER_TICK_MS));
  plugin.register(() => plugin.workflows.disposeTriggers());
}
