import { Notice } from "obsidian";
import { t } from "../../../../../../core/i18n";
import { errorMessage } from "../../../../../../core/runtime/errors";
import type VaultEnginePlugin from "../../../../../../main";
import { ConfirmMessageModal } from "../../../../../../ui/modals";
import { destinationPatch, type DestinationChoice } from "../../../nodes/call-destination";
import {
  callDestinationList, callDestinations, isCallNode, type CallDestination,
} from "../../../nodes/call-presentation";
import { isWorkflowWriteTool, workflowSelectableTools } from "../../../nodes/read-tools";
import type { WorkflowNode } from "../../../nodes/types";
import { WorkflowPicker } from "../../picker";
import { formRow, type SaveNode } from "./form";

/**
 * Selector común de la familia Llamada. Al cambiar de destino reescribe el tipo
 * de la tarjeta con los valores mínimos del destino nuevo; conserva id, etiqueta
 * y posición. P114 añade aquí el contrato de entradas y salidas.
 */
export function renderCallDestination(
  parent: HTMLElement, node: WorkflowNode, save: SaveNode, plugin: VaultEnginePlugin,
): void {
  if (!isCallNode(node)) return;
  const current = node.type;
  const form = parent.createDiv({ cls: "ve-workflow-inspector-form" });
  const select = formRow(form, t("wf.insp.callDestination")).row.createEl("select");
  for (const destination of callDestinationList) {
    select.createEl("option", {
      value: destination,
      text: callDestinations[destination].label,
    }).selected = destination === current;
  }

  const fail = (error: unknown): void => {
    select.value = current;
    new Notice(errorMessage(error));
  };

  const apply = async (destination: CallDestination, choice: DestinationChoice = {}): Promise<void> => {
    try {
      await save(
        destinationPatch(node, destination, choice),
        t("wf.insp.destinationChanged", { destination: callDestinations[destination].label }),
      );
    } catch (error) {
      fail(error);
    }
  };

  const pick = async (destination: CallDestination): Promise<void> => {
    if (destination === "dataview" || destination === "templater") {
      await apply(destination);
      return;
    }
    if (destination === "tool") {
      const allowWrite = plugin.settings.allowWriteActions;
      let tools = workflowSelectableTools(plugin.tools, allowWrite);
      if (!tools.length) tools = workflowSelectableTools(await plugin.refreshTools(), allowWrite);
      if (!tools.length) {
        new Notice(t("wf.noReadTools"));
        return;
      }
      new WorkflowPicker(plugin.app, t("wf.pickTool"), tools.map((tool) => ({
        value: tool,
        title: tool.name || tool.slug,
        detail: [
          tool.toolkit?.name,
          tool.slug,
          allowWrite && isWorkflowWriteTool(tool) ? t("wf.toolWrites") : undefined,
        ].filter(Boolean).join(" · "),
        icon: callDestinations.tool.icon,
      })), (tool) => { void apply(destination, { tool: tool.slug }); }).open();
      return;
    }
    const workflows = await plugin.workflows.listWorkflows();
    if (!workflows.length) {
      new Notice(t("wf.noWorkflows"));
      return;
    }
    new WorkflowPicker(plugin.app, t("wf.pickWorkflow"), workflows.map((entry) => ({
      value: entry,
      title: entry.workflow,
      detail: entry.path,
      icon: callDestinations.call.icon,
    })), (entry) => { void apply(destination, { workflow: entry.workflow }); }).open();
  };

  select.onchange = () => {
    const destination = select.value as CallDestination;
    select.value = current;
    if (destination === current) return;
    new ConfirmMessageModal(
      plugin.app,
      t("wf.insp.changeDestination"),
      t("wf.insp.destinationConfirmBody", {
        current: callDestinations[current].label,
        destination: callDestinations[destination].label,
      }),
      t("wf.insp.changeDestination"),
      () => { void pick(destination).catch(fail); },
      true,
    ).open();
  };
}
