import type { NodeFamily } from "../definition";
import type { WorkflowNode } from "../types";
import { composioProvider, dataviewProvider, templaterProvider } from "./installed";
import type { ProviderAvailability, ProviderDefinition, ProviderHost } from "./types";

/** Proveedores en el orden de la paleta. Un proveedor nuevo se añade aquí. */
export const providerList: readonly ProviderDefinition[] = [
  composioProvider, dataviewProvider, templaterProvider,
];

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
  return providers.find((provider) => provider.nodes.includes(type));
}

/** Disponibilidad de cada proveedor con el host actual, por familia. */
export function providerAvailability(
  host: ProviderHost, providers: readonly ProviderDefinition[] = providerList,
): Record<string, ProviderAvailability> {
  return Object.fromEntries(providers.map((provider) => [provider.id, provider.availability(host)]));
}
