import { SettingPage } from "obsidian";
import { t } from "../../../core/i18n";
import type VaultEnginePlugin from "../../../main";
import { ToolsPanel } from "./panel";

/** Página de Ajustes que monta el panel de tools (P127). */
export class ToolsSettingsPage extends SettingPage {
  private readonly plugin: VaultEnginePlugin;
  private panel: ToolsPanel | null = null;

  constructor(plugin: VaultEnginePlugin) {
    super();
    this.plugin = plugin;
    this.title = t("settings.section.tools");
  }

  display(): void {
    this.plugin.settings.settingsSection = "integrations";
    void this.plugin.saveSettings();
    this.containerEl.empty();
    this.containerEl.addClass("ve-tools-settings-page");
    this.panel = new ToolsPanel(this.plugin);
    void this.panel.mount(this.containerEl);
  }

  hide(): void {
    this.panel?.unmount();
    this.panel = null;
    super.hide();
  }
}
