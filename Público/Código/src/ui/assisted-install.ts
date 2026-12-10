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

export type InstallCandidate = {
  recommended: RecommendedPlugin;
  manifest: AssistedManifest;
};

/** Confirma la lista exacta (nombre, repo y versión) antes de instalar en lote. */
export function confirmInstallList(
  plugin: VaultEnginePlugin,
  candidates: readonly InstallCandidate[],
): Promise<boolean> {
  return new Promise((resolve) => {
    new InstallListModal(plugin, candidates, resolve).open();
  });
}

class InstallListModal extends Modal {
  private settled = false;

  constructor(
    private readonly plugin: VaultEnginePlugin,
    private readonly candidates: readonly InstallCandidate[],
    private readonly resolve: (ok: boolean) => void,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    const { contentEl } = this;
    this.titleEl.setText(t("integrations.bulkTitle"));
    contentEl.createEl("p", { text: t("integrations.bulkBody") });
    const list = contentEl.createEl("ul");
    for (const candidate of this.candidates) {
      list.createEl("li", {
        text: t("integrations.bulkItem", {
          name: t(candidate.recommended.nameKey),
          repo: candidate.recommended.repo,
          version: candidate.manifest.version,
        }),
      });
    }
    contentEl.createEl("p", {
      text: t("integrations.installWarning"),
      cls: "ve-hint",
    });
    const footer = contentEl.createDiv({ cls: "modal-button-container" });
    const cancel = footer.createEl("button", { text: t("integrations.bulkCancel") });
    cancel.onclick = () => this.settle(false);
    const confirm = footer.createEl("button", {
      text: t("integrations.bulkConfirm"),
      cls: "mod-cta",
    });
    confirm.onclick = () => this.settle(true);
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.settled) {
      this.settled = true;
      this.resolve(false);
    }
  }

  private settle(ok: boolean): void {
    if (this.settled) return;
    this.settled = true;
    this.resolve(ok);
    this.close();
  }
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
