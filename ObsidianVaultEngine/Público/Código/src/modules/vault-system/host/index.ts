/**
 * API pública de host de Vault System (P227): integración con Obsidian
 * (explorador, panel de control, higiene e inicialización). El dominio puro
 * se expone en `../index.ts`.
 */
export { discoverProjectVaultFromAppAsync } from "./obsidian";
export { containmentIssueMessage } from "./issue-message";
export { applyProjectVaultHygiene } from "./hygiene";
export {
  hygieneAllowed,
  normalizeHygieneConsent,
  promptHygieneConsentOnce,
} from "./hygiene-consent";
export {
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
} from "./explorer/explorer";
export { openVaultControlPanel } from "./panel/control-panel";
export { panelTargetIcon } from "./panel/panel-sections";
export { registerVaultControlMenu } from "./explorer/explorer-menu";
export { openDocumentMoves } from "./document-moves-modal";
export { openMoveProjectModal, undoProjectMove } from "./move-project";
export {
  offerPrivateIgnore,
  openInitProjectVaultModal,
  registerProjectVaultInitOffer,
} from "./init-project";
