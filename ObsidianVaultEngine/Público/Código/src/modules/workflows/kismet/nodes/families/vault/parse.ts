import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import type { VaultType } from "../../../../../vault-system";
import { string } from "../../fields";
import type { VaultNode, WorkflowNode } from "../../types";
import { isVaultOp, vaultSpec, type VaultSetting } from "./ops";

const SUBVAULT_ALIASES: Record<string, VaultType> = {
  documental: "documental",
  código: "codigo",
  codigo: "codigo",
  code: "codigo",
  lógica: "logica",
  logica: "logica",
  logic: "logica",
};

/** Tipo de subbóveda escrito como id (`logica`) o como nombre de carpeta (`Lógica`). */
function parseSubvaultKind(value: unknown): VaultType | undefined {
  if (typeof value !== "string") return undefined;
  return SUBVAULT_ALIASES[value.trim().toLowerCase()];
}

function setting(node: VaultNode, data: Record<string, unknown>, key: VaultSetting, id: string): void {
  const value = data[key];
  if (value === undefined) return;
  const bad = () => new Error(t("wfe.vault.setting", { id, setting: key }));
  switch (key) {
    case "name":
    case "pattern":
    case "extension": {
      const text = string(value);
      if (!text) throw bad();
      node[key] = text;
      return;
    }
    case "subvault": {
      const kind = parseSubvaultKind(value);
      if (!kind) throw bad();
      node.subvault = kind;
      return;
    }
    case "recursive":
    case "overwrite":
      if (typeof value !== "boolean") throw bad();
      node[key] = value;
      return;
    case "confirm":
      if (typeof value !== "boolean") throw bad();
      node.confirm = value;
      return;
    default: {
      const _exhaustive: never = key;
      throw new Error(t("wfe.vault.setting", { id, setting: _exhaustive }));
    }
  }
}

/** Nodo de la familia Vault (P261): `op`, ajustes de esa operación y valores de pin. */
export function parseVaultNode(data: Record<string, unknown>, id: string, label: string | undefined): WorkflowNode {
  if (!isVaultOp(data.op)) throw new Error(t("wfe.vault.op", { id }));
  const spec = vaultSpec(data.op);
  const node: VaultNode = { id, label, type: "vault", op: data.op };
  for (const key of spec.settings) setting(node, data, key, id);
  for (const key of spec.required ?? []) {
    if (node[key] === undefined) throw new Error(t("wfe.vault.required", { id, setting: key }));
  }
  if (data.values !== undefined) {
    if (!isRecord(data.values)) throw new Error(t("wfe.vault.values", { id }));
    const inputs = new Set(spec.inputs(node).map((pin) => pin.key));
    for (const key of Object.keys(data.values)) {
      if (!inputs.has(key)) throw new Error(t("wfe.vault.unknownValue", { id, pin: key }));
    }
    node.values = { ...data.values };
  }
  return node;
}
