import { Notice, type Setting, type SettingDefinitionItem } from "obsidian";
import { asText } from "../../core/data";
import { errorMessage } from "../../core/runtime/errors";
import { normalizeLocaleMode, setLocaleMode, t, type LocaleMode } from "../../core/i18n";
import { refreshProjectVaultExplorer } from "../../modules/vault-system";
import { scopedKeySettingsHint } from "../../core/security/keys/scoped-key";
import { encryptionBackend } from "../../core/security/keys/secure";
import { validateBaseUrl } from "../../integrations/others/composio/settings/settings";
import type { ComposioSettingTab } from "./tab";
import { decorateSettingIcons } from "./appearance";
import { formatBytes, keyDesc, storeHintText } from "./helpers";
import {
  RECOMMENDED_PLUGINS,
  pluginSettingsUri,
  pluginState,
  type PluginState,
} from "../../integrations/obsidian/plugins";
import { assistedHost } from "../../integrations/obsidian/installer";
import { removeEditingToolbarMenu, syncEditingToolbar } from "../../integrations/obsidian/editing-toolbar";
import { ICONIC_PLUGIN_ID, syncProjectVaultIcons } from "../../integrations/obsidian/iconic";
import { RecommendedPluginsModal } from "../recommended-plugins";
import { promptAssistedInstall } from "../assisted-install";
import { normalizeSettingsSection, type SettingsSectionId } from "./sections";
import { ToolsSettingsPage } from "./tools-panel/page";

function integrationStatus(state: PluginState): string {
  if (state === "enabled") return t("integrations.statusEnabled");
  if (state === "disabled") return t("integrations.statusDisabled");
  return t("integrations.statusMissing");
}

function rememberSection(tab: ComposioSettingTab, section: SettingsSectionId): void {
  if (tab.plugin.settings.settingsSection === section) return;
  tab.plugin.settings.settingsSection = section;
  void tab.plugin.saveSettings();
}

export function getSettingDefinitions(this: ComposioSettingTab): SettingDefinitionItem[] {
  const settings = this.plugin.settings;
  const hasProjectKey = Boolean(settings.projectApiKey.trim());
  const secrets = Boolean(this.plugin.secretStore());
  const strength = encryptionBackend();
  const sessionText = settings.sessionId
    ? t("settings.sessionSaved")
    : t("settings.sessionNone");
  const toolsText = this.plugin.toolsLoaded
    ? t("settings.toolsLoaded", { count: this.plugin.tools.length })
    : t("settings.toolsNotLoaded");
  const projectFeedback = this.keyFeedback?.kind === "project" ? this.keyFeedback : null;
  const storeHint = storeHintText(secrets, strength);
  const urlCheck = validateBaseUrl(settings.baseUrl);
  const baseUrlDesc = urlCheck.ok
    ? t("settings.baseUrlDesc")
    : urlCheck.pideConfirmar
      ? t("settings.baseUrlForeign", { host: urlCheck.host })
      : t("settings.baseUrlInvalid", { reason: urlCheck.motivo });

  // Persistencia suave: si data.json trae una sección vieja, normalizar.
  settings.settingsSection = normalizeSettingsSection(settings.settingsSection);

  const definitions: SettingDefinitionItem[] = [
    {
      type: "page",
      id: "general",
      name: t("settings.section.general"),
      desc: t("settings.section.generalDesc"),
      items: [
        {
          id: "locale-mode",
          name: t("settings.localeMode"),
          desc: t("settings.localeModeDesc"),
          render: (setting) => {
            rememberSection(this, "general");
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
                  await this.plugin.saveSettings();
                  refreshProjectVaultExplorer();
                  this.display();
                }),
            );
          },
        },
      ],
    },
    {
      type: "page",
      id: "status",
      name: t("settings.section.status"),
      desc: t("settings.section.statusDesc"),
      items: [
        {
          id: "status-summary",
          name: t("settings.statusSummary"),
          aliases: t("settings.statusAliases").split(",").map((alias) => alias.trim()),
          desc: t("settings.statusSummaryDesc"),
          render: (setting) => {
            rememberSection(this, "status");
            this.renderStatusCard(setting);
          },
        },
      ],
    },
    {
      type: "page",
      id: "connection",
      name: t("settings.section.connection"),
      desc: t("settings.section.connectionDesc"),
      items: [
        {
          type: "group",
          id: "credentials",
          heading: t("settings.groupCredentials"),
          items: [
            {
              id: "project-key",
              name: t("settings.projectKeyName"),
              desc: keyDesc(
                hasProjectKey
                  ? t("settings.keyDescSaved", { hint: scopedKeySettingsHint() })
                  : t("settings.keyDescRequired", { hint: scopedKeySettingsHint() }),
                projectFeedback,
              ),
              render: (setting) => {
                rememberSection(this, "connection");
                this.renderKeyRow(setting, hasProjectKey);
              },
            },
            {
              id: "user-id",
              name: t("settings.userIdName"),
              desc: t("settings.userIdDesc", { userId: settings.userId }),
              render: (setting) => this.renderUserRow(setting),
            },
            {
              id: "store",
              name: t("settings.storeName"),
              desc: storeHint,
            },
          ],
        },
        {
          type: "group",
          id: "accounts",
          heading: t("settings.groupAccountsHeading"),
          items: [
            {
              id: "accounts-list",
              name: t("settings.accountsName"),
              desc: t("settings.accountsDesc", { userId: settings.userId }),
              render: (setting) => this.renderAccountsSection(setting),
            },
            {
              id: "disconnect-all",
              name: t("settings.disconnectAllName"),
              desc: t("settings.disconnectAllDesc"),
              render: (setting) => this.renderDisconnectAllRow(setting),
            },
          ],
        },
      ],
    },
    {
      type: "page",
      id: "catalog",
      name: t("settings.section.catalog"),
      desc: t("settings.section.catalogDesc"),
      items: [
        {
          type: "group",
          id: "catalog-policy",
          heading: t("settings.groupCatalogPolicy"),
          items: [
            {
              id: "toolkits",
              name: t("settings.toolkitsName"),
              desc: t("settings.toolkitsDesc"),
              control: { type: "text", key: "toolkits", placeholder: "gmail, github, slack" },
            },
            {
              id: "write",
              name: t("settings.writeName"),
              desc: t("settings.writeDesc"),
              control: { type: "toggle", key: "allowWriteActions" },
            },
            {
              id: "confirm-false",
              name: t("settings.confirmFalseName"),
              desc: t("settings.confirmFalseDesc"),
              control: { type: "toggle", key: "permitirConfirmFalse" },
            },
            {
              id: "tools",
              name: t("settings.toolsName"),
              desc: toolsText,
              render: (setting) => {
                rememberSection(this, "catalog");
                setting.addButton((button) =>
                  button
                    .setButtonText(t("common.refresh"))
                    .setDisabled(!hasProjectKey)
                    .onClick(async () => {
                      button.setDisabled(true);
                      try {
                        await this.plugin.refreshTools(true);
                        this.update();
                      } catch (error) {
                        new Notice(t("common.composioNotice", { message: errorMessage(error) }));
                        button.setDisabled(false);
                      }
                    }),
                );
              },
            },
            {
              id: "session",
              name: t("settings.sessionName"),
              desc: sessionText,
              render: (setting) => {
                setting.addButton((button) =>
                  button.setButtonText(t("settings.deleteSession")).onClick(async () => {
                    this.plugin.settings.sessionId = "";
                    await this.plugin.saveSettings();
                    new Notice(t("settings.sessionCleared"));
                    this.update();
                  }),
                );
              },
            },
          ],
        },
        {
          type: "group",
          id: "catalog-cache",
          heading: t("settings.groupCatalogCache"),
          items: [
            {
              id: "ttl",
              name: t("settings.ttlName"),
              desc: t("settings.ttlDesc"),
              control: { type: "number", key: "blockCacheTtl", min: 0, step: 1 },
            },
            {
              id: "block-cache",
              name: t("settings.blockCacheName"),
              desc: t("settings.blockCacheDesc"),
              render: (setting) => {
                setting.addButton((button) =>
                  button.setButtonText(t("settings.clearCache")).onClick(() => {
                    this.plugin.clearBlockCache();
                    new Notice(t("settings.blockCacheCleared"));
                  }),
                );
              },
            },
            {
              id: "catalog-cache",
              name: t("settings.catalogCacheName"),
              desc: t("settings.catalogCacheDesc"),
              render: (setting) => {
                const refreshDesc = async (): Promise<void> => {
                  const info = await this.plugin.getCacheInfo();
                  const total = info.toolkitsBytes + info.toolsBytes;
                  const text = total
                    ? t("settings.diskCopy", {
                        total: formatBytes(total),
                        apps: formatBytes(info.toolkitsBytes),
                        tools: formatBytes(info.toolsBytes),
                      })
                    : t("settings.noDiskCopy");
                  if (setting.descEl.isConnected) setting.descEl.setText(text);
                };
                void refreshDesc();
                setting.addButton((button) =>
                  button.setButtonText(t("settings.emptyCache")).onClick(async () => {
                    button.setDisabled(true);
                    await this.plugin.clearCaches();
                    new Notice(t("settings.catalogCacheCleared"));
                    await refreshDesc();
                    button.setDisabled(false);
                  }),
                );
              },
            },
          ],
        },
      ],
    },
    {
      type: "page",
      id: "security",
      name: t("settings.section.security"),
      desc: t("settings.section.securityDesc"),
      items: [
        {
          id: "safe-mode",
          name: t("settings.safeModeName"),
          desc: t("settings.safeModeDesc"),
          control: { type: "toggle", key: "modoSeguro" },
        },
        {
          id: "trusted",
          name: t("settings.trustedName"),
          desc: t("settings.trustedDesc"),
          control: {
            type: "text",
            key: "carpetasConfiables",
            placeholder: t("settings.trustedPlaceholder"),
          },
        },
        {
          id: "image-domains",
          name: t("settings.imageDomainsName"),
          desc: t("settings.imageDomainsDesc"),
          control: {
            type: "text",
            key: "dominiosImagenPermitidos",
            placeholder: "github.com, avatars.githubusercontent.com",
          },
        },
      ],
    },
    {
      type: "page",
      id: "workspaces",
      name: t("settings.section.workspaces"),
      desc: t("settings.section.workspacesDesc"),
      items: [
        {
          id: "workspaces",
          name: t("settings.workspacesName"),
          desc: hasProjectKey
            ? t("settings.workspacesDesc")
            : t("settings.workspacesNeedsKey"),
          control: { type: "toggle", key: "workspacesEnabled" },
        },
        {
          id: "inspector-open",
          name: t("settings.inspectorOnOpenName"),
          desc: t("settings.inspectorOnOpenDesc"),
          control: { type: "toggle", key: "inspectorOnOpen" },
        },
      ],
    },
    {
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
          const state = pluginState(this.app, recommended.id);
          return {
            id: `integration-${recommended.id}`,
            name: t(recommended.nameKey),
            desc: `${t(recommended.descKey)} · ${integrationStatus(state)}${recommended.required ? ` · ${t("integrations.dependency")}` : ""}`,
            render: (setting: Setting) => {
              rememberSection(this, "integrations");
              if (state === "enabled") {
                setting.addToggle((toggle) =>
                  toggle
                    .setValue(Boolean(settings.integrations[recommended.id]))
                    .onChange(async (value) => {
                      settings.integrations[recommended.id] = value;
                      await this.plugin.saveSettings();
                      if (recommended.id === "editing-toolbar") {
                        if (value) void syncEditingToolbar(this.plugin.app);
                        else void removeEditingToolbarMenu(this.plugin.app);
                      }
                      if (recommended.id === ICONIC_PLUGIN_ID && value && this.plugin.projectVault) {
                        syncProjectVaultIcons(this.plugin.app, settings);
                      }
                    }),
                );
                return;
              }
              if (settings.assistedInstall && assistedHost(this.app)) {
                setting.addButton((button) =>
                  button
                    .setButtonText(t("integrations.install"))
                    .setCta()
                    .onClick(() => {
                      void promptAssistedInstall(this.plugin, recommended);
                    }),
                );
              }
              setting.addButton((button) =>
                button
                  .setButtonText(t("integrations.open"))
                  .onClick(() => {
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
                new RecommendedPluginsModal(this.plugin).open();
              }),
            );
          },
        },
      ],
    },
    {
      type: "page",
      id: "advanced",
      name: t("settings.section.advanced"),
      desc: t("settings.section.advancedDesc"),
      items: [
        {
          id: "base-url",
          name: t("settings.baseUrlName"),
          desc: baseUrlDesc,
          control: {
            type: "text",
            key: "baseUrl",
            placeholder: "https://backend.composio.dev/api/v3.1",
            validate: (value) => {
              const check = validateBaseUrl(asText(value));
              return check.ok || check.pideConfirmar ? undefined : check.motivo;
            },
          },
        },
      ],
    },
    {
      type: "page",
      id: "tools",
      name: t("settings.section.tools"),
      desc: t("settings.section.toolsDesc"),
      page: () => new ToolsSettingsPage(this.plugin),
    },
  ];

  void Promise.resolve().then(() => {
    decorateSettingIcons(this);
  });
  return definitions;
}
