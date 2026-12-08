import { Notice } from "obsidian";
import { errorMessage } from "../../lib/errors";
import type ComposioToolsPlugin from "../../main";
import { nodeFamilies, nodeLibrary, type NodeDefinition } from "../nodes/library";
import { isWorkflowReadTool } from "../nodes/read-tools";
import { WorkflowPicker } from "../ui/picker";
import { insertWorkflowNode } from "./insert";
import { canUseWorkspaces } from "../workspace/create";
import { listWorkflows } from "./locator";
import { canvasCenter, getCanvasSurface, withCanvasMenu, type CanvasSurface } from "./native";
import type { NodePlacement } from "./placement";

const commandName = "Añadir nodo de workflow";

export function registerWorkflowCommands(plugin: ComposioToolsPlugin): void {
  const { workspace } = plugin.app;
  plugin.addCommand({
    id: "add-workflow-node",
    name: commandName,
    checkCallback: (checking) => {
      const target = getCanvasSurface(workspace.getMostRecentLeaf()?.view);
      if (!target || target.canvas.readonly) return false;
      if (!checking) {
        const position = canvasCenter(target.canvas);
        if (position) chooseNode(plugin, target, { at: position, avoidOverlap: true });
        else new Notice("Canvas no ha podido localizar el centro de la vista.");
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
          menu.addItem((item) => item.setTitle(commandName + "…").setIcon("git-fork").setSection("create")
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
  new WorkflowPicker(plugin.app, "Busca un nodo por nombre o categoría…", Object.values(nodeLibrary).map((definition) => ({
    value: definition,
    title: definition.title,
    detail: `${nodeFamilies[definition.family].label} · ${definition.help}`,
    icon: definition.icon,
  })), (definition) => {
    if (definition.type === "tool") {
      void chooseTool(plugin, target, placement, definition).catch((error) => new Notice(errorMessage(error)));
    } else if (definition.type === "call") {
      void chooseWorkflow(plugin, target, placement, definition).catch((error) => new Notice(errorMessage(error)));
    } else {
      insert(target, placement, definition);
    }
  }).open();
}

async function chooseTool(
  plugin: ComposioToolsPlugin, target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
): Promise<void> {
  let tools = plugin.tools.filter(isWorkflowReadTool);
  if (!tools.length) tools = (await plugin.refreshTools()).filter(isWorkflowReadTool);
  if (!tools.length) {
    new Notice("No hay herramientas de lectura en el catálogo actual. Revisa Conexiones y los toolkits de Ajustes.");
    return;
  }
  new WorkflowPicker(plugin.app, "Busca una herramienta de lectura…", tools.map((tool) => ({
    value: tool, title: tool.name || tool.slug,
    detail: [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · "), icon: definition.icon,
  })), (tool) => insert(target, placement, definition, tool)).open();
}

async function chooseWorkflow(
  plugin: ComposioToolsPlugin, target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
): Promise<void> {
  const workflows = await listWorkflows(plugin.app.vault, canUseWorkspaces(plugin.settings));
  if (!workflows.length) {
    new Notice("No hay workflows con identificador. Añade un workspace en Workspaces/ (con workspace.json) y escribe `workflow` en el nodo de inicio.");
    return;
  }
  new WorkflowPicker(plugin.app, "Busca el workflow que quieres llamar…", workflows.map((entry) => ({
    value: entry, title: entry.workflow, detail: entry.path, icon: definition.icon,
  })), (entry) => insert(target, placement, definition, undefined, entry.workflow)).open();
}

function insert(
  target: CanvasSurface, placement: NodePlacement, definition: NodeDefinition,
  tool?: { name: string; slug: string }, workflow?: string,
): void {
  try {
    insertWorkflowNode(target, placement, definition, tool, workflow);
  } catch (error) {
    new Notice(errorMessage(error));
  }
}
