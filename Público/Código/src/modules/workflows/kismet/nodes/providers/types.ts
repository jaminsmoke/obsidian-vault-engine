import type { NodeFamily } from "../definition";
import type { WorkflowNode } from "../types";

/**
 * Registro de proveedores de integración (P269). Un proveedor agrupa sus
 * nodos, dice si está disponible y, si no, por qué. El núcleo consulta el
 * registro; añadir uno nuevo no cambia el motor ni la paleta.
 */
export type ProviderHost = {
  /** Hay catálogo de Composio cargado (clave válida y conexión activa). */
  composioReady: boolean;
  /** El plugin de Dataview está activo. */
  dataview: boolean;
  /** El plugin de Templater está activo. */
  templater: boolean;
};

/** `reason` es una clave de i18n: el llamador decide cuándo traducirla. */
export type ProviderAvailability = { available: boolean; reason?: string };

export type ProviderDefinition = {
  /** Familia de la paleta que ocupa el proveedor. */
  id: NodeFamily;
  /** Nombre traducido del proveedor. */
  title: string;
  /** Tipos de nodo que aporta. */
  nodes: readonly WorkflowNode["type"][];
  availability: (host: ProviderHost) => ProviderAvailability;
};
