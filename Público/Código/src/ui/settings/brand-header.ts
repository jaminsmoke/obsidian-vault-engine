import { setIcon, type SettingDefinitionRender } from "obsidian";
import { t } from "../../core/i18n";
import { VAULT_ENGINE_ICON } from "../../core/plugin-identity";
import { securityLevelClass } from "../../core/security/policy/security-card";
import { buildBrandPills } from "./brand-pills";
import { securityState } from "./status";
import type { VaultEngineSettingTab } from "./tab";

/** Cabecera de marca de la portada de Ajustes (P234): isotipo, versión y estado en vivo. */
export function buildBrandHeaderItem(tab: VaultEngineSettingTab): SettingDefinitionRender {
  const { manifest } = tab.plugin;
  return {
    id: "brand-header",
    name: manifest.name,
    searchable: false,
    render: (setting) => {
      setting.settingEl.empty();
      setting.settingEl.addClass("ve-brand-row");
      const brand = setting.settingEl.createDiv({ cls: "ve-brand" });
      const logo = brand.createDiv({ cls: "ve-brand-logo", attr: { "aria-hidden": "true" } });
      setIcon(logo, VAULT_ENGINE_ICON);

      const body = brand.createDiv({ cls: "ve-brand-body" });
      const title = body.createDiv({ cls: "ve-brand-title" });
      title.createSpan({ cls: "ve-brand-name", text: manifest.name });
      title.createSpan({
        cls: "ve-brand-version",
        text: t("settings.brand.version", { version: manifest.version }),
      });
      body.createDiv({ cls: "ve-brand-tagline", text: t("settings.brand.tagline") });

      const security = securityState(tab.plugin);
      const snapshot = tab.plugin.projectVault;
      const pills = body.createDiv({ cls: "ve-brand-pills" });
      for (const pill of buildBrandPills({
        vaultIssues: snapshot ? snapshot.issues.length : null,
        composio: { hasKey: security.hasKey, urlInvalid: security.urlInvalid },
        security: security.overall,
      })) {
        const button = pills.createEl("button", {
          cls: `ve-brand-pill is-${pill.level}`,
          attr: { type: "button", "aria-label": t("settings.brand.pillOpen", { label: pill.label }) },
        });
        button.createSpan({
          cls: `ve-dot ${pill.level === "off" ? "" : securityLevelClass(pill.level)}`.trim(),
        });
        button.createSpan({ text: pill.label });
        button.addEventListener("click", () => tab.plugin.openSettingsSection(pill.target));
      }
    },
  };
}
