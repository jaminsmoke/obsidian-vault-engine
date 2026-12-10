import { Notice } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../main";
import { eventKindList, eventKinds } from "../nodes/event-presentation";
import { nodeFamilies, nodeLibrary, type NodeDefinition, type NodeFamily } from "../nodes/library";
import { isWorkflowReadTool } from "../nodes/read-tools";
import type { EventKind } from "../nodes/types";
import { WorkflowPicker } from "./picker";

export type NodeChoice = {
  definition: NodeDefinition;
  tool?: { slug: string; name: string };
  workflow?: string;
  event?: EventKind;
};

const familyIcons: Record<NodeFamily, string> = {
  event: "zap",
  call: "workflow",
  control: "git-branch",
  variable: "variable",
  output: "list-tree",
};

export function pickWorkflowNode(plugin: ComposioToolsPlugin, pick: (choice: NodeChoice) => void): void {
  const families = Object.keys(nodeFamilies) as NodeFamily[];
  new WorkflowPicker(plugin.app, t("wf.pickFamily"), families.map((family) => ({
    value: family,
    title: nodeFamilies[family].label,
    detail: Object.values(nodeLibrary)
      .filter((definition) => definition.family === family)
      .map((definition) => definition.title).join(" · "),
    icon: familyIcons[family],
  })), (family) => {
    const definitions = Object.values(nodeLibrary).filter((definition) => definition.family === family);
    new WorkflowPicker(plugin.app, t("wf.pickNode"), definitions.map((definition) => ({
      value: definition,
      title: definition.title,
      detail: `${nodeFamilies[definition.family].label} · ${definition.help}`,
      icon: definition.icon,
    })), (definition) => {
      void pickSettings(plugin, definition, pick).catch((error: unknown) => new Notice(errorMessage(error)));
    }).open();
  }).open();
}

async function pickSettings(plugin: ComposioToolsPlugin, definition: NodeDefinition, pick: (choice: NodeChoice) => void) {
  switch (definition.type) {
    case "event":
      new WorkflowPicker(plugin.app, t("wf.pickEvent"), eventKindList.map((value) => {
        const { title, help, icon } = eventKinds[value];
        return { value, title, detail: help, icon };
      }), (event) => pick({ definition, event })).open();
      break;
    case "tool": {
      let tools = plugin.tools.filter(isWorkflowReadTool);
      if (!tools.length) tools = (await plugin.refreshTools()).filter(isWorkflowReadTool);
      if (!tools.length) { new Notice(t("wf.noReadTools")); return; }
      new WorkflowPicker(plugin.app, t("wf.pickTool"), tools.map((tool) => ({
        value: tool, title: tool.name || tool.slug,
        detail: [tool.toolkit?.name, tool.slug].filter(Boolean).join(" · "), icon: definition.icon,
      })), (tool) => pick({ definition, tool })).open();
      break;
    }
    case "call": {
      const workflows = await plugin.workflows.listWorkflows();
      if (!workflows.length) { new Notice(t("wf.noWorkflows")); return; }
      new WorkflowPicker(plugin.app, t("wf.pickWorkflow"), workflows.map((entry) => ({
        value: entry, title: entry.workflow, detail: entry.path, icon: definition.icon,
      })), (entry) => pick({ definition, workflow: entry.workflow })).open();
      break;
    }
    default:
      pick({ definition });
  }
}
