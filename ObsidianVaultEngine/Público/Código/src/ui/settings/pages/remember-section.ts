import type { VaultEngineSettingTab } from "../tab";
import type { SettingsSectionId } from "../sections";

/** Persiste la sección activa al renderizar una fila. */
export function rememberSection(tab: VaultEngineSettingTab, section: SettingsSectionId): void {
  if (tab.plugin.settings.settingsSection === section) return;
  tab.plugin.settings.settingsSection = section;
  void tab.plugin.saveSettings();
}
