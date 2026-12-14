import { Notice, type SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import { noticeError } from "../../../core/runtime/notice";
import type { VaultEngineSettingTab } from "../tab";
import { breadcrumbItem } from "../breadcrumb";
import { formatBytes, richDesc } from "../helpers";
import { rememberSection } from "./remember-section";

/** Página Ajustes → Catálogo. */
export function buildCatalogSettingsPage(
  tab: VaultEngineSettingTab,
  opts: { hasProjectKey: boolean; toolsText: string; sessionText: string },
): SettingDefinitionItem {
  return {
    type: "page",
    id: "catalog",
    name: t("settings.section.catalog"),
    desc: t("settings.section.catalogDesc"),
    items: [
      breadcrumbItem([
        t("settings.section.integrations"),
        t("settings.integrations.composio"),
        t("settings.section.catalog"),
      ]),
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
            id: "vault-write",
            name: t("settings.vaultWriteName"),
            desc: t("settings.vaultWriteDesc"),
            control: { type: "toggle", key: "allowVaultWrite" },
          },
          {
            id: "http",
            name: t("settings.httpName"),
            desc: t("settings.httpDesc"),
            control: { type: "toggle", key: "allowHttp" },
          },
          {
            id: "http-write",
            name: t("settings.httpWriteName"),
            desc: t("settings.httpWriteDesc"),
            control: { type: "toggle", key: "allowHttpWrite" },
          },
          {
            id: "mcp",
            name: t("settings.mcpName"),
            desc: t("settings.mcpDesc"),
            control: { type: "toggle", key: "allowMcp" },
          },
          {
            id: "mcp-servers",
            name: t("settings.mcpServersName"),
            desc: t("settings.mcpServersDesc"),
            control: { type: "text", key: "mcpServers", placeholder: "demo=https://host/rpc" },
          },
          {
            id: "mcp-tokens",
            name: t("settings.mcpTokensName"),
            desc: t("settings.mcpTokensDesc"),
            control: { type: "text", key: "mcpTokens", placeholder: "demo=token" },
          },
          {
            id: "confirm-false",
            name: t("settings.confirmFalseName"),
            desc: richDesc(t("settings.confirmFalseDesc")),
            control: { type: "toggle", key: "permitirConfirmFalse" },
          },
          {
            id: "tools",
            name: t("settings.toolsName"),
            desc: opts.toolsText,
            render: (setting) => {
              rememberSection(tab, "integrations");
              setting.addButton((button) =>
                button
                  .setButtonText(t("common.refresh"))
                  .setDisabled(!opts.hasProjectKey)
                  .onClick(async () => {
                    button.setDisabled(true);
                    try {
                      await tab.plugin.refreshTools(true);
                      tab.update();
                    } catch (error) {
                      noticeError(error);
                      button.setDisabled(false);
                    }
                  }),
              );
            },
          },
          {
            id: "session",
            name: t("settings.sessionName"),
            desc: opts.sessionText,
            render: (setting) => {
              setting.addButton((button) =>
                button.setButtonText(t("settings.deleteSession")).onClick(async () => {
                  tab.plugin.settings.sessionId = "";
                  await tab.plugin.saveSettings();
                  new Notice(t("settings.sessionCleared"));
                  tab.update();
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
                  tab.plugin.clearBlockCache();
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
                const info = await tab.plugin.getCacheInfo();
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
                  await tab.plugin.clearCaches();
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
  };
}
