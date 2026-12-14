import { Notice } from "obsidian";
import { t } from "../core/i18n";
import { errorMessage } from "../core/runtime/errors";
import { syncProjectVaultIcons } from "../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../main";
import {
  applyProjectVaultHygiene,
  discoverProjectVaultFromAppAsync,
  hygieneAllowed,
  promptHygieneConsentOnce,
  openInitProjectVaultModal,
  openDocumentMoves,
  openMoveProjectModal,
  undoProjectMove,
  offerPrivateIgnore,
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
  registerProjectVaultInitOffer,
  registerVaultControlMenu,
  openVaultControlPanel,
} from "../modules/vault-system/host";

/** Registra explorer, oferta de init, discover y comando Project Vault. */
export function registerVaultSystemHost(plugin: VaultEnginePlugin): void {
  registerProjectVaultExplorer(plugin);
  registerProjectVaultInitOffer(plugin);
  registerVaultControlMenu(plugin);

  void discoverProjectVaultFromAppAsync(plugin.app).then((snapshot) => {
    plugin.projectVault = snapshot;
    refreshProjectVaultExplorer();
    if (!snapshot) return;
    if (snapshot.issues.length > 0) {
      new Notice(t("vs.issues.notice", { count: snapshot.issues.length }), 8000);
    }
    void offerPrivateIgnore(plugin);
    // P191: sin permiso explícito no se toca `configDir/app.json`.
    if (hygieneAllowed(plugin.settings.projectVaultHygieneConsent)) {
      applyProjectVaultHygiene(plugin.app);
    } else {
      promptHygieneConsentOnce(plugin);
    }
    syncProjectVaultIcons(plugin.app, plugin.settings);
    plugin.registerEvent(
      plugin.app.metadataCache.on("resolved", () => {
        if (plugin.projectVault) {
          applyProjectVaultHygiene(plugin.app, { syncFilters: false });
        }
      }),
    );
  });

  plugin.addCommand({
    id: "organize-project-documents",
    name: t("vs.move.title"),
    callback: () => openDocumentMoves(plugin),
  });

  plugin.addCommand({
    id: "open-vault-panel",
    name: t("cmd.openVaultPanel"),
    checkCallback: (checking) => {
      if (!plugin.projectVault) return false;
      if (!checking) openVaultControlPanel(plugin, { kind: "project" });
      return true;
    },
  });

  plugin.addCommand({
    id: "move-project-to-folder",
    name: t("cmd.moveProjectRoot"),
    checkCallback: (checking) => {
      if (!plugin.projectVault || plugin.projectVault.root) return false;
      if (!checking) openMoveProjectModal(plugin);
      return true;
    },
  });

  plugin.addCommand({
    id: "undo-move-project-to-folder",
    name: t("cmd.undoMoveProjectRoot"),
    checkCallback: (checking) => {
      if (!plugin.projectVault?.root) return false;
      if (!checking) {
        void undoProjectMove(plugin).catch((error: unknown) => {
          new Notice(errorMessage(error), 8000);
        });
      }
      return true;
    },
  });

  plugin.addCommand({
    id: "init-project-vault",
    name: t("cmd.initProjectVault"),
    callback: () => {
      openInitProjectVaultModal(plugin);
    },
  });
}
