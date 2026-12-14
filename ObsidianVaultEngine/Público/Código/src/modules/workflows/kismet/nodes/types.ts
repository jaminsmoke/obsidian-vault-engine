import type { VeColumn } from "../../../../core/data";
import type { VaultType } from "../../../vault-system";
import type { DataOp } from "./families/data/ops";
import type { VaultOp } from "./families/vault/ops";
import type { PinType } from "./pin-types";

type NamedNode = { id: string; label?: string };

export type WorkflowInput =
  | { type: "text"; default?: string; options?: string[] }
  | { type: "number"; default?: number; min?: number; max?: number }
  | { type: "boolean"; default?: boolean };
export type EventKind =
  | "manual" | "page-open" | "file-open" | "file-modify" | "interval" | "schedule" | "custom"
  | "command";
export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type EventNode = NamedNode & {
  type: "event";
  event: EventKind;
  value?: unknown;
  workflow?: string;
  inputs?: Record<string, WorkflowInput>;
  /** Variables declaradas del workflow, con tipo y valor predeterminado. */
  vars?: Record<string, WorkflowInput>;
  /** Nombre global del evento custom, o del comando registrado (`command`). */
  name?: string;
  /**
   * Filtro de notas para `file-open` y `file-modify`: prefijo de ruta, glob
   * simple (`Carpeta/**`) o etiqueta (`tag:#nombre`). Obligatorio en ambos.
   */
  match?: string;
  /** `file-modify`: espera tras la última edición antes de disparar, en ms. */
  debounce?: number;
  /** `interval`: periodo entre disparos, en ms. */
  every?: number;
  /** `schedule`: hora local `HH:MM`. */
  time?: string;
  /** `schedule`: días de la semana; sin `days`, todos los días. */
  days?: Weekday[];
  /** El YAML venía de `type: start`; la tarjeta puede ofrecer migración. */
  legacyStart?: boolean;
};
export type ToolNode = NamedNode & {
  type: "tool";
  tool: string;
  /** Toolkit guardado junto al slug (P264). Los nodos antiguos pueden no traerlo. */
  toolkit?: string;
  /** Alias o id de cuenta. Nunca una API key. */
  account?: string;
  args: Record<string, unknown>;
  /** Parámetros opcionales promovidos a pin. */
  promoted?: string[];
  /** Tipo declarado de la salida (`Object`, `Array<String>`…), en texto (P268). */
  output?: string;
  paginate?: { path: string; pageSize: number; maxPages: number };
};
/** Nodo puro: referencia `Account` de un toolkit y un alias (P264). */
type AccountNode = NamedNode & {
  type: "account";
  toolkit: string;
  alias?: string;
};
export type DataviewNode = NamedNode & {
  type: "dataview";
  query: string;
  limit?: number;
  origin?: string;
};
export type TemplaterNode = NamedNode & {
  type: "templater";
  template: string;
  folder?: string;
  name?: string;
  open?: boolean;
};
/**
 * `for`: sin `mode`, modo lote de siempre (los nodos siguientes se ejecutan
 * una vez por elemento). Con `mode: each` (P260) es el `ForEach` explícito:
 * salida `body` por elemento con pines `item`/`index`, y `completed` al final.
 */
export type ForNode = NamedNode & { type: "for"; path?: string; mode?: "each"; element?: PinType };
/** `Switch` (P260): un flujo por caso y `default`. */
export type SwitchNode = NamedNode & { type: "switch"; path?: string; cases: Array<string | number> };
/** `Sequence` (P260): `count` salidas de flujo en orden. */
type SequenceNode = NamedNode & { type: "sequence"; count: number };
/** `Delay` (P260): espera en milisegundos, con tope. */
type DelayNode = NamedNode & { type: "delay"; ms?: number };
/** `Break` / `Continue` (P260): solo dentro del cuerpo de un `ForEach`. */
type LoopControlNode = NamedNode & { type: "break" | "continue" };
/** `Try / Catch` (P260): ramas `try`, `catch` (con el mensaje) y `completed`. */
type TryNode = NamedNode & { type: "try" };
export type IfNode = NamedNode & {
  type: "if";
  path?: string;
  op: "eq" | "neq" | "gt" | "gte" | "lt" | "lte" | "exists" | "older-than-days";
  value?: unknown;
};
export type PrintNode = NamedNode & {
  type: "print";
  format: "auto" | "text" | "json" | "list" | "table";
  item?: string;
  link?: string;
  columns: VeColumn[];
  sort?: { path: string; direction: "asc" | "desc"; as: "text" | "number" | "date" };
};
export type ReturnNode = NamedNode & { type: "return"; name: string; base?: Record<string, string> };
/**
 * `Notice` (P267): muestra un aviso de Obsidian. En disparos automáticos no
 * muestra nada; el texto queda en el resultado del nodo.
 */
export type NoticeNode = NamedNode & { type: "notice"; message?: string };
export type CallNode = NamedNode & {
  type: "call";
  workflow: string;
  with?: Record<string, unknown>;
  output?: string;
};
type SetNode = NamedNode & {
  type: "set";
  name: string;
  /** Variable compartida de la zona en `variables.json` (P271). */
  shared?: boolean;
  /** Valor escrito; si falta, llega por el cable del pin `value` (P257). */
  value?: unknown;
};
/** Campo con nombre y tipo de los nodos de Datos (Make/Break Object, Format Text). */
export type DataField = { name: string; type: PinType };
export type CompareOp = "eq" | "neq" | "gt" | "gte" | "lt" | "lte";

/**
 * Nodo puro de la familia Datos (P258/P259): `op` elige la operación; las
 * entradas sin cable toman su valor de `values`; el resto son ajustes.
 */
export type DataNode = NamedNode & {
  type: "data";
  op: DataOp;
  values?: Record<string, unknown>;
  cmp?: CompareOp;
  path?: string;
  fields?: DataField[];
  count?: number;
  element?: PinType;
  template?: string;
  pattern?: string;
  direction?: "asc" | "desc";
  sortAs?: "text" | "number" | "date";
  pretty?: boolean;
};
/** Nodo puro `get` (P257): lee `vars.<name>` con el tipo de la variable. */
type GetNode = NamedNode & {
  type: "get";
  name: string;
  /** Lee de `variables.json` de la zona (P271). */
  shared?: boolean;
};
/**
 * Nodo de la familia Vault (P261). La navegación es pura: `op` elige el
 * escalón y `values` cubre los pines sin cable.
 */
export type VaultNode = NamedNode & {
  type: "vault";
  op: VaultOp;
  values?: Record<string, unknown>;
  /** `get-zone`: nombre de carpeta (`Privado` / `Público`). */
  name?: string;
  /** `get-subvault`: tipo de subbóveda. */
  subvault?: VaultType;
  /** `get-files`: glob contra el nombre (o la ruta si lleva `/`). */
  pattern?: string;
  /** `get-files`: extensión, con o sin punto. */
  extension?: string;
  /** `get-files`: incluir archivos de subcarpetas. */
  recursive?: boolean;
  /** `create-file`: sustituir si ya existe. */
  overwrite?: boolean;
  /** `delete-file`: `false` es el bypass explícito de la confirmación. */
  confirm?: boolean;
};
/**
 * Nodo de un proveedor (P272): el núcleo no conoce el tipo. `provider` elige el
 * proveedor, `op` el nodo dentro de él y `values` guarda sus campos.
 */
export type ProviderNode = NamedNode & {
  type: "provider";
  provider: string;
  op: string;
  values?: Record<string, unknown>;
};
export type WorkflowNode =
  | EventNode
  | ToolNode
  | AccountNode
  | DataviewNode
  | TemplaterNode
  | ForNode
  | IfNode
  | SwitchNode
  | SequenceNode
  | DelayNode
  | LoopControlNode
  | TryNode
  | CallNode
  | PrintNode
  | ReturnNode
  | NoticeNode
  | SetNode
  | GetNode
  | DataNode
  | VaultNode
  | ProviderNode;
