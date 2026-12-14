import { Notice } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowHost } from "../../host";
import { eventKindList, eventKinds } from "../nodes/families/event/presentation";
import type { NodeDefinition } from "../nodes/library";
import { isWorkflowWriteTool, workflowSelectableTools } from "../nodes/families/call/read-tools";
import type { DataOp } from "../nodes/families/data/ops";
import type { VaultOp } from "../nodes/families/vault/ops";
import type { EventKind } from "../nodes/types";
import {
  buildFamilyTypeChoices,
  buildFirstStepChoices,
  setProviderHost,
  type FirstStepChoice,
} from "./node-picker-choices";
import { WorkflowPicker } from "../../shared/picker";

export type NodeChoice = {
  definition: NodeDefinition;
  tool?: { slug: string; name: string };
  workflow?: string;
  event?: EventKind;
  data?: DataOp;
  vault?: VaultOp;
};

function toPickerChoice(choice: FirstStepChoice) {
  return {
    value: choice,
    title: choice.title,
    detail: choice.detail,
    icon: choice.icon,
    searchText: choice.searchText,
  };
}

export function pickWorkflowNode(plugin: WorkflowHost, pick: (choice: NodeChoice) => void): void {
  // P269: el selector avisa de los proveedores sin conexión o sin plugin.
  setProviderHost(plugin);
  openFirstStep(plugin, pick);
}

function openFirstStep(plugin: WorkflowHost, pick: (choice: NodeChoice) => void): void {
  new WorkflowPicker(
    plugin.app,
    t("wf.pickFamily"),
    buildFirstStepChoices().map(toPickerChoice),
    (choice) => {
      // Proveedor sin conexión o sin plugin: se avisa y no se crea nada (P269).
      if (choice.unavailable) { new Notice(choice.unavailable); return; }
      if (choice.kind === "family") {
        openFamilyStep(plugin, choice.family, pick);
        return;
      }
      if (choice.definition && choice.event) {
        pick({ definition: choice.definition, event: choice.event });
        return;
      }
      if (choice.definition && choice.data) {
        pick({ definition: choice.definition, data: choice.data });
        return;
      }
      if (choice.definition && choice.vault) {
        pick({ definition: choice.definition, vault: choice.vault });
        return;
      }
      if (choice.definition) {
        void pickSettings(plugin, choice.definition, pick, () => openFirstStep(plugin, pick))
          .catch((error: unknown) => new Notice(errorMessage(error)));
      }
    },
  ).open();
}

function openFamilyStep(
  plugin: WorkflowHost,
  family: FirstStepChoice["family"],
  pick: (choice: NodeChoice) => void,
): void {
  new WorkflowPicker(
    plugin.app,
    t("wf.pickNode"),
    buildFamilyTypeChoices(family).map(toPickerChoice),
    (choice) => {
      if (choice.unavailable) { new Notice(choice.unavailable); return; }
      if (!choice.definition) return;
      if (choice.event) {
        pick({ definition: choice.definition, event: choice.event });
        return;
      }
      if (choice.data) {
        pick({ definition: choice.definition, data: choice.data });
        return;
      }
      if (choice.vault) {
        pick({ definition: choice.definition, vault: choice.vault });
        return;
      }
      void pickSettings(plugin, choice.definition, pick, () => openFamilyStep(plugin, family, pick))
        .catch((error: unknown) => new Notice(errorMessage(error)));
    },
    () => openFirstStep(plugin, pick),
  ).open();
}

async function pickSettings(
  plugin: WorkflowHost,
  definition: NodeDefinition,
  pick: (choice: NodeChoice) => void,
  onBack: () => void,
) {
  switch (definition.type) {
    case "event":
      new WorkflowPicker(
        plugin.app,
        t("wf.pickEvent"),
        eventKindList.map((value) => {
          const { title, help, icon } = eventKinds[value];
          return { value, title, detail: help, icon };
        }),
        (event) => pick({ definition, event }),
        onBack,
      ).open();
      break;
    case "tool": {
      const allowWrite = plugin.settings.allowWriteActions;
      let tools = workflowSelectableTools(plugin.tools, allowWrite);
      if (!tools.length) {
        tools = workflowSelectableTools(await plugin.refreshTools(), allowWrite);
      }
      if (!tools.length) {
        new Notice(t("wf.noReadTools"));
        onBack();
        return;
      }
      new WorkflowPicker(
        plugin.app,
        t("wf.pickTool"),
        tools.map((tool) => ({
          value: tool,
          title: tool.name || tool.slug,
          detail: [
            tool.toolkit?.name,
            tool.slug,
            allowWrite && isWorkflowWriteTool(tool) ? t("wf.toolWrites") : undefined,
          ].filter(Boolean).join(" · "),
          icon: definition.icon,
        })),
        (tool) => pick({ definition, tool }),
        onBack,
      ).open();
      break;
    }
    case "call": {
      const workflows = await plugin.workflows.listWorkflows();
      if (!workflows.length) {
        new Notice(t("wf.noWorkflows"));
        onBack();
        return;
      }
      new WorkflowPicker(
        plugin.app,
        t("wf.pickWorkflow"),
        workflows.map((entry) => ({
          value: entry,
          title: entry.workflow,
          detail: entry.path,
          icon: definition.icon,
        })),
        (entry) => pick({ definition, workflow: entry.workflow }),
        onBack,
      ).open();
      break;
    }
    default:
      pick({ definition });
  }
}
