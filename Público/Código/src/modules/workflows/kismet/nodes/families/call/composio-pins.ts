import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import type { JsonSchema, JsonSchemaProperty } from "../../../../../../integrations/others/composio/client";
import { parsePinType, pinType, type PinType, type PinTypeName } from "../../pin-types";

/** Pin de entrada generado desde `input_parameters` (P264). */
export type ComposioInputPin = {
  key: string;
  type: PinType;
  required: boolean;
};

const SECRET = /^(ak_|sk_|sk-|api_key_|composio_key_)/i;

/** Una API key no puede guardarse en el `.workflow`. Solo un alias o un id de cuenta. */
export function isPlainSecret(value: string): boolean {
  return SECRET.test(value.trim());
}

export function assertAccountAlias(value: string | undefined): void {
  if (value && isPlainSecret(value)) throw new Error(t("wfe.composio.secret"));
}

function elementName(type: string | undefined): PinTypeName | undefined {
  switch (type) {
    case "string": return "String";
    case "integer":
    case "number": return "Number";
    case "boolean": return "Boolean";
    case "object": return "Object";
    default: return undefined;
  }
}

/** JSON Schema → tipo de pin. Lo que no encaja queda en `Any`. */
export function schemaPinType(property: JsonSchemaProperty | undefined): PinType {
  switch (property?.type) {
    case "string": return pinType("String");
    case "integer":
    case "number": return pinType("Number");
    case "boolean": return pinType("Boolean");
    case "object": return pinType("Object");
    case "array": {
      const items = property.items;
      const nested = isRecord(items) && typeof items.type === "string" ? elementName(items.type) : undefined;
      return pinType("Array", nested);
    }
    default: return pinType("Any");
  }
}

/**
 * Pines de entrada: los obligatorios siempre; los opcionales solo si el nodo
 * los promovió desde Details. El orden es el del esquema.
 */
export function composioInputPins(schema: JsonSchema | undefined, promoted: readonly string[] = []): ComposioInputPin[] {
  const properties = schema?.properties ?? {};
  const required = new Set(schema?.required ?? []);
  const shown = new Set(promoted);
  const pins: ComposioInputPin[] = [];
  for (const [key, property] of Object.entries(properties)) {
    if (!required.has(key) && !shown.has(key)) continue;
    pins.push({ key, type: schemaPinType(property), required: required.has(key) });
  }
  return pins;
}

/**
 * Tipo del pin `result` de una acción (P268). Manda `paginate` (lista de
 * objetos) y, si la API publica `output_parameters`, manda el contrato;
 * sin contrato la salida sigue siendo `Object`, como en la fase 6.
 */
export function toolOutputType(paginate: boolean, contract?: JsonSchema, declared?: string): PinType {
  // Lo escrito en el nodo (`output:`) manda sobre el contrato (P268).
  const written = parsePinType(declared);
  if (written) return written;
  if (paginate) return pinType("Array", "Object");
  if (!contract) return pinType("Object");
  const type = schemaPinType(contract);
  // Un contrato de objeto sin más pistas deja `Object`: sus campos son de datos.
  return type.name === "Any" ? pinType("Object") : type;
}

/** ¿La respuesta no encaja con el tipo esperado? `Object`/`Any` aceptan todo (P268). */
export function outputMismatch(type: PinType, data: unknown): boolean {
  const matches = (name: PinTypeName, value: unknown): boolean => {
    switch (name) {
      case "String": return typeof value === "string";
      case "Number": return typeof value === "number" && Number.isFinite(value);
      case "Boolean": return typeof value === "boolean";
      case "Array": return Array.isArray(value);
      case "Object": return typeof value === "object";
      default: return true;
    }
  };
  if (type.name === "Any" || type.name === "Object") return false;
  // Una respuesta vacía no es un desajuste: no hay dato que comparar.
  if (data === undefined || data === null) return false;
  if (!matches(type.name, data)) return true;
  if (type.name !== "Array" || !type.element || type.element === "Object") return false;
  return (data as unknown[]).some((item) => item !== undefined && item !== null && !matches(type.element as PinTypeName, item));
}

/** Campos del contrato que son el sobre de Composio y no se pintan aparte. */
const WRAPPER_FIELDS = new Set(["data", "success", "successful", "result"]);

/**
 * Campos del contrato que salen como pines de salida (P268). Solo con un
 * contrato de objeto y sin paginar; los obligatorios primero y ocho como mucho.
 */
export function toolOutputFields(
  contract: JsonSchema | undefined, paginate: boolean,
): Array<{ key: string; type: PinType }> {
  if (!contract || paginate || contract.type !== "object") return [];
  const required = new Set(contract.required ?? []);
  // `data`, `success` y `successful` repiten los pines propios del nodo
  // (`Dato` y `Éxito`); con ellos el cuerpo enseña el mismo pin dos veces.
  const fields = Object.entries(contract.properties ?? {})
    .filter(([key]) => !WRAPPER_FIELDS.has(key))
    .map(([key, property]) => ({ key, type: schemaPinType(property) }));
  return fields
    .sort((a, b) => Number(required.has(b.key)) - Number(required.has(a.key)))
    .slice(0, 8);
}

/**
 * Tipo de salida que se deduce de una respuesta real (P268), en el texto que
 * cabe en `output:`. `undefined` es una respuesta vacía: no hay nada que deducir.
 */
export function inferOutputType(data: unknown): string | undefined {
  if (data === undefined || data === null) return undefined;
  if (Array.isArray(data)) {
    const items: unknown[] = data;
    const first = items.find((item) => item !== undefined && item !== null);
    const element = first === undefined ? undefined : inferOutputType(first);
    return element && element !== "Object" ? `Array<${element}>` : "Array";
  }
  if (typeof data === "string") return "String";
  if (typeof data === "number") return "Number";
  if (typeof data === "boolean") return "Boolean";
  return "Object";
}

/** Parámetros opcionales que siguen en Details hasta que se promueven. */
export function composioOptionalKeys(schema: JsonSchema | undefined): string[] {
  const required = new Set(schema?.required ?? []);
  return Object.keys(schema?.properties ?? {}).filter((key) => !required.has(key));
}

export type ConnectedAccountRef = { id: string; toolkit?: string; alias?: string };

/**
 * Cuenta que usa una acción. Vacío: la única cuenta del toolkit, o ninguna
 * (la sesión) si no hay cuentas. Varias sin elegir es ambiguo. Un alias de
 * Ajustes se traduce a id y el secreto no sale del mapa.
 */
export function resolveComposioAccount(input: {
  account?: string;
  toolkit?: string;
  accounts: readonly ConnectedAccountRef[];
  aliases?: Readonly<Record<string, string>>;
}): { accountId?: string } {
  const written = input.account?.trim() ?? "";
  assertAccountAlias(written || undefined);
  const aliases = input.aliases ?? {};
  if (written) {
    if (aliases[written]) return { accountId: aliases[written] };
    const match = input.accounts.find((account) => account.id === written || account.alias === written);
    if (match) return { accountId: match.id };
    return { accountId: written };
  }
  // Sin toolkit ni cuenta, el nodo antiguo deja que la sesión elija (0.8.102).
  if (!input.toolkit) return {};
  const scoped = input.accounts.filter((account) => !account.toolkit || account.toolkit === input.toolkit);
  if (scoped.length > 1) throw new Error(t("wfe.composio.chooseAccount", { toolkit: input.toolkit }));
  if (scoped.length === 1) return { accountId: scoped[0]?.id };
  return {};
}

/** Claves de `args` que el esquema ya no declara. El nodo las conserva. */
export function staleArgKeys(args: Readonly<Record<string, unknown>>, schema: JsonSchema | undefined): string[] {
  if (!schema?.properties) return [];
  const known = new Set(Object.keys(schema.properties));
  return Object.keys(args).filter((key) => !known.has(key));
}
