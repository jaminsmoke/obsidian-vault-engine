import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../parse";
import type { CallDestination, CallFamilyNode } from "./presentation";

export type DestinationChoice = { tool?: string; workflow?: string };

/** Configuración mínima válida de cada destino al cambiar el tipo de la tarjeta. */
const defaults: Record<CallDestination, Record<string, unknown>> = {
  tool: { type: "tool", args: {} },
  call: { type: "call", with: {} },
  dataview: { type: "dataview", query: "LIST" },
  templater: { type: "templater", template: "Plantillas/Nota.md" },
};

/** Campos que pertenecen a algún destino y se borran al cambiar de tipo. */
const destinationFields = [
  "tool", "account", "args", "paginate",
  "workflow", "with", "output",
  "query", "limit", "origin",
  "template", "folder", "name", "open",
] as const;

/**
 * Cambio de destino: reescribe el tipo y deja solo los campos del destino nuevo.
 * Conserva el id y la etiqueta porque no entran en el parche. El guardado fusiona
 * el parche con la tarjeta y borra las claves con valor `undefined`.
 */
export function destinationPatch(
  node: CallFamilyNode, destination: CallDestination, choice: DestinationChoice = {},
): Record<string, unknown> {
  if (destination === "tool" && !choice.tool) throw new Error(t("wf.chooseTool"));
  if (destination === "call" && !choice.workflow) throw new Error(t("wf.chooseWorkflow"));
  const patch: Record<string, unknown> = { ...defaults[destination] };
  if (choice.tool) patch.tool = choice.tool;
  if (choice.workflow) patch.workflow = choice.workflow;
  for (const field of destinationFields) {
    if (!(field in patch)) patch[field] = undefined;
  }
  parseWorkflowNode({ id: node.id, ...(node.label ? { label: node.label } : {}), ...patch });
  return patch;
}
