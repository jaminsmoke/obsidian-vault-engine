import type { SettingDefinitionItem } from "obsidian";
import { t } from "../../core/i18n";
import { scopedKeySettingsHint } from "../../core/security/keys/scoped-key";
import { encryptionBackend } from "../../core/security/keys/secure";
import { validateBaseUrl } from "../../integrations/others/composio/settings/settings";
import type { VaultEngineSettingTab } from "./tab";
import { decorateSettingIcons } from "./appearance";
import { keyDesc, storeHintText } from "./helpers";
import { normalizeSettingsSection } from "./sections";
import { ToolsSettingsPage } from "./tools-panel/page";
import {
  buildAdvancedSettingsPage,
  buildCatalogSettingsPage,
  buildConnectionSettingsPage,
  buildGeneralSettingsPage,
  buildIntegrationsSettingsPage,
  buildSecuritySettingsPage,
  buildStatusSettingsPage,
  buildWorkspacesSettingsPage,
} from "./pages";

export function getSettingDefinitions(this: VaultEngineSettingTab): SettingDefinitionItem[] {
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

  // Persistencia suave: si data.json trae una sección vieja, normalizar.
  settings.settingsSection = normalizeSettingsSection(settings.settingsSection);

  const definitions: SettingDefinitionItem[] = [
    buildGeneralSettingsPage(this),
    buildStatusSettingsPage(this),
    buildConnectionSettingsPage(this, {
      hasProjectKey,
      projectFeedbackDesc: keyDesc(
        hasProjectKey
          ? t("settings.keyDescSaved", { hint: scopedKeySettingsHint() })
          : t("settings.keyDescRequired", { hint: scopedKeySettingsHint() }),
        projectFeedback,
      ),
      storeHint,
    }),
    buildCatalogSettingsPage(this, { hasProjectKey, toolsText, sessionText }),
    buildSecuritySettingsPage(),
    buildWorkspacesSettingsPage(hasProjectKey),
    buildIntegrationsSettingsPage(this),
    buildAdvancedSettingsPage(baseUrlDesc),
    {
      type: "page",
      id: "tools",
      name: t("settings.section.tools"),
      desc: t("settings.section.toolsDesc"),
      page: () => new ToolsSettingsPage(this.plugin),
    },
  ];

  void Promise.resolve().then(() => {
    decorateSettingIcons(this);
  });
  return definitions;
}
