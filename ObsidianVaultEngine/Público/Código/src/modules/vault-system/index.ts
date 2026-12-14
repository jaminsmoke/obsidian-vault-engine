/**
 * API pública de dominio de Vault System (P227): tipos, rutas y reglas puras,
 * sin dependencias de Obsidian. La integración con Obsidian se expone en
 * `./host/index.ts`. Lo interno se importa por ruta relativa dentro del módulo.
 */
export type {
  ProjectVaultSnapshot,
  PublicAccess,
  VaultType,
  VaultZone,
} from "./model/types";
export {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  ZONE_FOLDER,
  subvaultFolder,
} from "./model/paths";
export { subvaultTypeDisplay } from "./model/tree";
export { canLogicalActOn } from "./model/permissions";
export { effectivePublicAccessForPath } from "./model/effective-access";

export {
  canUseLogicalWorkflows,
  enclosingFolder,
  isUnderLogical,
  logicalRoot,
  logicalRoots,
  logicalZoneOf,
} from "./logical";
