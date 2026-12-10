export type {
  GitPresence,
  OptionalVaultRules,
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
  canUseLogicalWorkflows,
  enclosingFolder,
  isUnderLogical,
  logicalRoot,
  logicalRoots,
  logicalZoneOf,
} from "./logical";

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
export {
  defaultProjectVaultGitignore,
  privateZoneGitignoreBlock,
} from "./gitignore-template";

export { discoverProjectVaultFromAppAsync } from "./host/obsidian";
export { applyProjectVaultHygiene } from "./host/hygiene";
export {
  isExplorerPaintLocked,
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
  withExplorerPaintLock,
} from "./host/explorer";
export { openVaultControlPanel } from "./host/control-panel";
export type { ControlPanelTarget } from "./host/control-panel";
export {
  openInitProjectVaultModal,
  registerProjectVaultInitOffer,
  shouldOfferProjectVaultInit,
} from "./host/init-project";
export {
  isEligibleForProjectVaultInit,
  projectVaultIdFromName,
} from "./init-eligibility";

export {
  classifyVaultFolder,
  findSubvault,
  isVaultZoneFolder,
  resolveFolderZone,
  subvaultTypeDisplay,
  subvaultTypeLabel,
  vaultTrackDisplay,
  vaultTrackLabel,
  vaultTrackLabelForNode,
  vaultTreeRoleDisplay,
  vaultTreeRoleLabel,
  visibleZoneFolders,
  zoneOfFolder,
} from "./tree";
export type { VaultTrackLabel, VaultTreeRole } from "./tree";

export {
  allowsPublicAccessRule,
  clampOptionalRules,
  optionalLayersForTarget,
  protocolFactsFor,
  resolveOptionalRules,
} from "./rules";
export type {
  ProtocolFact,
  ResolvedOptionalRules,
  RuleLayer,
} from "./rules";
export {
  PROJECT_VAULT_IGNORE_FILTERS,
  SHOW_UNSUPPORTED_FILES_CONFIG_KEY,
  isBuildNoisePath,
  mergeIgnoreFilters,
  needsShowUnsupportedFiles,
  pruneIgnoredUnresolvedLinks,
} from "./hygiene";
