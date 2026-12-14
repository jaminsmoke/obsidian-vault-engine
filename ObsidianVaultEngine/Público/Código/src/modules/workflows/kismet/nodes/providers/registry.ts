import type { FamilyDefinition, NodeFamily } from "../definition";
import type { WorkflowNode } from "../types";
import { composioProvider } from "./composio";
import { dataviewProvider } from "./dataview";
import { httpProvider } from "./http";
import { mcpProvider } from "./mcp";
import { templaterProvider } from "./templater";
import type {
  ProviderAvailability, ProviderDefinition, ProviderHost, ProviderNodeDefinition,
} from "./types";

/** Proveedores en el orden de la paleta. Un proveedor nuevo se añade aquí. */
export const providerList: readonly ProviderDefinition[] = [
  composioProvider, dataviewProvider, templaterProvider, httpProvider, mcpProvider,
];

/** Familias que aportan los proveedores, en el orden de la paleta. */
export const providerFamilies: FamilyDefinition[] = providerList.map((provider) => provider.family);

/** Proveedor de una familia de la paleta, si la ocupa alguno. */
export function providerFor(
  family: NodeFamily, providers: readonly ProviderDefinition[] = providerList,
): ProviderDefinition | undefined {
  return providers.find((provider) => provider.id === family);
}

/** Proveedor que aporta un tipo de nodo. */
export function providerForNode(
  type: WorkflowNode["type"], providers: readonly ProviderDefinition[] = providerList,
): ProviderDefinition | undefined {
  if (type === "provider") return undefined;
  return providers.find((provider) => provider.family.nodes.some((node) => node.type === type));
}

/** Nodo declarado por un proveedor, por su `op` (P272). */
export function providerNodeFor(
  providerId: string,
  op: string,
  providers: readonly ProviderDefinition[] = providerList,
): ProviderNodeDefinition | undefined {
  return providers.find((provider) => provider.id === providerId)
    ?.nodes?.find((node) => node.op === op);
}

/**
 * Motivo (clave i18n) por el que el proveedor de este nodo no está disponible,
 * o `undefined` si lo está o el nodo no es de un proveedor (P269).
 */
export function providerReasonForNode(
  type: WorkflowNode["type"], host: ProviderHost, providers: readonly ProviderDefinition[] = providerList,
): string | undefined {
  const provider = providerForNode(type, providers);
  if (!provider) return undefined;
  const status = provider.availability(host);
  return status.available ? undefined : status.reason;
}

/** Disponibilidad de cada proveedor con el host actual, por familia. */
export function providerAvailability(
  host: ProviderHost, providers: readonly ProviderDefinition[] = providerList,
): Record<string, ProviderAvailability> {
  return Object.fromEntries(providers.map((provider) => [provider.id, provider.availability(host)]));
}
