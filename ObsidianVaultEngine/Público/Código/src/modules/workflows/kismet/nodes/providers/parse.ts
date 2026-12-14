import { isRecord } from "../../../../../core/data/guards";
import { t } from "../../../../../core/i18n";
import { string } from "../fields";
import type { ProviderNode } from "../types";
import { providerList, providerNodeFor } from "./registry";
import type { ProviderDefinition } from "./types";

/**
 * Lee un nodo de proveedor (P272). El núcleo valida lo común y delega en el
 * `parse` del proveedor, si lo tiene.
 */
export function parseProviderNode(
  data: Record<string, unknown>,
  id: string,
  label: string | undefined,
  providers: readonly ProviderDefinition[] = providerList,
): ProviderNode {
  const provider = string(data.provider);
  const op = string(data.op);
  if (!provider || !op) throw new Error(t("wfe.providerNodeMissing", { id }));
  const spec = providerNodeFor(provider, op, providers);
  if (!spec) throw new Error(t("wfe.providerNodeUnknown", { id, provider, op }));
  const values = isRecord(data.values) ? data.values : undefined;
  const generic: ProviderNode = { id, type: "provider", provider, op, values };
  if (label) generic.label = label;
  return spec.parse ? spec.parse(data, id, label) : generic;
}
