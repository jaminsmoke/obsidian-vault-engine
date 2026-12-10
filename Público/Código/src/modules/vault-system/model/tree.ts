import { posix } from "../../../core/data/paths/posix";
import { t } from "../../../core/i18n";
import { isUnderPrivateZone, isUnderPublicZone } from "./paths";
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
 * Track por nodo (opción B):
 * - sin trackeo → `local`
 * - Git local → `git`
 * - remoto → `remote`, pero zona/subbóveda **Privado** nunca (baja a `git`)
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

/** Texto visible del rol (i18n). */
export function vaultTreeRoleDisplay(role: VaultTreeRole): string {
  switch (role) {
    case "project":
      return t("vs.tree.project");
    case "zone":
      return t("vs.tree.zone");
    case "subvault":
      return t("vs.tree.subvault");
    default: {
      const _exhaustive: never = role;
      return _exhaustive;
    }
  }
}

/** Texto visible del tipo de subbóveda (i18n). */
export function subvaultTypeDisplay(type: VaultType): string {
  switch (type) {
    case "documental":
      return t("vs.tree.documental");
    case "codigo":
      return t("vs.tree.codigo");
    case "logica":
      return t("vs.tree.logica");
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

/** Texto visible del chip de track (i18n); la clave CSS sigue siendo VaultTrackLabel. */
export function vaultTrackDisplay(track: VaultTrackLabel): string {
  switch (track) {
    case "local":
      return t("vs.tree.track.local");
    case "git":
      return t("vs.tree.track.git");
    case "remote":
      return t("vs.tree.track.remote");
    default: {
      const _exhaustive: never = track;
      return _exhaustive;
    }
  }
}

/** Zona efectiva de una carpeta tipada (zona o bajo zona). */
export function resolveFolderZone(
  path: string,
  snapshot: ProjectVaultSnapshot,
): VaultZone | undefined {
  const direct = zoneOfFolder(path, snapshot);
  if (direct) return direct;
  const sub = findSubvault(path, snapshot);
  if (sub) return sub.protocol.zone;
  if (isUnderPrivateZone(path, snapshot.protocol.zones.private)) return "private";
  if (isUnderPublicZone(path, snapshot.protocol.zones.public)) return "public";
  return undefined;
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
