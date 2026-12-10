import { Notice } from "obsidian";
import { t } from "../core/i18n";
import { syncProjectVaultIcons } from "../integrations/obsidian/iconic";
import type ComposioToolsPlugin from "../main";
import {
  applyProjectVaultHygiene,
  discoverProjectVaultFromAppAsync,
  openInitProjectVaultModal,
  PROJECT_VAULT_PROTOCOL_NAME,
  refreshProjectVaultExplorer,
  registerProjectVaultExplorer,
  registerProjectVaultInitOffer,
} from "../modules/vault-system";

/** Registra explorer, oferta de init, discover y comando Project Vault. */
export function registerVaultSystemHost(plugin: ComposioToolsPlugin): void {
  registerProjectVaultExplorer(plugin);
  registerProjectVaultInitOffer(plugin);

  void discoverProjectVaultFromAppAsync(plugin.app).then((snapshot) => {
    plugin.projectVault = snapshot;
    refreshProjectVaultExplorer();
    if (!snapshot) return;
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
    id: "init-project-vault",
    name: t("cmd.initProjectVault"),
    callback: () => {
      if (
        plugin.projectVault ||
        plugin.app.vault.getAbstractFileByPath(PROJECT_VAULT_PROTOCOL_NAME)
      ) {
        new Notice(t("vs.init.already"));
        return;
      }
      openInitProjectVaultModal(plugin);
    },
  });
}
