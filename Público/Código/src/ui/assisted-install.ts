import { Modal, Notice, requestUrl } from "obsidian";
import { t } from "../core/i18n";
import {
  installAssisted,
  resolveLatestManifest,
  type AssistedManifest,
} from "../integrations/obsidian/installer";
import {
  pluginSettingsUri,
  type RecommendedPlugin,
} from "../integrations/obsidian/plugins";
import { syncEditingToolbar } from "../integrations/obsidian/editing-toolbar";
import { ICONIC_PLUGIN_ID, syncProjectVaultIcons } from "../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../main";

function openCommunityPlugin(id: string): void {
  window.open(pluginSettingsUri(id), "_blank");
}

/** Confirma y ejecuta la instalación asistida con la API interna de Obsidian. */
export async function promptAssistedInstall(
  plugin: VaultEnginePlugin,
  recommended: RecommendedPlugin,
  onInstalled?: () => void,
): Promise<void> {
  new Notice(t("integrations.resolving"));
  const manifest = await resolveLatestManifest(
    (url) => requestUrl({ url }).json as Promise<unknown>,
    recommended,
  );
  if (!manifest) {
    new Notice(t("integrations.resolveFailed", { name: t(recommended.nameKey) }), 6000);
    openCommunityPlugin(recommended.id);
    return;
  }
  new AssistedInstallModal(plugin, recommended, manifest, onInstalled).open();
}

/** Instala y habilita sin segunda confirmación; el consentimiento ya se dio. */
export async function installRecommendedPlugin(
  plugin: VaultEnginePlugin,
  recommended: RecommendedPlugin,
): Promise<boolean> {
  new Notice(t("integrations.resolving"));
  const manifest = await resolveLatestManifest(
    (url) => requestUrl({ url }).json as Promise<unknown>,
    recommended,
  );
  if (!manifest) {
    new Notice(t("integrations.resolveFailed", { name: t(recommended.nameKey) }), 6000);
    return false;
  }
  new Notice(t("integrations.installing"));
  const result = await installAssisted(plugin.app, recommended, manifest);
  if (result.ok) {
    new Notice(t("integrations.installOk", { name: t(recommended.nameKey) }), 6000);
    return true;
  }
  new Notice(t("integrations.installFailed", { name: t(recommended.nameKey) }), 8000);
  return false;
}

class AssistedInstallModal extends Modal {
  constructor(
    private readonly plugin: VaultEnginePlugin,
    private readonly recommended: RecommendedPlugin,
    private readonly manifest: AssistedManifest,
    private readonly onInstalled?: () => void,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    const { contentEl } = this;
    this.titleEl.setText(t("integrations.installTitle"));
    contentEl.createEl("p", {
      text: t("integrations.installBody", {
        name: t(this.recommended.nameKey),
        repo: this.recommended.repo,
        version: this.manifest.version,
      }),
    });
    contentEl.createEl("p", {
      text: t("integrations.installWarning"),
      cls: "ve-hint",
    });
    const footer = contentEl.createDiv({ cls: "modal-button-container" });
    const cancel = footer.createEl("button", {
      text: t("integrations.installCancel"),
    });
    cancel.onclick = () => this.close();
    const confirm = footer.createEl("button", {
      text: t("integrations.installConfirm"),
      cls: "mod-cta",
    });
    confirm.onclick = () => void this.confirm();
  }

  private async confirm(): Promise<void> {
    this.close();
    new Notice(t("integrations.installing"));
    const result = await installAssisted(
      this.plugin.app,
      this.recommended,
      this.manifest,
    );
    if (result.ok) {
      this.plugin.settings.integrations[this.recommended.id] = true;
      await this.plugin.saveSettings();
      if (this.recommended.id === "editing-toolbar") {
        await syncEditingToolbar(this.plugin.app);
      }
      if (this.recommended.id === ICONIC_PLUGIN_ID && this.plugin.projectVault) {
        syncProjectVaultIcons(this.plugin.app, this.plugin.settings);
      }
      new Notice(t("integrations.installOk", { name: t(this.recommended.nameKey) }), 6000);
      this.onInstalled?.();
      return;
    }
    new Notice(t("integrations.installFailed", { name: t(this.recommended.nameKey) }), 8000);
    if (result.reason === "unsupported") openCommunityPlugin(this.recommended.id);
  }
}
