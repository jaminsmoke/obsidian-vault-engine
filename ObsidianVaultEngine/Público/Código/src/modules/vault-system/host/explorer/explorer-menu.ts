import { TFolder } from "obsidian";
import { t } from "../../../../core/i18n";
import type VaultEnginePlugin from "../../../../main";
import { openVaultControlPanel } from "../panel/control-panel";
import { controlTargetForFolder } from "../panel/control-target";

/** «Abrir panel de control» en el menú contextual de zonas y subbóvedas. */
export function registerVaultControlMenu(plugin: VaultEnginePlugin): void {
  plugin.registerEvent(
    plugin.app.workspace.on("file-menu", (menu, file) => {
      const snapshot = plugin.projectVault;
      if (!snapshot || !(file instanceof TFolder)) return;
      const target = controlTargetForFolder(file.path, snapshot);
      if (!target) return;
      menu.addItem((item) =>
        item
          .setTitle(t("vs.panel.open"))
          .setIcon("settings")
          .onClick(() => openVaultControlPanel(plugin, target)),
      );
    }),
  );
}
