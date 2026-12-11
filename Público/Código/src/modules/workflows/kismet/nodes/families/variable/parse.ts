import { t } from "../../../../../../core/i18n";
import { string } from "../../fields";
import type { WorkflowNode } from "../../types";

/** Nodo `set`: guarda un valor en `vars.<name>`. */
export function parseVariableNode(data: Record<string, unknown>, id: string, label: string | undefined): WorkflowNode {
  const name = string(data.name);
  if (!name || !/^[a-z][a-z0-9_]*$/.test(name) || name.length > 64) {
    throw new Error(t("wfe.setName", { id }));
  }
  if (data.value === undefined) throw new Error(t("wfe.setValue", { id }));
  return { id, label, type: "set", name, value: data.value };
}
