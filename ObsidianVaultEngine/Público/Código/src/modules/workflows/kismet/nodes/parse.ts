import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { parseCallNode } from "./families/call/parse";
import { parseControlNode } from "./families/control/parse";
import { parseEventNode } from "./families/event/parse";
import { parseOutputNode } from "./families/output/parse";
import { parseDataNode } from "./families/data/parse";
import { parseVaultNode } from "./families/vault/parse";
import { parseVariableNode } from "./families/variable/parse";
import { parseProviderNode } from "./providers/parse";
import { string } from "./fields";
import type { WorkflowNode } from "./types";

/**
 * Valida un nodo leído del `.workflow`. Comprueba lo común (`id`, `label`) y
 * delega en el parser de su familia (`families/<familia>/parse.ts`).
 */
export function parseWorkflowNode(data: unknown): WorkflowNode {
  if (!isRecord(data)) throw new Error(t("wfe.expectedNode"));
  const id = string(data.id);
  if (!id || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id)) {
    throw new Error(t("wfe.nodeIdInvalid"));
  }
  const label = string(data.label);
  const type = data.type;
  switch (type) {
    case "start":
    case "event":
      return parseEventNode(data, id, label, type === "start");
    case "call":
    case "tool":
    case "account":
    case "dataview":
    case "templater":
      return parseCallNode(type, data, id, label);
    case "if":
    case "for":
    case "switch":
    case "sequence":
    case "delay":
    case "break":
    case "continue":
    case "try":
      return parseControlNode(type, data, id, label);
    case "data":
      return parseDataNode(data, id, label);
    case "vault":
      return parseVaultNode(data, id, label);
    case "set":
    case "get":
      return parseVariableNode(type, data, id, label);
    case "provider":
      return parseProviderNode(data, id, label);
    case "print":
    case "return":
    case "notice":
      return parseOutputNode(type, data, id, label);
    default:
      throw new Error(t("wfe.unknownNodeType", { id }));
  }
}
