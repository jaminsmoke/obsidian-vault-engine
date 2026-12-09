import { Notice } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../main";
import { nodeFamilies, nodeLibrary, type NodeDefinition } from "../nodes/library";
import { isWorkflowReadTool } from "../nodes/read-tools";
import { WorkflowPicker } from "../ui/picker";
import { insertWorkflowNode } from "./insert";
import { canUseWorkspaces } from "../../packages/lifecycle/create";
import { listWorkflows } from "./locator";
import { canvasCenter, getCanvasSurface, withCanvasMenu, type CanvasSurface } from "./native";
import type { NodePlacement } from "./placement";

const commandName = (): string => t("wf.cmdAddNode");

export function registerWorkflowCommands(plugin: ComposioToolsPlugin): void {
  const { workspace } = plugin.app;
  plugin.addCommand({
    id: "add-workflow-node",
    name: commandName(),
    checkCallback: (checking) => {
      const target = getCanvasSurface(workspace.getMostRecentLeaf()?.view);
      if (!target || target.canvas.readonly) return false;
      if (!checking) {
        const position = canvasCenter(target.canvas);
        if (position) chooseNode(plugin, target, { at: position, avoidOverlap: true });
        else new Notice(t("wf.canvasCenter"));
      }
      return true;
    },
  });

  const boundDocuments = new WeakSet<Document>();
  const bindMenu = (doc: Document) => {
    if (boundDocuments.has(doc)) return;
    boundDocuments.add(doc);
    plugin.registerDomEvent(doc, "contextmenu", (event) => {
      if (event.defaultPrevented) return;
      for (const leaf of workspace.getLeavesOfType("canvas")) {
        const target = getCanvasSurface(leaf.view);
        if (!target || target.canvas.readonly || target.canvas.wrapperEl !== event.target) continue;
        withCanvasMenu(target.canvas, (menu, position) => {
          menu.addItem((item) => item.setTitle(commandName() + "…").setIcon("git-fork").setSection("create")
            .onClick(() => chooseNode(plugin, target, { at: position })));
        });
        break;
      }
    }, true);
  };
  bindMenu(activeDocument);
  workspace.iterateAllLeaves((leaf) => bindMenu(leaf.view.containerEl.ownerDocument));
  plugin.registerEvent(workspace.on("window-open", (_workspace, win) => bindMenu(win.document)));
}

function chooseNode(plugin: ComposioToolsPlugin, target: CanvasSurface, placement: NodePlacement): void {
  new WorkflowPicker(plugin.app, t("wf.pickNode"), Object.values(nodeLibrary).map((definition) => ({
    value: definition,
    title: definition.title,
    detail: `${nodeFamilies[definition.family].label} · ${definition.help}`,
    icon: definition.icon,
  })), (definition) => {
    if (definition.type === "tool") {
      void chooseTool(plugin, target, placement, definition).catch((error) => new Notice(errorMessage(error)));
    } else if (definition.type === "call") {
      void chooseWorkflow(plugin, target, placement, definition).catch((error) => new Notice(errorMessage(error)));
    } else if (definition.type === "event") {
      chooseEvent(plugin, target, placement, definition);
    } else {
      insert(target, placement, definition);
    }
  }).open();
}

function chooseEvent(
  plugin: ComposioToolsPlugin, target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
): void {
  new WorkflowPicker(plugin.app, t("wf.pickEvent"), [
    { value: "manual", title: t("wf.event.manual"), detail: t("wf.event.manualHelp"), icon: "zap" },
    { value: "page-open", title: t("wf.event.pageOpen"), detail: t("wf.event.pageOpenHelp"), icon: "file-clock" },
    { value: "custom", title: t("wf.event.custom"), detail: t("wf.event.customHelp"), icon: "radio" },
  ], (kind) => insert(target, placement, definition, undefined, undefined, kind as "manual" | "page-open" | "custom")).open();
}

async function chooseTool(
  plugin: ComposioToolsPlugin, target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
): Promise<void> {
  let tools = plugin.tools.filter(isWorkflowReadTool);
  if (!tools.length) tools = (await plugin.refreshTools()).filter(isWorkflowReadTool);
  if (!tools.length) {
    new Notice(t("wf.noReadTools"));
    return;
  }
  new WorkflowPicker(plugin.app, t("wf.pickTool"), tools.map((tool) => ({
    value: tool, title: tool.name || tool.slug,
    detail: [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · "), icon: definition.icon,
  })), (tool) => insert(target, placement, definition, tool)).open();
}

async function chooseWorkflow(
  plugin: ComposioToolsPlugin, target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
): Promise<void> {
  const workflows = await listWorkflows(plugin.app.vault, canUseWorkspaces(plugin.settings));
  if (!workflows.length) {
    new Notice(t("wf.noWorkflows"));
    return;
  }
  new WorkflowPicker(plugin.app, t("wf.pickWorkflow"), workflows.map((entry) => ({
    value: entry, title: entry.workflow, detail: entry.path, icon: definition.icon,
  })), (entry) => insert(target, placement, definition, undefined, entry.workflow)).open();
}

function insert(
  target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
  tool?: { name: string; slug: string }, workflow?: string, eventKind?: "manual" | "page-open" | "custom",
): void {
  try {
    insertWorkflowNode(target, placement, definition, tool, workflow, eventKind);
  } catch (error) {
    new Notice(errorMessage(error));
  }
}
