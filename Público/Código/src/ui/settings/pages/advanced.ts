import type { SettingDefinitionItem } from "obsidian";
import { asText } from "../../../core/data";
import { t } from "../../../core/i18n";
import { validateBaseUrl } from "../../../integrations/others/composio/settings/settings";

/** Página Ajustes → Avanzado. */
export function buildAdvancedSettingsPage(baseUrlDesc: string): SettingDefinitionItem {
  return {
    type: "page",
    id: "advanced",
    name: t("settings.section.advanced"),
    desc: t("settings.section.advancedDesc"),
    items: [
      {
        id: "inspector-open",
        name: t("settings.inspectorOnOpenName"),
        desc: t("settings.inspectorOnOpenDesc"),
        control: { type: "toggle", key: "inspectorOnOpen" },
      },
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
  };
}
