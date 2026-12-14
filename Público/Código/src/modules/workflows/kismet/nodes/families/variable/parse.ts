import { t } from "../../../../../../core/i18n";
import { isSharedName } from "../../../../../../modules/workflows/engine/shared-variables";
import { string } from "../../fields";
import type { WorkflowNode } from "../../types";

/**
 * Nodos de la familia Variable: `set` guarda un valor en `vars.<name>` (escrito
 * en `value` o por su cable de datos, P257) y `get` lo lee como nodo puro.
 * Con `shared: true` el valor vive en `variables.json` de la zona (P271).
 */
export function parseVariableNode(
  type: "set" | "get", data: Record<string, unknown>, id: string, label: string | undefined,
): WorkflowNode {
  const name = string(data.name) ?? "";
  const shared = data.shared === true;
  const valid = shared
    ? isSharedName(name)
    : /^[a-z][a-z0-9_]*$/.test(name) && name.length <= 64;
  if (!name || !valid) throw new Error(t("wfe.setName", { id }));
  const node = shared ? { id, label, type, name, shared: true } : { id, label, type, name };
  if (type === "get") return node;
  return data.value === undefined ? node : { ...node, value: data.value };
}
