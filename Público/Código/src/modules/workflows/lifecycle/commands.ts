import { Notice } from "obsidian";
import { t } from "../../../core/i18n";
import type { WorkflowHost } from "../host";
import {
  canUseLogicalWorkflows,
  createLogicalWorkflow,
  createLogicalWorkpage,
  defaultLogicalFolder,
  openCreatedFile,
  openCreatedWorkflow,
} from "./create";
import { CreateWorkflowModal } from "./modals/create-workflow";
import { CreateWorkpageModal } from "./modals/create-workpage";

function ensureLogicalReady(plugin: WorkflowHost): boolean {
  if (canUseLogicalWorkflows(plugin.settings)) return true;
  new Notice(t("ws.needKey"));
  return false;
}

/** Comandos para crear workflows y work pages bajo Lógica. */
export function registerLogicalWorkflowCommands(plugin: WorkflowHost): void {
  plugin.addCommand({
    id: "create-logical-workflow",
    name: t("ws.cmdCreateWorkflow"),
    callback: () => {
      if (!ensureLogicalReady(plugin)) return;
      const initial = defaultLogicalFolder(plugin.app);
      new CreateWorkflowModal(plugin.app, initial, async (opts) => {
        const { workflowPath } = await createLogicalWorkflow(plugin.app, opts);
        new Notice(t("ws.workflowCreated", { path: workflowPath }));
        await openCreatedWorkflow(plugin.app, workflowPath);
      }).open();
    },
  });

  plugin.addCommand({
    id: "create-logical-workpage",
    name: t("ws.cmdCreateWorkpage"),
    callback: () => {
      if (!ensureLogicalReady(plugin)) return;
      const initial = defaultLogicalFolder(plugin.app);
      new CreateWorkpageModal(plugin.app, initial, async (opts) => {
        const { workpagePath } = await createLogicalWorkpage(plugin.app, opts);
        new Notice(t("ws.workpageCreated", { path: workpagePath }));
        await openCreatedFile(plugin.app, workpagePath);
      }).open();
    },
  });
}
