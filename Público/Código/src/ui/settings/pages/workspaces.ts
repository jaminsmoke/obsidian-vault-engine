import type { SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";

/** Página Ajustes → Workspaces. */
export function buildWorkspacesSettingsPage(hasProjectKey: boolean): SettingDefinitionItem {
  return {
    type: "page",
    id: "workspaces",
    name: t("settings.section.workspaces"),
    desc: t("settings.section.workspacesDesc"),
    items: [
      {
        id: "workspaces",
        name: t("settings.workspacesName"),
        desc: hasProjectKey ? t("settings.workspacesDesc") : t("settings.workspacesNeedsKey"),
        control: { type: "toggle", key: "workspacesEnabled" },
      },
      {
        id: "inspector-open",
        name: t("settings.inspectorOnOpenName"),
        desc: t("settings.inspectorOnOpenDesc"),
        control: { type: "toggle", key: "inspectorOnOpen" },
      },
    ],
  };
}
