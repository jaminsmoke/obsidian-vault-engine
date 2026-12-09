import { Modal, Notice, Setting } from "obsidian";
import { t } from "../core/i18n";
import {
  RECOMMENDED_PLUGINS,
  pluginSettingsUri,
  pluginState,
  type PluginState,
} from "../integrations/plugins";
import { assistedHost } from "../integrations/installer";
import { promptAssistedInstall } from "./assisted-install";
import type ComposioToolsPlugin from "../main";

function statusLabel(state: PluginState): string {
  if (state === "enabled") return t("integrations.statusEnabled");
  if (state === "disabled") return t("integrations.statusDisabled");
  return t("integrations.statusMissing");
}

/** Consentimiento de plugins recomendados; no instala nada por su cuenta. */
export class RecommendedPluginsModal extends Modal {
  constructor(private readonly plugin: ComposioToolsPlugin) {
    super(plugin.app);
  }

  onOpen(): void {
    this.titleEl.setText(t("integrations.group"));
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("p", { text: t("integrations.intro"), cls: "composio-hint" });

    for (const recommended of RECOMMENDED_PLUGINS) {
      const state = pluginState(this.plugin.app, recommended.id);
      const row = new Setting(contentEl)
        .setName(t(recommended.nameKey))
        .setDesc(`${t(recommended.descKey)} · ${statusLabel(state)}`);

      if (state === "enabled") {
        row.addToggle((toggle) =>
          toggle
            .setValue(Boolean(this.plugin.settings.integrations[recommended.id]))
            .onChange(async (value) => {
              this.plugin.settings.integrations[recommended.id] = value;
              await this.plugin.saveSettings();
            }),
        );
      } else {
        if (this.plugin.settings.assistedInstall && assistedHost(this.plugin.app)) {
          row.addButton((button) =>
            button
              .setButtonText(t("integrations.install"))
              .setCta()
              .onClick(() => {
                void promptAssistedInstall(this.plugin, recommended);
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

    contentEl.createEl("p", {
      text: t("integrations.consentNote"),
      cls: "composio-hint",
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
    }
    await this.plugin.saveSettings();
    if (save) new Notice(t("integrations.saved"));
    this.close();
  }
}
