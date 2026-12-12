import { pinType, vaultCascade, type PinType, type PinTypeName } from "./pin-types";

/**
 * Matriz de compatibilidad (P256):
 * - `same`: mismo tipo.
 * - `implicit`: se conecta y se convierte sin nodo (sin pérdida o evidente).
 * - `explicit`: hace falta un nodo de conversión (`To Number`, `Get …`).
 * - `forbidden`: no tiene sentido.
 */
export type PinConversion = "same" | "implicit" | "explicit" | "forbidden";

const references: readonly PinTypeName[] = ["Project", "Zone", "Subvault", "Folder", "File", "Workflow", "Account"];
const toText: readonly PinTypeName[] = ["Number", "Boolean", "Date", ...references];
const fromText: readonly PinTypeName[] = ["Number", "Boolean", "Date", ...references];

function cascadeIndex(name: PinTypeName): number {
  return (vaultCascade as readonly PinTypeName[]).indexOf(name);
}

function scalar(from: PinTypeName, to: PinTypeName): PinConversion {
  if (from === to) return "same";
  if (to === "Any" || from === "Any") return "implicit";
  if (to === "String" && toText.includes(from)) return "implicit";
  if (from === "String" && fromText.includes(to)) return "explicit";
  const up = cascadeIndex(from);
  const target = cascadeIndex(to);
  // Subir por la cascada (File → Folder → Subvault → Zone → Project) es implícito;
  // bajar exige un `Get …` que elija qué se obtiene.
  if (up >= 0 && target >= 0) return up < target ? "implicit" : "forbidden";
  if ((from === "Number" && to === "Boolean") || (from === "Boolean" && to === "Number")) return "explicit";
  if ((from === "Date" && to === "Number") || (from === "Number" && to === "Date")) return "explicit";
  return "forbidden";
}

/** Conversión de un pin de salida `from` a un pin de entrada `to`. */
export function pinConversion(from: PinType, to: PinType): PinConversion {
  if (from.name === "Array" && to.name === "Array") {
    const conversion = scalar(from.element ?? "Any", to.element ?? "Any");
    return conversion === "explicit" ? "forbidden" : conversion;
  }
  if (to.name === "Array") return from.name === "Any" ? "implicit" : "explicit";
  if (from.name === "Array") return to.name === "Any" ? "implicit" : "forbidden";
  if (from.name === "Object") return to.name === "Any" ? "implicit" : to.name === "Object" ? "same" : "forbidden";
  if (to.name === "Object") return from.name === "Any" ? "implicit" : "forbidden";
  return scalar(from.name, to.name);
}

/** Un cable se acepta sin nodo intermedio. */
export function canConnectPins(from: PinType, to: PinType): boolean {
  const conversion = pinConversion(from, to);
  return conversion === "same" || conversion === "implicit";
}

/** Tipo de los elementos de una lista (`Any` si no se conoce). */
export function elementType(type: PinType): PinType {
  return pinType(type.name === "Array" ? type.element ?? "Any" : "Any");
}
