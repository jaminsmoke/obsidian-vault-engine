import type { ProviderNode } from "../types";
import { providerList, providerNodeFor } from "./registry";
import type { ProviderDefinition, ProviderNodeDefinition } from "./types";

/** Icono, acento, título y campos que el proveedor declara para su nodo (P272). */
export function providerPresentation(
  node: ProviderNode,
  providers: readonly ProviderDefinition[] = providerList,
): Pick<ProviderNodeDefinition, "icon" | "accent" | "title" | "fields"> | undefined {
  return providerNodeFor(node.provider, node.op, providers);
}
