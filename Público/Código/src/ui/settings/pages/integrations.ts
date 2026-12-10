import { type Setting, type SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import { removeEditingToolbarMenu, syncEditingToolbar } from "../../../integrations/obsidian/editing-toolbar";
import { ICONIC_PLUGIN_ID, syncProjectVaultIcons } from "../../../integrations/obsidian/iconic";
import { assistedHost } from "../../../integrations/obsidian/installer";
import {
  RECOMMENDED_PLUGINS,
  hasIntegrationConsent,
  setIntegrationConsent,
  pluginSettingsUri,
  pluginState,
  type PluginState,
} from "../../../integrations/obsidian/plugins";
import { RecommendedPluginsModal } from "../../recommended-plugins";
import { promptAssistedInstall } from "../../assisted-install";
import type { VaultEngineSettingTab } from "../tab";
import { rememberSection } from "./remember-section";

function integrationStatus(state: PluginState): string {
  if (state === "enabled") return t("integrations.statusEnabled");
  if (state === "disabled") return t("integrations.statusDisabled");
  return t("integrations.statusMissing");
}

/** Página Ajustes → Integraciones. */
export function buildIntegrationsSettingsPage(tab: VaultEngineSettingTab): SettingDefinitionItem {
  const settings = tab.plugin.settings;
  return {
    type: "page",
    id: "integrations",
    name: t("settings.section.integrations"),
    desc: t("settings.section.integrationsDesc"),
    items: [
      {
        id: "integrations-assisted",
        name: t("integrations.assistedName"),
        desc: t("integrations.assistedDesc"),
        control: { type: "toggle", key: "assistedInstall" },
      },
      ...RECOMMENDED_PLUGINS.map((recommended) => {
        const state = pluginState(tab.app, recommended.id);
        return {
          id: `integration-${recommended.id}`,
          name: t(recommended.nameKey),
          desc: `${t(recommended.descKey)} · ${integrationStatus(state)}${recommended.required ? ` · ${t("integrations.dependency")}` : ""}`,
          render: (setting: Setting) => {
            rememberSection(tab, "integrations");
            if (state === "enabled") {
              setting.addToggle((toggle) =>
                toggle
                  .setValue(hasIntegrationConsent(settings, recommended.id))
                  .onChange(async (value) => {
                    setIntegrationConsent(settings, recommended.id, value);
                    await tab.plugin.saveSettings();
                    if (recommended.id === "editing-toolbar") {
                      if (value) void syncEditingToolbar(tab.plugin.app);
                      else void removeEditingToolbarMenu(tab.plugin.app);
                    }
                    if (recommended.id === ICONIC_PLUGIN_ID && value && tab.plugin.projectVault) {
                      syncProjectVaultIcons(tab.plugin.app, settings);
                    }
                  }),
              );
              return;
            }
            if (settings.assistedInstall && assistedHost(tab.app)) {
              setting.addButton((button) =>
                button
                  .setButtonText(t("integrations.install"))
                  .setCta()
                  .onClick(() => {
                    void promptAssistedInstall(tab.plugin, recommended, () => tab.display());
                  }),
              );
            }
            setting.addButton((button) =>
              button.setButtonText(t("integrations.open")).onClick(() => {
                window.open(pluginSettingsUri(recommended.id), "_blank");
              }),
            );
          },
        };
      }),
      {
        id: "integrations-review",
        name: t("integrations.review"),
        desc: t("integrations.reviewDesc"),
        render: (setting) => {
          setting.addButton((button) =>
            button.setButtonText(t("integrations.review")).onClick(() => {
              new RecommendedPluginsModal(tab.plugin).open();
            }),
          );
        },
      },
    ],
  };
}
