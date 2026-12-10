import { TFile, TFolder, parseYaml, type TAbstractFile } from "obsidian";
import type ComposioToolsPlugin from "../../../../main";
import { isInWorkspaces, WorkflowRegistry } from "./registry";

export function createWorkflowRegistry(plugin: ComposioToolsPlugin): WorkflowRegistry<TFile> {
  const { vault } = plugin.app;
  const registry = new WorkflowRegistry(vault, (source) => parseYaml(source) as unknown);
  const track = (item: TAbstractFile): void => {
    if (!isInWorkspaces(item.path)) return;
    if (item instanceof TFile) registry.change(item);
    else if (item instanceof TFolder) for (const child of item.children) track(child);
  };
  plugin.registerEvent(vault.on("create", track));
  plugin.registerEvent(vault.on("modify", track));
  plugin.registerEvent(vault.on("delete", (item) => registry.remove(item.path)));
  plugin.registerEvent(vault.on("rename", (item, previous) => {
    registry.remove(previous);
    track(item);
  }));
  return registry;
}
