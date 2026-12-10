import { Notice, type Setting, type SettingDefinitionItem } from "obsidian";
import { asText } from "../../core/data";
import { errorMessage } from "../../core/runtime/errors";
import { t } from "../../core/i18n";
import { scopedKeySettingsHint } from "../../core/security/keys/scoped-key";
import { encryptionBackend } from "../../core/security/keys/secure";
import { validateBaseUrl } from "../../core/composio/settings/settings";
import type { ComposioSettingTab } from "./tab";
import {
  decorateSettingIcons,
  groupCollapseButton,
  groupCollapseClass,
  syncGroupCollapsedClasses,
} from "./appearance";
import { formatBytes, keyDesc, storeHintText } from "./helpers";
import {
  RECOMMENDED_PLUGINS,
  pluginSettingsUri,
  pluginState,
  type PluginState,
} from "../../integrations/plugins";
import { assistedHost } from "../../integrations/installer";
import { removeEditingToolbarMenu, syncEditingToolbar } from "../../integrations/editing-toolbar";
import { ICONIC_PLUGIN_ID, syncProjectVaultIcons } from "../../integrations/iconic";
import { RecommendedPluginsModal } from "../recommended-plugins";
import { promptAssistedInstall } from "../assisted-install";

function integrationStatus(state: PluginState): string {
  if (state === "enabled") return t("integrations.statusEnabled");
  if (state === "disabled") return t("integrations.statusDisabled");
  return t("integrations.statusMissing");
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

  const definitions: SettingDefinitionItem[] = [
    {
      type: "group",
      id: "status",
      heading: t("settings.groupStatus"),
      cls: groupCollapseClass(this, "status"),
      extraButtons: [groupCollapseButton(this, "status")],
      items: [
        {
          id: "status-summary",
          name: t("settings.statusSummary"),
          aliases: t("settings.statusAliases").split(",").map((alias) => alias.trim()),
          desc: t("settings.statusSummaryDesc"),
          render: (setting) => this.renderStatusCard(setting),
        },
      ],
    },
    {
      type: "group",
      id: "connection",
      heading: t("settings.groupConnection"),
      cls: groupCollapseClass(this, "connection"),
      extraButtons: [groupCollapseButton(this, "connection")],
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
          render: (setting) => this.renderKeyRow(setting, hasProjectKey),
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
      heading: t("settings.groupAccounts"),
      cls: groupCollapseClass(this, "accounts"),
      extraButtons: [groupCollapseButton(this, "accounts")],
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
    {
      type: "group",
      id: "workspaces",
      heading: t("settings.groupWorkspaces"),
      cls: groupCollapseClass(this, "workspaces"),
      extraButtons: [groupCollapseButton(this, "workspaces")],
      items: [
        {
          id: "workspaces",
          name: t("settings.workspacesName"),
          desc: hasProjectKey
            ? t("settings.workspacesDesc")
            : t("settings.workspacesNeedsKey"),
          control: { type: "toggle", key: "workspacesEnabled" },
        },
      ],
    },
    {
      type: "group",
      id: "view",
      heading: t("settings.groupView"),
      cls: groupCollapseClass(this, "view"),
      extraButtons: [groupCollapseButton(this, "view")],
      items: [
        {
          id: "inspector-open",
          name: t("settings.inspectorOnOpenName"),
          desc: t("settings.inspectorOnOpenDesc"),
          control: { type: "toggle", key: "inspectorOnOpen" },
        },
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
          id: "confirm-false",
          name: t("settings.confirmFalseName"),
          desc: t("settings.confirmFalseDesc"),
          control: { type: "toggle", key: "permitirConfirmFalse" },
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
    {
      type: "group",
      id: "integrations",
      heading: t("integrations.group"),
      cls: groupCollapseClass(this, "integrations"),
      extraButtons: [groupCollapseButton(this, "integrations")],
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
      type: "group",
      id: "advanced",
      heading: t("settings.groupAdvanced"),
      cls: groupCollapseClass(this, "advanced"),
      extraButtons: [groupCollapseButton(this, "advanced")],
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
        {
          id: "tools",
          name: t("settings.toolsName"),
          desc: toolsText,
          render: (setting) => {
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
      ],
    },
  ];

  // El primer pintado de Ajustes no siempre pasa por update(); sync tras render.
  void Promise.resolve().then(() => {
    syncGroupCollapsedClasses(this);
    decorateSettingIcons(this);
  });
  return definitions;
}
