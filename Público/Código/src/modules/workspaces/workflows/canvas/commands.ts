import { Notice } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../main";
import { pickWorkflowNode } from "../ui/node-picker";
import { WorkflowFileView } from "../editor/view";
import { insertWorkflowNode } from "./insert";
import { canvasCenter, getCanvasSurface, withCanvasMenu, type CanvasSurface } from "./native";
import type { NodePlacement } from "./placement";

const commandName = (): string => t("wf.cmdAddNode");

export function registerWorkflowCommands(plugin: ComposioToolsPlugin): void {
  const { workspace } = plugin.app;
  plugin.addCommand({
    id: "add-workflow-node",
    name: commandName(),
    checkCallback: (checking) => {
      const view = workspace.getMostRecentLeaf()?.view;
      if (view instanceof WorkflowFileView) return checking || view.chooseNode();
      const target = getCanvasSurface(view);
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
  pickWorkflowNode(plugin, ({ definition, tool, workflow, event }) => {
    try {
      insertWorkflowNode(target, placement, definition, tool, workflow, event);
    } catch (error) {
      new Notice(errorMessage(error));
    }
  });
}
