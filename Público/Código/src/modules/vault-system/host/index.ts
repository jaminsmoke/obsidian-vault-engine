/**
 * API pública de host de Vault System (P227): integración con Obsidian
 * (explorador, panel de control, higiene e inicialización). El dominio puro
 * se expone en `../index.ts`.
 */
export { discoverProjectVaultFromAppAsync } from "./obsidian";
export { applyProjectVaultHygiene } from "./hygiene";
export {
  hygieneAllowed,
  normalizeHygieneConsent,
  promptHygieneConsentOnce,
} from "./hygiene-consent";
export {
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
} from "./explorer";
export { openVaultControlPanel } from "./control-panel";
export { registerVaultControlMenu } from "./explorer-menu";
export { openDocumentMoves } from "./document-moves";
export {
  offerPrivateIgnore,
  openInitProjectVaultModal,
  registerProjectVaultInitOffer,
} from "./init-project";
