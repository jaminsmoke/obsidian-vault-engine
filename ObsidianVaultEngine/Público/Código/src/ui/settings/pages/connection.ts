import type { SettingDefinitionItem } from "obsidian";
import { asText } from "../../../core/data";
import { t } from "../../../core/i18n";
import { validateBaseUrl } from "../../../integrations/others/composio/settings/settings";
import { breadcrumbItem } from "../breadcrumb";
import type { VaultEngineSettingTab } from "../tab";
import { rememberSection } from "./remember-section";

/** Página Ajustes → Conexión. */
export function buildConnectionSettingsPage(
  tab: VaultEngineSettingTab,
  opts: {
    hasProjectKey: boolean;
    projectFeedbackDesc: string | DocumentFragment;
    storeHint: string;
    baseUrlDesc: string;
  },
): SettingDefinitionItem {
  const settings = tab.plugin.settings;
  return {
    type: "page",
    id: "connection",
    name: t("settings.section.connection"),
    desc: t("settings.section.connectionDesc"),
    items: [
      breadcrumbItem([
        t("settings.section.integrations"),
        t("settings.integrations.composio"),
        t("settings.section.connection"),
      ]),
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
      {
        type: "group",
        id: "connection-advanced",
        heading: t("settings.groupAdvanced"),
        items: [
          {
            id: "base-url",
            name: t("settings.baseUrlName"),
            desc: opts.baseUrlDesc,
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
    ],
  };
}
