import { t } from "../../../../../../core/i18n";
import type { WorkflowNode } from "../../types";

/** Los cuatro tipos que forman la familia Llamada. */
export type CallDestination = "tool" | "call" | "dataview" | "templater";
export type CallFamilyNode = Extract<WorkflowNode, { type: CallDestination }>;

export const callDestinationList: CallDestination[] = ["tool", "call", "dataview", "templater"];

/** Nombre corto del destino para la cabecera y el selector. */
export const callDestinations: Record<CallDestination, { get label(): string; get short(): string; icon: string }> = {
  tool: {
    get label() { return t("wf.destination.tool"); },
    get short() { return t("wf.destination.tool.short"); },
    icon: "plug",
  },
  call: {
    get label() { return t("wf.destination.workflow"); },
    get short() { return t("wf.destination.workflow"); },
    icon: "workflow",
  },
  dataview: {
    get label() { return t("wf.destination.dataview"); },
    get short() { return t("wf.destination.dataview"); },
    icon: "database",
  },
  templater: {
    get label() { return t("wf.destination.templater"); },
    get short() { return t("wf.destination.templater"); },
    icon: "file-plus",
  },
};

export function isCallNode(node: WorkflowNode): node is CallFamilyNode {
  return callDestinationList.includes(node.type as CallDestination);
}
