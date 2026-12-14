import { posix } from "../../../core/data/paths/posix";
import { optionalLayersForTarget, resolveOptionalRules } from "../protocol/rules";
import type {
  ProjectVaultSnapshot,
  PublicAccess,
  SubVaultRef,
} from "./types";
import { isPathInside } from "../../../core/data/paths/inside";

/** Subbóveda que contiene la ruta (o coincide con ella). */
function subvaultContaining(
  path: string,
  snapshot: ProjectVaultSnapshot,
): SubVaultRef | undefined {
  const target = posix(path);
  return snapshot.subvaults.find((sub) => {
    const folder = posix(sub.path);
    return isPathInside(target, folder);
  });
}

/**
 * `publicAccess` efectivo de una Lógica privada: Project → Zona → SubVault,
 * campo a campo, con defecto seguro `deny`.
 */
function effectivePublicAccessForSubvault(
  snapshot: ProjectVaultSnapshot,
  sub: SubVaultRef,
): PublicAccess {
  if (sub.protocol.type !== "logica" || sub.protocol.zone !== "private") {
    return "deny";
  }
  const layers = optionalLayersForTarget(snapshot, {
    kind: "subvault",
    path: sub.path,
  });
  return resolveOptionalRules(layers).publicAccess.value ?? "deny";
}

/** `publicAccess` efectivo para la subbóveda que contiene `path`. */
export function effectivePublicAccessForPath(
  snapshot: ProjectVaultSnapshot,
  path: string,
): PublicAccess {
  const sub = subvaultContaining(path, snapshot);
  return sub ? effectivePublicAccessForSubvault(snapshot, sub) : "deny";
}
