import type { SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import { breadcrumbItem } from "../breadcrumb";
import { richDesc } from "../helpers";

/** Página Ajustes → Seguridad. */
export function buildSecuritySettingsPage(): SettingDefinitionItem {
  return {
    type: "page",
    id: "security",
    name: t("settings.section.security"),
    desc: t("settings.section.securityDesc"),
    items: [
      breadcrumbItem([t("settings.section.security")]),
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
        desc: richDesc(t("settings.imageDomainsDesc")),
        control: {
          type: "text",
          key: "dominiosImagenPermitidos",
          placeholder: "github.com, imgur.com",
        },
      },
    ],
  };
}
