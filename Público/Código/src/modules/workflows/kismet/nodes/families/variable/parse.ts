import { t } from "../../../../../../core/i18n";
import { string } from "../../fields";
import type { WorkflowNode } from "../../types";

/**
 * Nodos de la familia Variable: `set` guarda un valor en `vars.<name>` (escrito
 * en `value` o por su cable de datos, P257) y `get` lo lee como nodo puro.
 */
export function parseVariableNode(
  type: "set" | "get", data: Record<string, unknown>, id: string, label: string | undefined,
): WorkflowNode {
  const name = string(data.name);
  if (!name || !/^[a-z][a-z0-9_]*$/.test(name) || name.length > 64) {
    throw new Error(t("wfe.setName", { id }));
  }
  if (type === "get") return { id, label, type, name };
  return data.value === undefined ? { id, label, type, name } : { id, label, type, name, value: data.value };
}
