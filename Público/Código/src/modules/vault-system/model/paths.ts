import { isPathInside } from "../../../core/data/paths/inside";
import { posix } from "../../../core/data/paths/posix";
import type { VaultType, VaultZone } from "./types";

/** Protocolo del Project Vault en la raíz. */
export const PROJECT_VAULT_PROTOCOL_NAME = "project-vault.json";

/** Protocolo de cada subbóveda. */
export const SUBVAULT_PROTOCOL_NAME = "vault.json";

/** Archivo de exclusiones de git en la raíz del Project Vault. */
export const GITIGNORE_FILE = ".gitignore";

/** Versión actual del contrato Vault System. */
export const VAULT_SYSTEM_FORMAT_VERSION = 1;

/** Nombres de carpeta por zona (español, alineado al vault). */
export const ZONE_FOLDER: Record<VaultZone, string> = {
  private: "Privado",
  public: "Público",
};

/** Nombres de carpeta por tipo. */
export const TYPE_FOLDER: Record<VaultType, string> = {
  documental: "Documental",
  codigo: "Código",
  logica: "Lógica",
};

export const ALL_VAULT_TYPES: readonly VaultType[] = [
  "documental",
  "codigo",
  "logica",
];

export const ALL_VAULT_ZONES: readonly VaultZone[] = ["private", "public"];

/** Ruta de carpeta de una subbóveda tipada. */
export function subvaultFolder(zone: VaultZone, type: VaultType): string {
  return posix(`${ZONE_FOLDER[zone]}/${TYPE_FOLDER[type]}`);
}

/** Ruta del `vault.json` de una subbóveda. */
export function subvaultProtocolPath(zone: VaultZone, type: VaultType): string {
  return posix(`${subvaultFolder(zone, type)}/${SUBVAULT_PROTOCOL_NAME}`);
}

/** True si `path` está bajo la carpeta de zona privada. */
export function isUnderPrivateZone(path: string, privateFolder = ZONE_FOLDER.private): boolean {
  const normalized = posix(path);
  const root = posix(privateFolder);
  return isPathInside(normalized, root);
}

/** True si `path` está bajo la carpeta de zona pública. */
export function isUnderPublicZone(path: string, publicFolder = ZONE_FOLDER.public): boolean {
  const normalized = posix(path);
  const root = posix(publicFolder);
  return isPathInside(normalized, root);
}
