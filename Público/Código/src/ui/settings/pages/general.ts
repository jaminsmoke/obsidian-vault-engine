import type { SettingDefinitionItem } from "obsidian";
import { normalizeLocaleMode, setLocaleMode, t, type LocaleMode } from "../../../core/i18n";
import { refreshProjectVaultExplorer } from "../../../modules/vault-system/host";
import type { VaultEngineSettingTab } from "../tab";
import { breadcrumbItem } from "../breadcrumb";
import { rememberSection } from "./remember-section";
import { buildVaultsSettingsPage } from "./vaults";

/** Página Ajustes → General (idioma, etc.). */
export function buildGeneralSettingsPage(tab: VaultEngineSettingTab): SettingDefinitionItem {
  const settings = tab.plugin.settings;
  return {
    type: "page",
    id: "general",
    name: t("settings.section.general"),
    desc: t("settings.section.generalDesc"),
    items: [
      breadcrumbItem([t("settings.section.general")]),
      {
        id: "locale-mode",
        name: t("settings.localeMode"),
        desc: t("settings.localeModeDesc"),
        render: (setting) => {
          rememberSection(tab, "general");
          settings.localeMode = normalizeLocaleMode(settings.localeMode);
          setting.addDropdown((dropdown) =>
            dropdown
              .addOption("obsidian", t("settings.localeMode.obsidian"))
              .addOption("es", t("settings.localeMode.es"))
              .addOption("en", t("settings.localeMode.en"))
              .setValue(settings.localeMode)
              .onChange(async (value) => {
                const mode: LocaleMode = normalizeLocaleMode(value);
                settings.localeMode = mode;
                setLocaleMode(mode);
                await tab.plugin.saveSettings();
                refreshProjectVaultExplorer();
                // update() reevalúa la página en su sitio; display() desde el
                // propio desplegable dejaba la sección en blanco (P176).
                tab.update();
              }),
          );
        },
      },
      {
        id: "inspector-open",
        name: t("settings.inspectorOnOpenName"),
        desc: t("settings.inspectorOnOpenDesc"),
        control: { type: "toggle", key: "inspectorOnOpen" },
      },
      buildVaultsSettingsPage(tab),
    ],
  };
}
