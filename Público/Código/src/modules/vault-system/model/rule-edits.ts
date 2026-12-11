import type {
  ProjectVaultProtocol,
  PublicAccess,
  SubVaultProtocol,
  VaultZone,
} from "./types";

/**
 * Fija o borra `publicAccess` de una zona sin tocar el resto del protocolo:
 * conserva el título de zona escrito a mano, la otra zona y `rules` del proyecto.
 * `undefined` = heredar (se borra la clave).
 */
export function mergeZonePublicAccess(
  protocol: ProjectVaultProtocol,
  zone: VaultZone,
  value: PublicAccess | undefined,
): ProjectVaultProtocol {
  const zoneRules = { ...(protocol.zoneRules ?? {}) };
  const current = { ...(zoneRules[zone] ?? {}) };
  if (value === undefined) {
    delete current.publicAccess;
  } else {
    current.publicAccess = value;
  }
  if (Object.keys(current).length > 0) {
    zoneRules[zone] = current;
  } else {
    delete zoneRules[zone];
  }

  const next: ProjectVaultProtocol = { ...protocol };
  if (Object.keys(zoneRules).length > 0) {
    next.zoneRules = zoneRules;
  } else {
    delete next.zoneRules;
  }
  return next;
}

/** Fija o borra el `publicAccess` por defecto del proyecto (en `rules`). */
export function mergeProjectPublicAccess(
  protocol: ProjectVaultProtocol,
  value: PublicAccess | undefined,
): ProjectVaultProtocol {
  const rules = { ...(protocol.rules ?? {}) };
  if (value === undefined) {
    delete rules.publicAccess;
  } else {
    rules.publicAccess = value;
  }
  const next: ProjectVaultProtocol = { ...protocol };
  if (Object.keys(rules).length > 0) {
    next.rules = rules;
  } else {
    delete next.rules;
  }
  return next;
}

/** Fija o borra el `publicAccess` propio de una subbóveda. */
export function mergeSubVaultPublicAccess(
  protocol: SubVaultProtocol,
  value: PublicAccess | undefined,
): SubVaultProtocol {
  const next: SubVaultProtocol = { ...protocol };
  if (value === undefined) {
    delete next.publicAccess;
  } else {
    next.publicAccess = value;
  }
  return next;
}
