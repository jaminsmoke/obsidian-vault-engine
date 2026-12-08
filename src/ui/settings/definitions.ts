import { Notice, type SettingDefinitionItem } from "obsidian";
import { asText } from "../../payload";
import { errorMessage } from "../../lib/errors";
import { t } from "../../i18n";
import { scopedKeySettingsHint } from "../../lib/scoped-key";
import { encryptionBackend } from "../../lib/secure";
import { validateBaseUrl } from "../../lib/settings-mapping";
import type { ComposioSettingTab } from "../settings";
import { formatBytes, keyDesc, storeHintText } from "./helpers";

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

  return [
    {
      type: "group",
      heading: t("settings.groupStatus"),
      items: [
        {
          name: t("settings.statusSummary"),
          aliases: t("settings.statusAliases").split(",").map((alias) => alias.trim()),
          render: (setting) => this.renderStatusCard(setting),
        },
      ],
    },
    {
      type: "group",
      heading: t("settings.groupConnection"),
      items: [
        {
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
          name: t("settings.userIdName"),
          desc: t("settings.userIdDesc", { userId: settings.userId }),
          render: (setting) => this.renderUserRow(setting),
        },
        {
          name: t("settings.storeName"),
          desc: storeHint,
        },
      ],
    },
    {
      type: "group",
      heading: t("settings.groupWorkspaces"),
      items: [
        {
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
      heading: t("settings.groupPanel"),
      items: [
        {
          name: t("settings.toolkitsName"),
          desc: t("settings.toolkitsDesc"),
          control: { type: "text", key: "toolkits", placeholder: "gmail, github, slack" },
        },
        {
          name: t("settings.writeName"),
          desc: t("settings.writeDesc"),
          control: { type: "toggle", key: "allowWriteActions" },
        },
        {
          name: t("settings.safeModeName"),
          desc: t("settings.safeModeDesc"),
          control: { type: "toggle", key: "modoSeguro" },
        },
        {
          name: t("settings.trustedName"),
          desc: t("settings.trustedDesc"),
          control: {
            type: "text",
            key: "carpetasConfiables",
            placeholder: t("settings.trustedPlaceholder"),
          },
        },
        {
          name: t("settings.confirmFalseName"),
          desc: t("settings.confirmFalseDesc"),
          control: { type: "toggle", key: "permitirConfirmFalse" },
        },
        {
          name: t("settings.imageDomainsName"),
          desc: t("settings.imageDomainsDesc"),
          control: {
            type: "text",
            key: "dominiosImagenPermitidos",
            placeholder: "github.com, avatars.githubusercontent.com",
          },
        },
        {
          name: t("settings.ttlName"),
          desc: t("settings.ttlDesc"),
          control: { type: "number", key: "blockCacheTtl", min: 0, step: 1 },
        },
        {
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
      heading: t("settings.groupAdvanced"),
      items: [
        {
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
}
