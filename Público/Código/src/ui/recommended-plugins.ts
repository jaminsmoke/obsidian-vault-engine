import { Modal, Notice, Setting, requestUrl } from "obsidian";
import { t } from "../core/i18n";
import {
  RECOMMENDED_PLUGINS,
  pluginSettingsUri,
  pluginState,
  type PluginState,
  type RecommendedPluginId,
} from "../integrations/obsidian/plugins";
import { assistedHost } from "../integrations/obsidian/installer";
import { removeEditingToolbarMenu, syncEditingToolbar } from "../integrations/obsidian/editing-toolbar";
import { ICONIC_PLUGIN_ID, syncProjectVaultIcons } from "../integrations/obsidian/iconic";
import { confirmInstallList, type InstallCandidate } from "./assisted-install";
import { installAssisted, resolveLatestManifest } from "../integrations/obsidian/installer";
import type VaultEnginePlugin from "../main";

function statusLabel(state: PluginState): string {
  if (state === "enabled") return t("integrations.statusEnabled");
  if (state === "disabled") return t("integrations.statusDisabled");
  return t("integrations.statusMissing");
}

/** Consentimiento de plugins recomendados; instala al guardar si se marca. */
export class RecommendedPluginsModal extends Modal {
  private readonly pending = new Set<RecommendedPluginId>();
  private canInstall = false;

  constructor(
    private readonly plugin: VaultEnginePlugin,
    private readonly onFinished?: () => void,
  ) {
    super(plugin.app);
  }

  onOpen(): void {
    this.titleEl.setText(t("integrations.group"));
    this.canInstall =
      this.plugin.settings.assistedInstall && assistedHost(this.plugin.app) !== null;
    this.pending.clear();
    if (this.canInstall) {
      for (const recommended of RECOMMENDED_PLUGINS) {
        if (pluginState(this.plugin.app, recommended.id) !== "enabled") {
          this.pending.add(recommended.id);
        }
      }
    }
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("p", { text: t("integrations.intro"), cls: "ve-hint" });
    if (RECOMMENDED_PLUGINS.some((recommended) => recommended.required)) {
      contentEl.createEl("p", {
        text: t("integrations.dependencyNote"),
        cls: "ve-hint",
      });
    }

    for (const recommended of RECOMMENDED_PLUGINS) {
      const state = pluginState(this.plugin.app, recommended.id);
      const suffix = recommended.required ? ` · ${t("integrations.dependency")}` : "";
      const row = new Setting(contentEl)
        .setName(t(recommended.nameKey))
        .setDesc(`${t(recommended.descKey)} · ${statusLabel(state)}${suffix}`);

      if (state === "enabled") {
        row.addToggle((toggle) =>
          toggle
            .setValue(Boolean(this.plugin.settings.integrations[recommended.id]))
            .setTooltip(t("integrations.accept"))
            .onChange(async (value) => {
              this.plugin.settings.integrations[recommended.id] = value;
              await this.plugin.saveSettings();
              if (recommended.id === "editing-toolbar") {
                if (value) void syncEditingToolbar(this.plugin.app);
                else void removeEditingToolbarMenu(this.plugin.app);
              }
              if (recommended.id === ICONIC_PLUGIN_ID && value && this.plugin.projectVault) {
                syncProjectVaultIcons(this.plugin.app, this.plugin.settings);
              }
            }),
        );
      } else {
        if (this.canInstall) {
          row.addToggle((toggle) =>
            toggle
              .setValue(this.pending.has(recommended.id))
              .setTooltip(t("integrations.install"))
              .onChange((value) => {
                if (value) this.pending.add(recommended.id);
                else this.pending.delete(recommended.id);
              }),
          );
        }
        row.addButton((button) =>
          button
            .setButtonText(t("integrations.open"))
            .onClick(() => {
              window.open(pluginSettingsUri(recommended.id), "_blank");
            }),
        );
      }
    }

    if (this.pending.size > 0) {
      contentEl.createEl("p", {
        text: t("integrations.installWarning"),
        cls: "ve-hint",
      });
    }
    contentEl.createEl("p", {
      text: t("integrations.consentNote"),
      cls: "ve-hint",
    });

    const footer = contentEl.createDiv({ cls: "modal-button-container" });
    const notNow = footer.createEl("button", { text: t("integrations.notNow") });
    notNow.onclick = () => void this.finish(false);
    const save = footer.createEl("button", {
      text: t("integrations.save"),
      cls: "mod-cta",
    });
    save.onclick = () => void this.finish(true);
  }

  private async finish(save: boolean): Promise<void> {
    try {
      await this.applyChoice(save);
    } finally {
      // P187: solo update() recalcula las definiciones de la página.
      this.onFinished?.();
    }
  }

  private async applyChoice(save: boolean): Promise<void> {
    this.plugin.settings.pluginsPrompted = true;
    if (!save) {
      for (const recommended of RECOMMENDED_PLUGINS) {
        if (
          !this.plugin.settings.integrations[recommended.id] &&
          !this.plugin.settings.pluginsSkipped.includes(recommended.id)
        ) {
          this.plugin.settings.pluginsSkipped.push(recommended.id);
        }
      }
      await this.plugin.saveSettings();
      this.close();
      return;
    }

    const toInstall = [...this.pending];
    this.close();
    if (!toInstall.length) {
      await this.plugin.saveSettings();
      new Notice(t("integrations.saved"));
      return;
    }

    new Notice(t("integrations.bulkResolving"));
    const candidates: InstallCandidate[] = [];
    for (const id of toInstall) {
      const recommended = RECOMMENDED_PLUGINS.find((item) => item.id === id);
      if (!recommended) continue;
      const manifest = await resolveLatestManifest(
        (url: string) => requestUrl({ url }).json as Promise<unknown>,
        recommended,
      );
      if (manifest) candidates.push({ recommended, manifest });
    }
    if (!candidates.length) {
      new Notice(t("integrations.bulkNone"), 8000);
      return;
    }
    if (!(await confirmInstallList(this.plugin, candidates))) return;

    const installed: string[] = [];
    const failed: string[] = [];
    for (const candidate of candidates) {
      const name = t(candidate.recommended.nameKey);
      const result = await installAssisted(
        this.plugin.app,
        candidate.recommended,
        candidate.manifest,
      );
      if (result.ok) {
        this.plugin.settings.integrations[candidate.recommended.id] = true;
        installed.push(name);
      } else {
        failed.push(`${name} (${t(`integrations.bulkReason.${result.reason}`)})`);
      }
    }
    await this.plugin.saveSettings();
    if (installed.length) {
      new Notice(t("integrations.bulkInstalled", { names: installed.join(", ") }), 6000);
    }
    if (failed.length) {
      new Notice(t("integrations.bulkFailed", { names: failed.join(", ") }), 8000);
    }
    if (this.plugin.settings.integrations["editing-toolbar"]) {
      void syncEditingToolbar(this.plugin.app);
    }
    if (this.plugin.settings.integrations[ICONIC_PLUGIN_ID] && this.plugin.projectVault) {
      syncProjectVaultIcons(this.plugin.app, this.plugin.settings);
    }
  }
}
