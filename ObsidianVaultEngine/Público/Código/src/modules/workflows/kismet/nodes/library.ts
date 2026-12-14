import { openWorkflowFence } from "../../shared/fence";
import type { FamilyDefinition, NodeDefinition, NodeFamily, NodeKind } from "./definition";
import { providerFamilies } from "./providers/registry";
import { controlFamily } from "./families/control";
import { eventFamily, eventSubtypes } from "./families/event";
import { outputFamily, providerNode } from "./families/output";
import { variableFamily } from "./families/variable";
import { dataFamily } from "./families/data";
import { dataGroups, type DataOp } from "./families/data/ops";
import { vaultFamily } from "./families/vault";
import { vaultGroups, type VaultOp } from "./families/vault/ops";
import type { EventKind } from "./types";

export type { NodeDefinition, NodeFamily, NodeKind } from "./definition";

/**
 * Familias en el orden de la paleta: el núcleo y después los proveedores
 * (Composio, Dataview y Templater). Un proveedor nuevo entra por su registro
 * sin tocar esta lista (P269).
 */
export const familyList: FamilyDefinition[] = [
  eventFamily, variableFamily, vaultFamily, dataFamily, controlFamily, outputFamily,
  ...providerFamilies,
];

export const nodeFamilies = Object.fromEntries(familyList.map((family) => [family.id, family])) as
  Record<NodeFamily, FamilyDefinition>;

const nodeOrder: NodeKind[] = [
  "event", "tool", "account", "dataview", "templater", "for", "set", "get", "data", "vault", "if",
  "switch", "sequence", "delay", "break", "continue", "try", "call", "print", "return", "notice",
  "provider",
];
const allNodes = familyList.flatMap((family) => family.nodes);

/** Registro central: un `NodeDefinition` por `NodeKind`, declarado en `families/*`. */
export const nodeLibrary = Object.fromEntries(
  nodeOrder.map((type) => [
    type,
    type === "provider"
      ? providerNode
      : allNodes.find((definition) => definition.type === type),
  ]),
) as Record<NodeKind, NodeDefinition>;

/** Acento de cada icono de cabecera (`glyph`) de tipos y subtipos de Evento. */
export const glyphAccents: Record<string, number> = Object.fromEntries([
  ...allNodes.map((definition) => [definition.glyph, definition.accent] as const),
  ...Object.values(eventSubtypes).map((subtype) => [subtype.glyph, subtype.accent] as const),
  ...dataGroups.map((group) => [`data-${group}`, dataFamily.accent] as const),
  ...vaultGroups.map((group) => [`vault-${group}`, vaultFamily.accent] as const),
]);

export function nextNodeId(type: NodeKind, taken: ReadonlySet<string>): string {
  const prefix = nodeLibrary[type].prefix;
  if (!taken.has(prefix)) return prefix;
  let suffix = 2;
  while (taken.has(`${prefix}-${suffix}`)) suffix++;
  return `${prefix}-${suffix}`;
}

export function createNodeText(
  type: NodeKind, id: string, tool?: { slug: string; name: string }, workflow?: string,
  eventKind: EventKind = "manual", dataOp?: DataOp, vaultOp?: VaultOp,
): string {
  return createNodeTextFor(nodeLibrary[type], id, tool, workflow, eventKind, dataOp, vaultOp);
}

/**
 * Texto de una tarjeta a partir de la definición elegida (P277): dos tarjetas
 * del mismo tipo `provider` escriben cuerpos distintos.
 */
export function createNodeTextFor(
  definition: NodeDefinition, id: string, tool?: { slug: string; name: string }, workflow?: string,
  eventKind: EventKind = "manual", dataOp?: DataOp, vaultOp?: VaultOp,
): string {
  const body = definition.body({ id, tool, workflow, eventKind, dataOp, vaultOp });
  return openWorkflowFence(`type: ${definition.type}`, `id: ${id}`, ...body);
}
