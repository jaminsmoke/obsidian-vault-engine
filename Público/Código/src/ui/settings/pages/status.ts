import type { SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import type { VaultEngineSettingTab } from "../tab";
import { rememberSection } from "./remember-section";

/** Página Ajustes → Estado. */
export function buildStatusSettingsPage(tab: VaultEngineSettingTab): SettingDefinitionItem {
  return {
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
          rememberSection(tab, "integrations");
          tab.renderStatusCard(setting);
        },
      },
    ],
  };
}
