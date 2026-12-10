import type { SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import type { VaultEngineSettingTab } from "../tab";
import { rememberSection } from "./remember-section";

/** Página Ajustes → Conexión. */
export function buildConnectionSettingsPage(
  tab: VaultEngineSettingTab,
  opts: {
    hasProjectKey: boolean;
    projectFeedbackDesc: string | DocumentFragment;
    storeHint: string;
  },
): SettingDefinitionItem {
  const settings = tab.plugin.settings;
  return {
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
            desc: opts.projectFeedbackDesc,
            render: (setting) => {
              rememberSection(tab, "integrations");
              tab.renderKeyRow(setting, opts.hasProjectKey);
            },
          },
          {
            id: "user-id",
            name: t("settings.userIdName"),
            desc: t("settings.userIdDesc", { userId: settings.userId }),
            render: (setting) => tab.renderUserRow(setting),
          },
          {
            id: "store",
            name: t("settings.storeName"),
            desc: opts.storeHint,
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
            render: (setting) => tab.renderAccountsSection(setting),
          },
          {
            id: "disconnect-all",
            name: t("settings.disconnectAllName"),
            desc: t("settings.disconnectAllDesc"),
            render: (setting) => tab.renderDisconnectAllRow(setting),
          },
        ],
      },
    ],
  };
}
