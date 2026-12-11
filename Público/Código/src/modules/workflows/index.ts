/**
 * Puerta pública del módulo de workflows (P240). `main.ts`, `host/` y los
 * demás módulos importan solo desde aquí (o desde `model.ts`, su parte pura).
 */
export * from "./model";
export type { NodeSelection, WorkflowHost } from "./host";
export { registerWorkflowCommands } from "./editor/commands";
export { registerWorkflowEditor, WORKFLOW_EDITOR_VIEW, WorkflowFileView } from "./editor/view";
export { WorkflowController } from "./engine/controller";
export { registerFileOpenEvents } from "./engine/register-file-open";
export { registerLogicalWorkflowCommands } from "./lifecycle/commands";
export { WorkflowCard } from "./ui/card/card";
export { promptCustomEvent } from "./ui/custom-event";
export { INSPECTOR_VIEW_TYPE, WorkflowInspectorView } from "./ui/inspector/inspector";
export type { NodeEditor } from "./ui/inspector/node-editor";
export { isWorkflowGraphPath, shouldShowInspector } from "./ui/inspector/open-policy";
export { WorkflowPicker, type WorkflowChoice } from "./shared/picker";
