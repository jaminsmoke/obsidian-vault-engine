import { isRecord } from "../../../core/data/guards";
import { t } from "../../../core/i18n";

/** Zona del Project Vault donde vive el `variables.json` (P271). */
export type SharedZone = "Privado" | "Público";

/** Variables compartidas entre workflows de una zona. */
export type SharedVariables = Record<string, unknown>;

/** Ruta del archivo compartido de una zona. */
export function sharedVariablesPath(zone: SharedZone): string {
  return `${zone}/Lógica/variables.json`;
}

/** Lee el JSON del archivo; vacío o inexistente es «sin variables». */
export function parseSharedVariables(text: string | undefined): SharedVariables {
  const source = text?.trim() ?? "";
  if (!source) return {};
  let value: unknown;
  try {
    value = JSON.parse(source) as unknown;
  } catch {
    throw new Error(t("wfe.sharedInvalid"));
  }
  if (!isRecord(value)) throw new Error(t("wfe.sharedInvalid"));
  return { ...value };
}

/** Nombre válido: letras, números, guion bajo y punto; sin espacios. */
export function isSharedName(name: string): boolean {
  return /^[a-z][a-z0-9._]*$/i.test(name) && name.length <= 64;
}

/** Texto del archivo tras escribir una variable (orden alfabético y sangría de 2). */
export function sharedVariablesText(variables: SharedVariables): string {
  const sorted = Object.fromEntries(Object.entries(variables).sort(([a], [b]) => a.localeCompare(b)));
  return `${JSON.stringify(sorted, null, 2)}\n`;
}

/** Zona a la que pertenece un workflow por su ruta, si está dentro de una. */
export function sharedZoneOf(path: string): SharedZone | undefined {
  const top = path.split("/")[0];
  return top === "Privado" || top === "Público" ? top : undefined;
}

/** Acceso de una ejecución a las variables de su zona (P271). */
export type SharedAccess = {
  read: (name: string) => Promise<unknown>;
  write: (name: string, value: unknown) => Promise<void>;
};

/** Sin permiso de escritura, el nodo `set` compartido falla y el `get` sigue leyendo. */
export function sharedAccess(
  adapter: SharedAdapter, zone: SharedZone, allowWrite: boolean,
): SharedAccess {
  return {
    read: async (name) => (await readSharedVariables(adapter, zone))[name],
    write: async (name, value) => {
      if (!allowWrite) throw new Error(t("wfe.sharedWriteDisabled"));
      await writeSharedVariable(adapter, zone, name, value);
    },
  };
}

/** Lee y escribe a través del adaptador del Vault. */
export type SharedAdapter = {
  exists(path: string): Promise<boolean>;
  read(path: string): Promise<string>;
  write(path: string, text: string): Promise<void>;
};

/** Variables de la zona; `{}` si el archivo no existe. */
export async function readSharedVariables(adapter: SharedAdapter, zone: SharedZone): Promise<SharedVariables> {
  const path = sharedVariablesPath(zone);
  if (!(await adapter.exists(path))) return {};
  return parseSharedVariables(await adapter.read(path));
}

/** Guarda una variable y deja el archivo ordenado. */
export async function writeSharedVariable(
  adapter: SharedAdapter, zone: SharedZone, name: string, value: unknown,
): Promise<void> {
  if (!isSharedName(name)) throw new Error(t("wfe.sharedName", { name }));
  const path = sharedVariablesPath(zone);
  const current = await readSharedVariables(adapter, zone);
  await adapter.write(path, sharedVariablesText({ ...current, [name]: value }));
}
