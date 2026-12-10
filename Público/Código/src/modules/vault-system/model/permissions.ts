import type { PublicAccess, SubVaultProtocol, VaultZone } from "./types";

export type LogicalActor = {
  zone: VaultZone;
  /** Debe ser lógica; otros tipos no actúan como motor de flujos. */
  type: "logica";
  publicAccess?: PublicAccess;
};

export type VaultTarget = {
  zone: VaultZone;
};

/**
 * Regla de actuación del Logical:
 * - público → solo público
 * - privado → privado siempre; público solo con `publicAccess: "allow"`
 */
export function canLogicalActOn(actor: LogicalActor, target: VaultTarget): boolean {
  if (actor.zone === "public") return target.zone === "public";
  if (target.zone === "private") return true;
  return (actor.publicAccess ?? "deny") === "allow";
}

/** Lee el permiso desde el protocolo de una subbóveda lógica privada. */
export function publicAccessFromProtocol(protocol: SubVaultProtocol): PublicAccess {
  if (protocol.type !== "logica" || protocol.zone !== "private") return "deny";
  return protocol.publicAccess ?? "deny";
}
