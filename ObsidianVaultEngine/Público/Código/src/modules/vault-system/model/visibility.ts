import type { GitPresence, PublicPublication, VaultZone, ZoneTracking } from "./types";

/** Publicación del lado público según presencia git. */
export function publicPublication(presence: GitPresence): PublicPublication {
  switch (presence) {
    case "none":
      return "hidden";
    case "local":
      return "local";
    case "remote":
      return "cloud";
    default: {
      const _exhaustive: never = presence;
      return _exhaustive;
    }
  }
}

/**
 * Trackeo de una zona (P276). **Privado nunca tiene remoto**: si el repositorio
 * tiene remoto, la zona privada sigue siendo `local` (y sale un aviso).
 */
export function zoneTracking(zone: VaultZone, presence: GitPresence): ZoneTracking {
  if (presence === "none") return "untracked";
  if (presence === "local") return "local";
  return zone === "private" ? "local" : "remote";
}

/** True si el remoto alcanza la zona privada: es una fuga en potencia (P276). */
export function privateRemoteLeak(presence: GitPresence): boolean {
  return presence === "remote";
}

/** True si la zona debe mostrarse / usarse con esa presencia git. */
export function isZoneVisible(zone: VaultZone, presence: GitPresence): boolean {
  if (zone === "private") return true;
  return presence !== "none";
}
