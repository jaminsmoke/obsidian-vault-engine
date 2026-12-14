import type { DataOp } from "./families/data/ops";
import type { VaultOp } from "./families/vault/ops";
import type { EventKind, WorkflowNode } from "./types";
import type { PaletteFamily } from "./node-palette";

export type NodeKind = WorkflowNode["type"];
export type NodeFamily = PaletteFamily;

/** Datos con los que se crea una tarjeta nueva (paleta, plantillas). */
type NodeCreation = {
  id: string;
  tool?: { slug: string; name: string };
  workflow?: string;
  eventKind?: EventKind;
  /** Operación de Datos ya elegida en la paleta (P258). */
  dataOp?: DataOp;
  /** Operación de Vault ya elegida en la paleta (P261). */
  vaultOp?: VaultOp;
};

/**
 * Contrato declarativo de un tipo de nodo (P242). Cada familia en
 * `families/<familia>` declara sus tipos (`index.ts`) y los valida
 * (`parse.ts`); `library.ts` los reúne en el registro central. El formulario
 * del panel Details y el ejecutor siguen en `details/properties` y
 * `engine/run/run.ts`, indexados por el mismo `NodeKind` (switch exhaustivo).
 */
export type NodeDefinition = {
  type: NodeKind;
  family: NodeFamily;
  title: string;
  help: string;
  /** Icono Lucide (paleta, panel Details, tarjetas). */
  icon: string;
  /** Clave del icono de línea dibujado en la cabecera del editor. */
  glyph: string;
  /** Acento RGB de la cabecera (sale de `node-palette.ts`). */
  accent: number;
  prefix: string;
  size: { width: number; height: number };
  /** Líneas YAML propias del tipo, después de `type` e `id`. */
  body: (creation: NodeCreation) => string[];
  /**
   * Valores por defecto en forma de editor (P248): lo que vale un campo cuando
   * no está en el YAML y lo que restaura `↩` en el panel Details. Claves con
   * punto para campos anidados (`paginate.pageSize`). Duraciones como texto.
   */
  defaults?: Readonly<Record<string, unknown>>;
  /**
   * Nodo puro (P256): sin pines de flujo; se evalúa bajo demanda cuando un
   * nodo de ejecución lee uno de sus pines. `cacheable: false` lo vuelve a
   * evaluar en cada lectura (valores que cambian durante la ejecución).
   */
  pure?: { cacheable: boolean };
  /**
   * No sale en la paleta (P272): solo existe para que el registro central
   * tenga una entrada del tipo y las tarjetas de proveedor se dibujen.
   */
  hidden?: boolean;
};

/** Subtipo de la familia Evento (`event: <kind>`). */
export type EventSubtypeDefinition = {
  kind: EventKind;
  title: string;
  help: string;
  /** Icono Lucide (paleta e panel Details). */
  icon: string;
  /** Clave del icono de línea de la cabecera. */
  glyph: string;
  accent: number;
  body: (creation: NodeCreation) => string[];
  /**
   * Valores por defecto en forma de editor (P248): lo que vale un campo cuando
   * no está en el YAML y lo que restaura `↩` en el panel Details. Claves con
   * punto para campos anidados (`paginate.pageSize`). Duraciones como texto.
   */
  defaults?: Readonly<Record<string, unknown>>;
};

export type FamilyDefinition = {
  id: NodeFamily;
  label: string;
  /** Índice de color del formato Canvas (campo `color` de la tarjeta). */
  canvas: "1" | "2" | "3" | "4" | "5" | "6";
  accent: number;
  nodes: NodeDefinition[];
};
