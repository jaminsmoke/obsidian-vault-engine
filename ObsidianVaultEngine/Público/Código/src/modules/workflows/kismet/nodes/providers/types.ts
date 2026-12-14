import type { FamilyDefinition, NodeFamily } from "../definition";
import type { PinType } from "../pin-types";
import type { ProviderNode } from "../types";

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

/** Pin declarado por un nodo de proveedor, en orden de fila. */
type ProviderPin = {
  key: string;
  label: string;
  direction: "input" | "output";
  type: PinType;
};

/** Petición HTTP que pide un nodo de proveedor (P277). */
export type ProviderRequest = {
  url: string;
  method: string;
  headers?: Record<string, string>;
  body?: string;
};

/** Respuesta HTTP ya leída a texto. */
export type ProviderResponse = {
  status: number;
  headers: Record<string, string>;
  text: string;
};

/** Servidor MCP configurado en Ajustes (P278). */
export type ProviderServer = {
  name: string;
  url: string;
  /** Token de la cabecera de autorización; nunca va en el workflow. */
  token?: string;
};

/** Lo que recibe `run`: los valores de sus pines (cable o escrito) y el dato de flujo. */
export type ProviderRunContext = {
  values: Record<string, unknown>;
  item: unknown;
  /** Transporte HTTP del host. Sin permiso en Ajustes llega vacío. */
  request?: (request: ProviderRequest) => Promise<ProviderResponse>;
  /** Permiso para peticiones que modifican. */
  allowWrites?: boolean;
  /** Servidores MCP de Ajustes; vacío si el permiso está apagado. */
  mcpServers?: () => ProviderServer[];
};

/**
 * Nodo que aporta un proveedor (P272). Las tres piezas son opcionales: sin
 * `run` el nodo solo se lee y se dibuja.
 */
export type ProviderNodeDefinition = {
  op: string;
  title: string;
  /** Icono Lucide de la tarjeta y del panel. */
  icon?: string;
  /** Acento de la cabecera (RGB). */
  accent?: number;
  /** Campos que pinta el panel Details, en orden. */
  fields?: readonly { key: string; label: string }[];
  parse?: (data: Record<string, unknown>, id: string, label: string | undefined) => ProviderNode;
  pins?: (node: ProviderNode) => ProviderPin[];
  run?: (node: ProviderNode, context: ProviderRunContext) => unknown;
};

export type ProviderDefinition = {
  /** Familia de la paleta que ocupa el proveedor. */
  id: NodeFamily;
  /** Nombre traducido del proveedor. */
  title: string;
  /** Familia que el proveedor aporta a la paleta, con sus nodos. */
  family: FamilyDefinition;
  availability: (host: ProviderHost) => ProviderAvailability;
  /** Nodos propios del proveedor, por `op` (P272). */
  nodes?: readonly ProviderNodeDefinition[];
};
