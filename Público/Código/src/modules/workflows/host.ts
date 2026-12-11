import type { Plugin } from "obsidian";
import type { VaultEngineSettings } from "../../core/plugin-settings";
import type { ComposioClient, ComposioTool } from "../../integrations/others/composio/client";
import type { ExecutionLog } from "../../integrations/others/composio/execution/execution-log";
import type { ProjectVaultSnapshot } from "../vault-system";
import type { WorkflowFileView } from "./kismet/editor/view";
import type { WorkflowController } from "./engine/controller";

/** Nodo elegido en un workflow abierto; sin `nodeId` vuelve a la vista del workflow. */
export type NodeSelection = { path: string; nodeId?: string };

/**
 * Lo que el módulo de workflows necesita del plugin (P240). Sustituye a
 * `import type VaultEnginePlugin from "main"`: el módulo no conoce la clase
 * del plugin, solo este contrato, y `main.ts` lo cumple de forma estructural.
 */
export interface WorkflowHost extends Pick<Plugin, "app" | "addCommand" | "registerEvent" | "registerView" | "registerExtensions" | "register" | "registerInterval"> {
  settings: VaultEngineSettings;
  client: ComposioClient;
  executionLog: ExecutionLog;
  projectVault: ProjectVaultSnapshot | null;
  workflows: WorkflowController;
  tools: ComposioTool[];
  refreshTools(force?: boolean): Promise<ComposioTool[]>;
  triggerEvent: WorkflowController["triggerEvent"];
  workflowEditor(path: string): WorkflowFileView | undefined;
  inspectWorkflow(path?: string, nodeId?: string): Promise<void>;
  refreshWorkflowInspector(path: string, nodeId?: string | null): Promise<void>;
  followWorkflowSelection(selection: NodeSelection): Promise<void>;
  inspectorSelection(path: string): string | undefined;
  selectWorkflowNode(path: string, nodeId: string): boolean;
  workflowInspectorClosed(path?: string): void;
}
