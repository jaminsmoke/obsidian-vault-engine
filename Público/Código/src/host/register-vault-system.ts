import { t } from "../core/i18n";
import { syncProjectVaultIcons } from "../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../main";
import {
  applyProjectVaultHygiene,
  discoverProjectVaultFromAppAsync,
  openInitProjectVaultModal,
  openDocumentMoves,
  offerPrivateIgnore,
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
  registerProjectVaultInitOffer,
} from "../modules/vault-system";

/** Registra explorer, oferta de init, discover y comando Project Vault. */
export function registerVaultSystemHost(plugin: VaultEnginePlugin): void {
  registerProjectVaultExplorer(plugin);
  registerProjectVaultInitOffer(plugin);

  void discoverProjectVaultFromAppAsync(plugin.app).then((snapshot) => {
    plugin.projectVault = snapshot;
    refreshProjectVaultExplorer();
    if (!snapshot) return;
    void offerPrivateIgnore(plugin);
    applyProjectVaultHygiene(plugin.app);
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
    id: "init-project-vault",
    name: t("cmd.initProjectVault"),
    callback: () => {
      openInitProjectVaultModal(plugin);
    },
  });
}
