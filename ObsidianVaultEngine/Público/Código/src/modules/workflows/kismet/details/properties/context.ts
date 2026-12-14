import type { WorkflowHost } from "../../../host";
import type { Draft } from "../../editor/scene/document";
import type { EventNode, WorkflowNode } from "../../nodes/types";
import type { SectionMemory } from "../ui/state";

/** Lo que necesita cada familia para pintar y guardar sus propiedades (P249). */
export type PropertyContext = {
  node: WorkflowNode;
  /** Configuración YAML tal como está en la tarjeta. */
  raw: Record<string, unknown>;
  draft: Draft;
  path: string;
  plugin: WorkflowHost;
  /** Evento del workflow que declara `vars` y entradas, si hay. */
  start?: EventNode;
  memory: SectionMemory;
  /** Valida el nodo resultante y guarda el cambio; lanza con el mensaje para la fila. */
  commit: (patch: Record<string, unknown>, notice?: string) => Promise<void>;
  parseYaml: (source: string) => unknown;
  stringifyYaml: (value: unknown) => string;
  /** Se desactivan mientras el workflow se ejecuta. */
  lockable: Array<{ setDisabled(disabled: boolean): void }>;
  /** Dato que dejó este nodo en la última ejecución, si la hubo (P268). */
  lastData?: unknown;
};

/** Clave de memoria de una sección: `tipo:sección`, igual para todos los nodos del tipo. */
export function sectionKey(context: PropertyContext, section: string): string {
  return `${context.node.type}:${section}`;
}
