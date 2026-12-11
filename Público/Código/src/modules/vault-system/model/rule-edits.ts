import { allowsPublicAccessRule } from "../protocol/rules";
import type {
  OptionalVaultRules,
  ProjectVaultProtocol,
  PublicAccess,
  ScopeUserRule,
  SubVaultProtocol,
  VaultZone,
} from "./types";

function withCustomRules(
  rules: OptionalVaultRules | undefined,
  value: ScopeUserRule[] | undefined,
): OptionalVaultRules | undefined {
  const next: OptionalVaultRules = { ...(rules ?? {}) };
  if (value && value.length > 0) {
    next.customRules = value;
  } else {
    delete next.customRules;
  }
  return Object.keys(next).length > 0 ? next : undefined;
}

/** Fija o borra las reglas personalizadas del proyecto (en `rules`). */
export function mergeProjectCustomRules(
  protocol: ProjectVaultProtocol,
  value: ScopeUserRule[] | undefined,
): ProjectVaultProtocol {
  const next: ProjectVaultProtocol = { ...protocol };
  const rules = withCustomRules(protocol.rules, value);
  if (rules) next.rules = rules;
  else delete next.rules;
  return next;
}

/** Fija o borra las reglas personalizadas de una zona sin tocar la otra. */
export function mergeZoneCustomRules(
  protocol: ProjectVaultProtocol,
  zone: VaultZone,
  value: ScopeUserRule[] | undefined,
): ProjectVaultProtocol {
  const zoneRules = { ...(protocol.zoneRules ?? {}) };
  const current = withCustomRules(zoneRules[zone], value);
  if (current) zoneRules[zone] = current;
  else delete zoneRules[zone];
  const next: ProjectVaultProtocol = { ...protocol };
  if (Object.keys(zoneRules).length > 0) next.zoneRules = zoneRules;
  else delete next.zoneRules;
  return next;
}

/** Fija o borra las reglas personalizadas propias de una subbóveda. */
export function mergeSubVaultCustomRules(
  protocol: SubVaultProtocol,
  value: ScopeUserRule[] | undefined,
): SubVaultProtocol {
  const next: SubVaultProtocol = { ...protocol };
  const rules = withCustomRules(protocol.rules, value);
  if (rules) next.rules = rules;
  else delete next.rules;
  return next;
}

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

/**
 * Corrige la zona de una subbóveda (P199, `zone_mismatch`) al de su carpeta.
 * Conserva título y resto del protocolo; retira `publicAccess` si deja de ser legal.
 */
export function withSubVaultZone(
  protocol: SubVaultProtocol,
  zone: VaultZone,
): SubVaultProtocol {
  const next: SubVaultProtocol = { ...protocol, zone };
  if (!allowsPublicAccessRule(zone, protocol.type)) delete next.publicAccess;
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
