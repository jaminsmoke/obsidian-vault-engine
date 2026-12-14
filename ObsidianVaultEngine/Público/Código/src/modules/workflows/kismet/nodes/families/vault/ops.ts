import { pinType, type PinType } from "../../pin-types";
import type { VaultNode } from "../../types";

/** Subgrupos de la familia Vault (paleta, icono de cabecera y Details). */
export type VaultGroup = "cascade" | "browse" | "climb" | "find" | "read" | "workflow" | "write";

/** Ajustes del YAML además de los valores de pin (`values`). */
export type VaultSetting = "name" | "subvault" | "pattern" | "extension" | "recursive" | "overwrite" | "confirm";

/** Pin declarado por una operación. `fallback` se usa si no hay cable ni valor escrito. */
export type VaultPinDecl = {
  key: string;
  type: PinType;
  label?: string;
  optional?: boolean;
  fallback?: unknown;
};

type Spec = {
  group: VaultGroup;
  /** Puro: sin flujo, se evalúa bajo demanda. La escritura (P265) será de ejecución. */
  pure: boolean;
  settings: readonly VaultSetting[];
  required?: readonly VaultSetting[];
  inputs: (node: VaultNode) => VaultPinDecl[];
  outputs: (node: VaultNode) => VaultPinDecl[];
};

const project = pinType("Project");
const zone = pinType("Zone");
const subvault = pinType("Subvault");
const folder = pinType("Folder");
const file = pinType("File");
const text = pinType("String");
const zoneList = pinType("Array", "Zone");
const subvaultList = pinType("Array", "Subvault");
const folderList = pinType("Array", "Folder");
const fileList = pinType("Array", "File");
const workflow = pinType("Workflow");
const workflowList = pinType("Array", "Workflow");
const any = pinType("Any");
const object = pinType("Object");

const pin = (key: string, type: PinType, extra: Partial<VaultPinDecl> = {}): VaultPinDecl => ({ key, type, ...extra });
const fixed = (...pins: VaultPinDecl[]) => () => pins;
const currentProject = pin("project", project, { optional: true, fallback: "" });

/**
 * Navegación en cascada del Vault (P261). Todas son puras: devuelven
 * referencias (ruta normalizada), nunca el contenido del archivo.
 */
const vaultOps = {
  "get-project": { group: "cascade", pure: true, settings: [], inputs: fixed(), outputs: fixed(pin("project", project)) },
  "get-zones": { group: "cascade", pure: true, settings: [], inputs: fixed(currentProject), outputs: fixed(pin("zones", zoneList)) },
  "get-zone": {
    group: "cascade", pure: true, settings: ["name"], required: ["name"],
    inputs: fixed(currentProject), outputs: fixed(pin("zone", zone)),
  },
  "get-subvaults": { group: "cascade", pure: true, settings: [], inputs: fixed(pin("zone", zone)), outputs: fixed(pin("subvaults", subvaultList)) },
  "get-subvault": {
    group: "cascade", pure: true, settings: ["subvault"], required: ["subvault"],
    inputs: fixed(pin("zone", zone)), outputs: fixed(pin("subvault", subvault)),
  },
  "get-root-folder": { group: "cascade", pure: true, settings: [], inputs: fixed(pin("subvault", subvault)), outputs: fixed(pin("folder", folder)) },
  "get-files": {
    group: "browse", pure: true, settings: ["pattern", "extension", "recursive"],
    inputs: fixed(pin("folder", folder)), outputs: fixed(pin("files", fileList)),
  },
  "get-folders": { group: "browse", pure: true, settings: [], inputs: fixed(pin("folder", folder)), outputs: fixed(pin("folders", folderList)) },
  "get-parent-folder": { group: "climb", pure: true, settings: [], inputs: fixed(pin("file", file)), outputs: fixed(pin("folder", folder)) },
  "get-file-subvault": { group: "climb", pure: true, settings: [], inputs: fixed(pin("file", file)), outputs: fixed(pin("subvault", subvault)) },
  "get-file-zone": { group: "climb", pure: true, settings: [], inputs: fixed(pin("file", file)), outputs: fixed(pin("zone", zone)) },
  "find-file": { group: "find", pure: true, settings: [], inputs: fixed(pin("path", text)), outputs: fixed(pin("file", file)) },
  "find-folder": { group: "find", pure: true, settings: [], inputs: fixed(pin("path", text)), outputs: fixed(pin("folder", folder)) },
  // Lectura y workflows (P262). El contenido y el id no se infieren de la ruta.
  "read-file": { group: "read", pure: true, settings: [], inputs: fixed(pin("file", file)), outputs: fixed(pin("content", text)) },
  "get-frontmatter": {
    group: "read", pure: true, settings: [],
    inputs: fixed(pin("file", file), pin("key", text, { optional: true })),
    outputs: fixed(pin("value", any), pin("frontmatter", object)),
  },
  "get-workflows": {
    group: "workflow", pure: true, settings: [],
    inputs: fixed(
      pin("folder", folder, { optional: true }),
      pin("subvault", subvault, { optional: true }),
      pin("zone", zone, { optional: true }),
    ),
    outputs: fixed(pin("workflows", workflowList)),
  },
  "get-workflow": {
    group: "workflow", pure: true, settings: [],
    inputs: fixed(pin("file", file, { optional: true }), pin("id", text, { optional: true })),
    outputs: fixed(pin("workflow", workflow)),
  },
  "create-file": {
    group: "write", pure: false, settings: ["overwrite"],
    inputs: fixed(pin("folder", folder), pin("name", text), pin("content", text, { optional: true, fallback: "" })),
    outputs: fixed(pin("file", file)),
  },
  "set-file": {
    group: "write", pure: false, settings: [],
    inputs: fixed(pin("file", file), pin("content", text)),
    outputs: fixed(),
  },
  "append-file": {
    group: "write", pure: false, settings: [],
    inputs: fixed(pin("file", file), pin("content", text)),
    outputs: fixed(),
  },
  "set-frontmatter": {
    group: "write", pure: false, settings: [],
    inputs: fixed(pin("file", file), pin("key", text), pin("value", any)),
    outputs: fixed(),
  },
  "move-file": {
    group: "write", pure: false, settings: [],
    inputs: fixed(pin("file", file), pin("folder", folder)),
    outputs: fixed(pin("file", file)),
  },
  "delete-file": {
    group: "write", pure: false, settings: ["confirm"],
    inputs: fixed(pin("file", file)),
    outputs: fixed(),
  },
} as const satisfies Record<string, Spec>;

export type VaultOp = keyof typeof vaultOps;

/** Claves de pin con etiqueta traducida (`wf.vault.pin.<key>`). */
export type VaultPinKey =
  | "project" | "zones" | "zone" | "subvaults" | "subvault"
  | "folder" | "files" | "folders" | "file" | "path"
  | "content" | "key" | "value" | "frontmatter" | "workflows" | "workflow" | "id";

export const vaultOpList = Object.keys(vaultOps) as VaultOp[];

export const vaultGroups: readonly VaultGroup[] = ["cascade", "browse", "climb", "find", "read", "workflow", "write"];

const specs: Record<VaultOp, Spec> = vaultOps;

export function vaultSpec(op: VaultOp): Spec {
  return specs[op];
}

export function isVaultOp(value: unknown): value is VaultOp {
  return typeof value === "string" && (vaultOpList as readonly string[]).includes(value);
}
