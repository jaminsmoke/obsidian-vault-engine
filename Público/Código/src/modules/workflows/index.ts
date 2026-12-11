/**
 * Puerta pública del módulo de workflows (P240). `main.ts`, `host/` y los
 * demás módulos importan solo desde aquí (o desde `model.ts`, su parte pura).
 */
export * from "./model";
export type { NodeSelection, WorkflowHost } from "./host";
export { registerWorkflowCommands } from "./kismet/editor/commands";
export { registerWorkflowEditor, WORKFLOW_EDITOR_VIEW, WorkflowFileView } from "./kismet/editor/view";
export { WorkflowController } from "./engine/controller";
export { registerWorkflowTriggers } from "./engine/register-triggers";
export { registerLogicalWorkflowCommands } from "./lifecycle/commands";
export { WorkflowCard } from "./panels/card/card";
export { promptCustomEvent } from "./panels/custom-event";
export { INSPECTOR_VIEW_TYPE, WorkflowInspectorView } from "./kismet/inspector/inspector";
export type { NodeEditor } from "./kismet/inspector/node-editor";
export { isWorkflowGraphPath, shouldShowInspector } from "./kismet/inspector/open-policy";
export { WorkflowPicker, type WorkflowChoice } from "./shared/picker";
