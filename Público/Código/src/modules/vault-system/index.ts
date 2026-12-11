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
} from "./model/types";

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
} from "./model/paths";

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

export { isZoneVisible, publicPublication } from "./model/visibility";
export { validateContainment } from "./model/containment";
export type { ContainmentIssue } from "./model/containment";
export { canLogicalActOn, publicAccessFromProtocol } from "./model/permissions";
export {
  effectivePublicAccessForPath,
  effectivePublicAccessForSubvault,
  subvaultContaining,
} from "./model/effective-access";
export type { LogicalActor, VaultTarget } from "./model/permissions";

export { discoverProjectVault } from "./discover";
export type { DiscoverOptions } from "./discover";

export { planEmptyProjectVault } from "./scaffold/scaffold-plan";
export type {
  ScaffoldFile,
  ScaffoldPlan,
  ScaffoldProjectOptions,
} from "./scaffold/scaffold-plan";
export { scaffoldEmptyProjectVault } from "./scaffold/scaffold";
export {
  defaultProjectVaultGitignore,
  privateZoneGitignoreBlock,
} from "./scaffold/gitignore-template";

export { discoverProjectVaultFromAppAsync } from "./host/obsidian";
export { applyProjectVaultHygiene } from "./host/hygiene";
export {
  ensureHygieneConsent,
  hygieneAllowed,
  normalizeHygieneConsent,
  promptHygieneConsentOnce,
} from "./host/hygiene-consent";
export {
  isExplorerPaintLocked,
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
  withExplorerPaintLock,
} from "./host/explorer";
export { openVaultControlPanel } from "./host/control-panel";
export { registerVaultControlMenu } from "./host/explorer-menu";
export { openDocumentMoves } from "./host/document-moves";
export type { ControlPanelTarget } from "./host/control-panel";
export {
  openInitProjectVaultModal,
  offerPrivateIgnore,
  registerProjectVaultInitOffer,
  shouldOfferProjectVaultInit,
} from "./host/init-project";
export {
  isEligibleForProjectVaultInit,
  projectVaultInitState,
  projectVaultIdFromName,
} from "./scaffold/init-eligibility";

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
} from "./model/tree";
export type { VaultTrackLabel, VaultTreeRole } from "./model/tree";

export {
  allowsPublicAccessRule,
  clampOptionalRules,
  optionalLayersForTarget,
  protocolFactsFor,
  resolveOptionalRules,
} from "./protocol/rules";
export type {
  ProtocolFact,
  ResolvedOptionalRules,
  RuleLayer,
} from "./protocol/rules";
export {
  PROJECT_VAULT_IGNORE_FILTERS,
  SHOW_UNSUPPORTED_FILES_CONFIG_KEY,
  isBuildNoisePath,
  mergeIgnoreFilters,
  needsShowUnsupportedFiles,
  pruneIgnoredUnresolvedLinks,
} from "./hygiene/hygiene";
