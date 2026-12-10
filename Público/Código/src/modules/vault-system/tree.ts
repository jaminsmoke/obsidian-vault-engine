import { posix } from "../../core/data/paths/posix";
import type {
  GitPresence,
  ProjectVaultSnapshot,
  VaultType,
  VaultZone,
} from "./types";

/** Rol de una carpeta en el árbol Vault System (explorer). */
export type VaultTreeRole = "project" | "zone" | "subvault";

/** Etiqueta corta de rol (como workspaces / family / workspace). */
export function vaultTreeRoleLabel(role: VaultTreeRole): string {
  switch (role) {
    case "project":
      return "project";
    case "zone":
      return "zone";
    case "subvault":
      return "subvault";
    default: {
      const _exhaustive: never = role;
      return _exhaustive;
    }
  }
}

/**
 * Estado de trackeo visible en el explorer.
 * - `local` — sin git (solo máquina)
 * - `git` — git local sin remote
 * - `remote` — git con remote
 */
export type VaultTrackLabel = "local" | "git" | "remote";

export function vaultTrackLabel(git: GitPresence): VaultTrackLabel {
  switch (git) {
    case "none":
      return "local";
    case "local":
      return "git";
    case "remote":
      return "remote";
    default: {
      const _exhaustive: never = git;
      return _exhaustive;
    }
  }
}

/**
 * Track por nodo: zona/subbóveda Privado nunca muestra `remote`
 * (protocolo: Git local OK, remoto prohibido en esa frontera).
 */
export function vaultTrackLabelForNode(
  git: GitPresence,
  role: VaultTreeRole,
  zone?: VaultZone,
): VaultTrackLabel {
  const base = vaultTrackLabel(git);
  const privateSide =
    (role === "zone" || role === "subvault") && zone === "private";
  if (privateSide && base === "remote") return "git";
  return base;
}

/** True si `path` es exactamente una carpeta de zona del snapshot. */
export function isVaultZoneFolder(path: string, snapshot: ProjectVaultSnapshot): boolean {
  const folder = posix(path);
  const privateZone = posix(snapshot.protocol.zones.private);
  const publicZone = posix(snapshot.protocol.zones.public);
  return folder === privateZone || folder === publicZone;
}

/** Zona tipada de una carpeta de zona exacta, si aplica. */
export function zoneOfFolder(
  path: string,
  snapshot: ProjectVaultSnapshot,
): VaultZone | undefined {
  const folder = posix(path);
  if (folder === posix(snapshot.protocol.zones.private)) return "private";
  if (folder === posix(snapshot.protocol.zones.public)) return "public";
  return undefined;
}

/** Subbóveda tipada del snapshot cuya carpeta coincide con `path`, si hay. */
export function findSubvault(
  path: string,
  snapshot: ProjectVaultSnapshot,
): ProjectVaultSnapshot["subvaults"][number] | undefined {
  const folder = posix(path);
  return snapshot.subvaults.find((sub) => posix(sub.path) === folder);
}

/**
 * Clasifica una carpeta real del vault para el árbol Vault System.
 * El root sintético no tiene path de vault; no pasa por aquí.
 */
export function classifyVaultFolder(
  path: string,
  snapshot: ProjectVaultSnapshot,
): VaultTreeRole | undefined {
  if (isVaultZoneFolder(path, snapshot)) return "zone";
  if (findSubvault(path, snapshot)) return "subvault";
  return undefined;
}

/** Tipo de subbóveda para etiqueta opcional más específica. */
export function subvaultTypeLabel(type: VaultType): string {
  switch (type) {
    case "documental":
      return "documental";
    case "codigo":
      return "codigo";
    case "logica":
      return "logica";
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

/** Carpetas de zona que deben colgar del root sintético (visibles según git). */
export function visibleZoneFolders(snapshot: ProjectVaultSnapshot): string[] {
  const out: string[] = [];
  const privateZone = posix(snapshot.protocol.zones.private);
  const publicZone = posix(snapshot.protocol.zones.public);
  const hasPrivate = snapshot.visible.some((sub) => sub.protocol.zone === "private");
  const hasPublic = snapshot.visible.some((sub) => sub.protocol.zone === "public");
  if (hasPrivate) out.push(privateZone);
  if (hasPublic) out.push(publicZone);
  return out;
}
