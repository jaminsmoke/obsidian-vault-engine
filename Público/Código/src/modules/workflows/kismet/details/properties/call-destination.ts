import { Notice } from "obsidian";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { ConfirmMessageModal } from "../../../../../ui/modals";
import { destinationPatch, type DestinationChoice } from "../../nodes/families/call/destination";
import {
  callDestinationList, callDestinations, isCallNode, type CallDestination,
} from "../../nodes/families/call/presentation";
import { isWorkflowWriteTool, workflowSelectableTools } from "../../nodes/families/call/read-tools";
import { WorkflowPicker } from "../../../shared/picker";
import { selectControl } from "../ui/controls";
import type { PropertyContext } from "./context";
import { property } from "./field";

/**
 * Selector común de la familia Llamada. Al cambiar de destino reescribe el tipo
 * de la tarjeta con los valores mínimos del destino nuevo; conserva id, etiqueta
 * y posición (P249: fila de propiedad, se guarda tras confirmar y elegir).
 */
export function callDestinationProperty(parent: HTMLElement, context: PropertyContext): void {
  const { node, plugin } = context;
  if (!isCallNode(node)) return;
  const current = node.type;
  const { control } = property<CallDestination>(parent, context, {
    key: "type", label: t("wf.details.callDestination"), noReset: true,
    control: (cell) => {
      const select = selectControl(cell, {
        value: current, choices: callDestinationList.map((value) => [value, callDestinations[value].label] as const),
      });
      select.el.addEventListener("change", () => onPick(select.get()));
      return select;
    },
  });

  const fail = (error: unknown): void => {
    control.set(current);
    new Notice(errorMessage(error));
  };

  const apply = async (destination: CallDestination, choice: DestinationChoice = {}): Promise<void> => {
    try {
      await context.commit(
        destinationPatch(node, destination, choice),
        t("wf.details.destinationChanged", { destination: callDestinations[destination].label }),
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

  function onPick(destination: CallDestination): void {
    control.set(current);
    if (destination === current) return;
    new ConfirmMessageModal(
      plugin.app,
      t("wf.details.changeDestination"),
      t("wf.details.destinationConfirmBody", {
        current: callDestinations[current].label,
        destination: callDestinations[destination].label,
      }),
      t("wf.details.changeDestination"),
      () => { void pick(destination).catch(fail); },
      true,
    ).open();
  }
}
