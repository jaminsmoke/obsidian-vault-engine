export type {
  GitPresence,
  ProjectVaultProtocol,
  ProjectVaultSnapshot,
  PublicAccess,
  PublicPublication,
  SubVaultProtocol,
  SubVaultRef,
  VaultType,
  VaultZone,
} from "./types";

export {
  ALL_VAULT_TYPES,
  ALL_VAULT_ZONES,
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
  TYPE_FOLDER,
  VAULT_SYSTEM_FORMAT_VERSION,
  ZONE_FOLDER,
  isUnderPrivateZone,
  isUnderPublicZone,
  subvaultFolder,
  subvaultProtocolPath,
} from "./paths";

export {
  defaultProjectVaultProtocol,
  defaultSubVaultProtocol,
  parseProjectVaultProtocol,
  parseSubVaultProtocol,
  serializeProjectVaultProtocol,
  serializeSubVaultProtocol,
} from "./protocol/format";

export { detectGitPresence } from "./git/presence";
export type { PathExists, ReadText } from "./git/presence";

export { isZoneVisible, publicPublication } from "./visibility";
export { validateContainment } from "./containment";
export type { ContainmentIssue } from "./containment";
export { canLogicalActOn, publicAccessFromProtocol } from "./permissions";
export type { LogicalActor, VaultTarget } from "./permissions";

export { discoverProjectVault } from "./discover";
export type { DiscoverOptions } from "./discover";

export { planEmptyProjectVault } from "./scaffold-plan";
export type { ScaffoldFile, ScaffoldPlan, ScaffoldProjectOptions } from "./scaffold-plan";
export { scaffoldEmptyProjectVault } from "./scaffold";

export { discoverProjectVaultFromAppAsync } from "./host/obsidian";
export { applyProjectVaultHygiene } from "./host/hygiene";
export {
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
} from "./host/explorer";

export {
  classifyVaultFolder,
  findSubvault,
  isVaultZoneFolder,
  subvaultTypeLabel,
  vaultTrackLabel,
  vaultTreeRoleLabel,
  visibleZoneFolders,
} from "./tree";
export type { VaultTrackLabel, VaultTreeRole } from "./tree";
export {
  PROJECT_VAULT_IGNORE_FILTERS,
  SHOW_UNSUPPORTED_FILES_CONFIG_KEY,
  isBuildNoisePath,
  mergeIgnoreFilters,
  needsShowUnsupportedFiles,
  pruneIgnoredUnresolvedLinks,
} from "./hygiene";
