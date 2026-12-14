import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";
import { pinConversion } from "./pin-compat";
import { formatPinType, vaultCascade, type PinType, type PinTypeName } from "./pin-types";

/**
 * Valores en tiempo de ejecución de los pines con tipo (P256).
 * Las referencias del Vault viajan como rutas de texto normalizadas:
 * `Project` = `""` (raíz), `Zone` = `Público`, `Subvault` = `Público/Lógica`,
 * `Folder` y `File` = ruta completa. `Workflow` es su `id` y `Account`, el
 * alias o id de la cuenta. `Date` es texto ISO 8601.
 */
function matchesScalar(name: PinTypeName, value: unknown): boolean {
  switch (name) {
    case "Any":
      return true;
    case "Number":
      return typeof value === "number" && Number.isFinite(value);
    case "Boolean":
      return typeof value === "boolean";
    case "Object":
      return isRecord(value);
    case "Array":
      return Array.isArray(value);
    case "Date":
      return typeof value === "string" && !Number.isNaN(Date.parse(value));
    case "Project":
      return value === "";
    case "Zone":
      return typeof value === "string" && value.length > 0 && !value.includes("/");
    case "Subvault":
      return typeof value === "string" && value.split("/").length === 2 && !value.split("/").includes("");
    case "String":
    case "Folder":
    case "File":
    case "Workflow":
    case "Account":
      return typeof value === "string";
  }
}

/** ¿El valor encaja con el tipo? Las listas comprueban también sus elementos. */
export function pinValueMatches(type: PinType, value: unknown): boolean {
  if (!matchesScalar(type.name, value)) return false;
  if (type.name !== "Array" || !type.element || type.element === "Any") return true;
  const element = type.element;
  return (value as unknown[]).every((entry) => matchesScalar(element, entry));
}

function text(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return JSON.stringify(value) ?? "";
}

/** Sube por la cascada del Vault: `File`/`Folder` → carpeta, `Subvault`, `Zone`, `Project`. */
function climb(value: string, from: PinTypeName, to: PinTypeName): string {
  const order = vaultCascade as readonly PinTypeName[];
  const parts = value.split("/").filter(Boolean);
  let current = parts;
  let step = order.indexOf(from);
  const target = order.indexOf(to);
  while (step < target) {
    const next = order[step + 1];
    if (next === "Folder") current = current.slice(0, -1);
    else if (next === "Subvault") current = current.slice(0, 2);
    else if (next === "Zone") current = current.slice(0, 1);
    else current = [];
    step += 1;
  }
  return current.join("/");
}

/**
 * Valor que recibe un pin de entrada `to` desde un pin de salida `from`.
 * Aplica las conversiones implícitas (a texto, subida de cascada) y valida
 * lo que llega por `Any`; falla con un error claro si no encaja.
 */
export function coercePinValue(value: unknown, from: PinType, to: PinType, pin: string): unknown {
  const conversion = pinConversion(from, to);
  if (conversion === "explicit" || conversion === "forbidden") {
    throw new Error(t("wfe.pinIncompatible", { pin, from: formatPinType(from), to: formatPinType(to) }));
  }
  let result = value;
  if (to.name === "String" && from.name !== "String" && from.name !== "Any") result = text(value);
  const fromIndex = (vaultCascade as readonly PinTypeName[]).indexOf(from.name);
  const toIndex = (vaultCascade as readonly PinTypeName[]).indexOf(to.name);
  if (fromIndex >= 0 && toIndex > fromIndex && typeof value === "string") result = climb(value, from.name, to.name);
  if (!pinValueMatches(to, result)) {
    throw new Error(t("wfe.pinValueType", { pin, type: formatPinType(to) }));
  }
  return result;
}
