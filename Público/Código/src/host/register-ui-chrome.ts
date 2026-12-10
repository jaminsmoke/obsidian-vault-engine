import { addIcon } from "obsidian";
import {
  VAULT_ENGINE_ICON,
  VAULT_ENGINE_ICON_SVG,
} from "../core/plugin-identity";
import { createInlineEditorExtension } from "../modules/documents/frames/inline-editor";
import { registerInlinePostProcessor } from "../modules/documents/inline-render";
import type VaultEnginePlugin from "../main";

/** Ribbon, status bar, editor inline y post-processor. */
export function registerUiChrome(plugin: VaultEnginePlugin): void {
  plugin.registerEditorExtension(createInlineEditorExtension(plugin));
  registerInlinePostProcessor(plugin);

  addIcon(VAULT_ENGINE_ICON, VAULT_ENGINE_ICON_SVG);
  plugin.addRibbonIcon(VAULT_ENGINE_ICON, "Vault Engine", () => {
    plugin.openToolsSettings();
  });

  const status = plugin.addStatusBarItem();
  status.setText("Vault Engine");
  status.addClass("mod-clickable");
  status.onClickEvent(() => {
    plugin.openToolsSettings();
  });
}
