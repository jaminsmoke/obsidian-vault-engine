import type { GitPresence, PublicPublication, VaultZone } from "./types";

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

/** True si la zona debe mostrarse / usarse con esa presencia git. */
export function isZoneVisible(zone: VaultZone, presence: GitPresence): boolean {
  if (zone === "private") return true;
  return presence !== "none";
}
