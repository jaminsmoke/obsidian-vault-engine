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
import { ToolsSettingsPage } from "../tools-panel/page";
import { buildCatalogSettingsPage } from "./catalog";
import { buildConnectionSettingsPage } from "./connection";
import { refreshSettingsPage } from "./refresh";
import { rememberSection } from "./remember-section";
import { buildStatusSettingsPage } from "./status";

function integrationStatus(state: PluginState): string {
  if (state === "enabled") return t("integrations.statusEnabled");
  if (state === "disabled") return t("integrations.statusDisabled");
  return t("integrations.statusMissing");
}

export interface ComposioPageOptions {
  connection: {
    hasProjectKey: boolean;
    projectFeedbackDesc: string | DocumentFragment;
    storeHint: string;
  };
  catalog: { hasProjectKey: boolean; toolsText: string; sessionText: string };
}

function composioItems(tab: VaultEngineSettingTab): SettingDefinitionItem[] {
  const settings = tab.plugin.settings;
  const hasKey = Boolean(settings.projectApiKey.trim());
  return [
    {
      id: "integrations-composio-summary",
      name: t("settings.integrations.composioStatus"),
      desc: t("settings.integrations.composioStatusDesc", {
        key: hasKey ? t("settings.integrations.keySaved") : t("settings.integrations.keyMissing"),
        user: settings.userId,
      }),
      render: (setting) => {
        setting.addButton((button) =>
          button
            .setButtonText(t("settings.integrations.openConnection"))
            .onClick(() => tab.plugin.openSettingsSection("integrations/composio/connection")),
        );
        setting.addButton((button) =>
          button
            .setButtonText(t("settings.integrations.openCatalog"))
            .onClick(() => tab.plugin.openSettingsSection("integrations/composio/catalog")),
        );
        setting.addButton((button) =>
          button
            .setButtonText(t("settings.integrations.openTools"))
            .onClick(() => tab.plugin.openSettingsSection("integrations/composio/tools")),
        );
      },
    },
    {
      id: "integrations-composio-about",
      name: t("settings.integrations.composioAbout"),
      desc: t("settings.integrations.composioAboutDesc"),
    },
  ];
}

function pluginItems(tab: VaultEngineSettingTab): SettingDefinitionItem[] {
  const settings = tab.plugin.settings;
  return [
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
                  void promptAssistedInstall(tab.plugin, recommended, () =>
                    refreshSettingsPage(tab),
                  );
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
            new RecommendedPluginsModal(tab.plugin, () => refreshSettingsPage(tab)).open();
          }),
        );
      },
    },
  ];
}

function obsidianItems(tab: VaultEngineSettingTab): SettingDefinitionItem[] {
  return [
    {
      id: "inspector-open",
      name: t("settings.inspectorOnOpenName"),
      desc: t("settings.inspectorOnOpenDesc"),
      control: { type: "toggle", key: "inspectorOnOpen" },
    },
    {
      id: "integrations-obsidian-settings",
      name: t("settings.integrations.obsidianSettings"),
      desc: t("settings.integrations.obsidianSettingsDesc"),
      render: (setting) => {
        setting.addButton((button) =>
          button.setButtonText(t("settings.integrations.openObsidianSettings")).onClick(() => {
            const settingApp = (tab.app as unknown as { setting?: { open: () => void } }).setting;
            settingApp?.open();
          }),
        );
      },
    },
  ];
}

/** Página Ajustes → Integraciones, con subpáginas por familia. */
export function buildIntegrationsSettingsPage(
  tab: VaultEngineSettingTab,
  opts: ComposioPageOptions,
): SettingDefinitionItem {
  return {
    type: "page",
    id: "integrations",
    name: t("settings.section.integrations"),
    desc: t("settings.section.integrationsDesc"),
    items: [
      {
        type: "page",
        id: "composio",
        name: t("settings.integrations.composio"),
        desc: t("settings.integrations.composioDesc"),
        items: [
          {
            ...buildStatusSettingsPage(tab),
            id: "composio-status",
          },
          {
            ...buildConnectionSettingsPage(tab, opts.connection),
            id: "composio-connection",
          },
          {
            ...buildCatalogSettingsPage(tab, opts.catalog),
            id: "composio-catalog",
          },
          {
            type: "page",
            id: "composio-tools",
            name: t("settings.section.tools"),
            desc: t("settings.section.toolsDesc"),
            page: () => new ToolsSettingsPage(tab.plugin),
          },
          ...composioItems(tab),
        ],
      },
      {
        type: "page",
        id: "plugins",
        name: t("settings.integrations.plugins"),
        desc: t("settings.integrations.pluginsDesc"),
        items: pluginItems(tab),
      },
      {
        type: "page",
        id: "obsidian-core",
        name: t("settings.integrations.obsidian"),
        desc: t("settings.integrations.obsidianDesc"),
        items: obsidianItems(tab),
      },
    ],
  };
}
