import { t } from "../../../../core/i18n";
import { pinPalette } from "./node-palette";

/**
 * Tipos de pin de datos (P256, «Familias de nodos de Workflows»). El flujo
 * (`exec`) no es un tipo de dato: no lleva valor ni color propio.
 */
export const pinTypeNames = [
  "Any", "String", "Number", "Boolean", "Array", "Object",
  "Project", "Zone", "Subvault", "Folder", "File", "Workflow", "Account", "Date",
] as const;

export type PinTypeName = typeof pinTypeNames[number];

/** Tipo de un pin de datos; `Array` puede llevar el tipo de sus elementos. */
export type PinType = { name: PinTypeName; element?: PinTypeName };

/** Pin de flujo o pin de datos con tipo. */
export type PinSpec = "exec" | PinType;

/** Referencias del Project Vault en la cascada, de abajo arriba (P256). */
export const vaultCascade = ["File", "Folder", "Subvault", "Zone", "Project"] as const satisfies readonly PinTypeName[];

/**
 * Número de pin que entiende el renderer. Se conservan los anteriores
 * (`0` flujo, `1` lista, `2` número) y el resto va después.
 */
const kindOrder: readonly PinTypeName[] = [
  "Array", "Number", "Any", "String", "Boolean", "Object",
  "Project", "Zone", "Subvault", "Folder", "File", "Workflow", "Account", "Date",
];

export function pinType(name: PinTypeName, element?: PinTypeName): PinType {
  return element && name === "Array" ? { name, element } : { name };
}

export function isPinTypeName(value: unknown): value is PinTypeName {
  return typeof value === "string" && (pinTypeNames as readonly string[]).includes(value);
}

/** Lee `String`, `Array` o `Array<File>`; `undefined` si no es un tipo válido. */
export function parsePinType(value: unknown): PinType | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  const array = /^Array<\s*([A-Za-z]+)\s*>$/.exec(text);
  if (array) {
    const element = array[1];
    return isPinTypeName(element) && element !== "Array" ? { name: "Array", element } : undefined;
  }
  return isPinTypeName(text) ? { name: text } : undefined;
}

export function formatPinType(type: PinType): string {
  return type.name === "Array" && type.element ? `Array<${type.element}>` : type.name;
}

export function samePinType(a: PinType, b: PinType): boolean {
  return a.name === b.name && (a.element ?? "Any") === (b.element ?? "Any");
}

export function pinKind(spec: PinSpec): number {
  return spec === "exec" ? 0 : kindOrder.indexOf(spec.name) + 1;
}

/** Tipo de un número de pin del renderer; `exec` para el `0`. */
export function pinSpecOfKind(kind: number): PinSpec {
  if (kind === 0) return "exec";
  const name = kindOrder[kind - 1];
  return name ? { name } : { name: "Any" };
}

/** Color RGB del pin (`undefined` para el flujo). */
export function pinColor(spec: PinSpec): number | undefined {
  return spec === "exec" ? undefined : pinPalette[spec.name];
}

/** Nombre visible del tipo, traducido (`Lista de Archivo` / `Array of File`). */
export function pinTypeLabel(spec: PinSpec): string {
  if (spec === "exec") return t("wf.pin.exec");
  const name = t(`wf.pin.type.${spec.name}`);
  return spec.name === "Array" && spec.element
    ? t("wf.pin.arrayOf", { type: t(`wf.pin.type.${spec.element}`) })
    : name;
}
