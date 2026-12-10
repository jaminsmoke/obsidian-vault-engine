import { Modal, Notice, Setting } from "obsidian";
import { t } from "../../../core/i18n";
import { syncProjectVaultIcons } from "../../../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../../../main";
import { PROJECT_VAULT_PROTOCOL_NAME, ZONE_FOLDER } from "../model/paths";
import { parseProjectVaultProtocol } from "../protocol/format";
import {
  isEligibleForProjectVaultInit,
  projectVaultIdFromName,
} from "../scaffold/init-eligibility";
import { scaffoldEmptyProjectVault } from "../scaffold/scaffold";
import { applyProjectVaultHygiene } from "./hygiene";
import { discoverProjectVaultFromAppAsync } from "./obsidian";
import { refreshProjectVaultExplorer } from "./explorer-refresh";

/** Lista nombres de primer nivel del vault (archivos y carpetas). */
async function listRootEntryNames(plugin: VaultEnginePlugin): Promise<string[]> {
  const adapter = plugin.app.vault.adapter;
  try {
    const listed = await adapter.list("");
    const names = [...listed.folders, ...listed.files].map((path) =>
      path.replace(/\\/g, "/").replace(/\/$/, ""),
    );
    return names;
  } catch {
    return plugin.app.vault.getAllLoadedFiles()
      .map((file) => file.path.replace(/\\/g, "/").split("/")[0] ?? "")
      .filter(Boolean);
  }
}

/** True si conviene ofrecer el init (sin protocolo + raíz casi vacía). */
export async function shouldOfferProjectVaultInit(
  plugin: VaultEnginePlugin,
): Promise<boolean> {
  if (plugin.settings.projectVaultInitSkipped) return false;
  if (plugin.projectVault) return false;
  const hasProtocol = Boolean(
    plugin.app.vault.getAbstractFileByPath(PROJECT_VAULT_PROTOCOL_NAME),
  );
  const rootEntryNames = await listRootEntryNames(plugin);
  return isEligibleForProjectVaultInit({
    hasProjectProtocol: hasProtocol,
    rootEntryNames,
  });
}

/** Abre el modal de inicialización (comando o oferta automática). */
export function openInitProjectVaultModal(plugin: VaultEnginePlugin): void {
  new InitProjectVaultModal(plugin).open();
}

/** Tras layout ready: ofrece init si la carpeta es elegible. */
export function registerProjectVaultInitOffer(plugin: VaultEnginePlugin): void {
  plugin.app.workspace.onLayoutReady(() => {
    void (async () => {
      if (!(await shouldOfferProjectVaultInit(plugin))) return;
      openInitProjectVaultModal(plugin);
    })();
  });
}

class InitProjectVaultModal extends Modal {
  private draftId = "";
  private draftTitle = "";
  private busy = false;
  private reportText = "";
  private finished = false;

  constructor(private readonly plugin: VaultEnginePlugin) {
    super(plugin.app);
  }

  onOpen(): void {
    const vaultName = this.app.vault.getName();
    this.draftTitle = vaultName;
    this.draftId = projectVaultIdFromName(vaultName);
    this.render();
  }

  onClose(): void {
    this.contentEl.empty();
  }

  private render(): void {
    const { contentEl } = this;
    contentEl.empty();
    this.titleEl.setText(t("vs.init.title"));
    contentEl.createEl("p", {
      text: t("vs.init.body"),
      cls: "ve-modal-hint",
    });

    if (this.reportText) contentEl.createEl("p", { text: this.reportText, cls: "ve-modal-hint" });

    new Setting(contentEl)
      .setName(t("vs.init.id"))
      .setDesc(t("vs.init.idDesc"))
      .addText((text) =>
        text.setValue(this.draftId).onChange((value) => {
          this.draftId = value;
        }),
      );

    new Setting(contentEl)
      .setName(t("vs.init.projectTitle"))
      .setDesc(t("vs.init.projectTitleDesc"))
      .addText((text) =>
        text.setValue(this.draftTitle).onChange((value) => {
          this.draftTitle = value;
        }),
      );

    const actions = new Setting(contentEl);
    actions.addButton((button) =>
      button.setButtonText(t(this.finished ? "vs.init.close" : "vs.init.skip")).onClick(() => {
        if (this.finished) this.close();
        else void this.skip();
      }),
    );
    if (!this.finished) {
      actions.addButton((button) =>
        button.setButtonText(t(this.reportText ? "vs.init.retry" : "vs.init.confirm"))
          .setCta()
          .onClick(() => { void this.confirm(); }),
      );
    }
  }

  private async skip(): Promise<void> {
    this.plugin.settings.projectVaultInitSkipped = true;
    await this.plugin.saveSettings();
    this.close();
  }

  private async confirm(): Promise<void> {
    if (this.busy) return;
    const id = projectVaultIdFromName(this.draftId || this.draftTitle);
    const title = this.draftTitle.trim() || this.app.vault.getName();
    if (!id) {
      new Notice(t("vs.init.idRequired"));
      return;
    }
    this.busy = true;
    try {
      const adapter = this.app.vault.adapter;
      if (await adapter.exists(PROJECT_VAULT_PROTOCOL_NAME)) {
        const existing = parseProjectVaultProtocol(await adapter.read(PROJECT_VAULT_PROTOCOL_NAME));
        if (existing.zones.private !== ZONE_FOLDER.private || existing.zones.public !== ZONE_FOLDER.public) {
          throw new Error(t("vs.init.customZones"));
        }
      }
      const report = await scaffoldEmptyProjectVault(this.app, { id, title });
      try {
        applyProjectVaultHygiene(this.app);
        this.plugin.projectVault = await discoverProjectVaultFromAppAsync(this.app);
        refreshProjectVaultExplorer();
        if (this.plugin.projectVault) syncProjectVaultIcons(this.app, this.plugin.settings);
        else report.failed.push({ path: PROJECT_VAULT_PROTOCOL_NAME, message: t("vs.init.discoveryFailed") });
      } catch (error) {
        report.failed.push({ path: PROJECT_VAULT_PROTOCOL_NAME, message: error instanceof Error ? error.message : String(error) });
      }
      const summary = t("vs.init.summary", { created: report.created.length, existing: report.existing.length });
      const warning = report.existing.includes(".gitignore") || report.missing.includes(".gitignore")
        ? t("vs.init.ignoreWarning") : t("vs.init.trackedWarning");
      if (report.failed.length || report.missing.length) {
        const failed = report.failed.map((entry) => `${entry.path}: ${entry.message}`).join("; ");
        this.reportText = [summary, failed && t("vs.init.failed", { files: failed }),
          report.missing.length && t("vs.init.missing", { files: report.missing.join(", ") }), warning]
          .filter(Boolean).join("\n");
        this.render();
        new Notice(t("vs.init.incomplete"), 10000);
        return;
      }
      this.plugin.settings.projectVaultInitSkipped = false;
      await this.plugin.saveSettings();
      this.finished = true;
      this.reportText = [t("vs.init.done"), summary, warning].filter(Boolean).join("\n");
      this.render();
      new Notice(t("vs.init.done"));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      new Notice(`${t("common.error")}: ${message}`);
    } finally {
      this.busy = false;
    }
  }
}
