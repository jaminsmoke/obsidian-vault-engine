import { Modal, Notice, Setting, type App } from "obsidian";
import { t } from "../../../core/i18n";
import { syncProjectVaultIcons } from "../../../integrations/obsidian/iconic";
import type VaultEnginePlugin from "../../../main";
import { PROJECT_VAULT_PROTOCOL_NAME, ZONE_FOLDER } from "../model/paths";
import { parseProjectVaultProtocol } from "../protocol/format";
import {
  countOutsideZoneFiles,
  isEligibleForProjectVaultInit,
  projectVaultIdFromName,
} from "../scaffold/init-eligibility";
import { initHygieneLines, initReportKey, initWarningLines } from "../scaffold/init-messages";
import { scaffoldEmptyProjectVault } from "../scaffold/scaffold";
import { mergeProjectVaultGitignore } from "../scaffold/gitignore-template";
import { applyProjectVaultHygiene, type HygieneChanges } from "./hygiene";
import { ensureHygieneConsent } from "./hygiene-consent";
import { detectGitPresenceAsync } from "../git/presence";
import { discoverProjectVaultFromAppAsync } from "./obsidian";
import { refreshProjectVaultExplorer } from "./explorer-refresh";
import { openDocumentMoves } from "./document-moves";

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
  const hasProtocol = await plugin.app.vault.adapter.exists(PROJECT_VAULT_PROTOCOL_NAME);
  const rootEntryNames = await listRootEntryNames(plugin);
  return isEligibleForProjectVaultInit({
    hasProjectProtocol: hasProtocol,
    rootEntryNames,
    configDir: plugin.app.vault.configDir,
  });
}

/** Comprueba y, si se solicita, actualiza el .gitignore sin reemplazar contenido concurrente. */
export async function privateIgnore(app: App, folder: string, apply: boolean): Promise<"created" | "updated" | "unchanged" | "needed"> {
  const adapter = app.vault.adapter;
  if (!(await adapter.exists(".gitignore"))) {
    const merged = mergeProjectVaultGitignore("", folder);
    if (!apply) return "needed";
    await app.vault.create(".gitignore", merged.content);
    return "created";
  }
  const merged = mergeProjectVaultGitignore(await adapter.read(".gitignore"), folder);
  if (!merged.changed) return "unchanged";
  if (!apply) return "needed";
  let changed = false;
  await adapter.process(".gitignore", (contents) => {
    const merged = mergeProjectVaultGitignore(contents, folder);
    changed = merged.changed;
    return merged.content;
  });
  return changed ? "updated" : "unchanged";
}

/** Al descubrir un repositorio, ofrece añadir la exclusión sin alterar archivos sin consentimiento. */
export async function offerPrivateIgnore(plugin: VaultEnginePlugin): Promise<void> {
  const project = plugin.projectVault;
  if (!project || project.git === "none") return;
  try {
    if (await privateIgnore(plugin.app, project.protocol.zones.private, false) !== "needed") return;
    const notice = new Notice(t("vs.ignore.offer"), 0);
    notice.messageEl.createEl("button", { text: t("vs.ignore.add") }).addEventListener("click", () => {
      notice.hide();
      void privateIgnore(plugin.app, project.protocol.zones.private, true).then((result) => {
        new Notice(t(result === "unchanged" ? "vs.ignore.unchanged" : "vs.ignore.changed"), 15000);
      }).catch((error: unknown) => {
        new Notice(`${t("common.error")}: ${error instanceof Error ? error.message : String(error)}`, 10000);
      });
    }, { once: true });
  } catch (error) {
    new Notice(`${t("vs.ignore.checkFailed")}: ${error instanceof Error ? error.message : String(error)}`, 15000);
  }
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

    if (this.reportText) contentEl.createDiv({ text: this.reportText, cls: "ve-init-report" });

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
    if (this.finished && this.plugin.projectVault) {
      actions.addButton((button) => button.setButtonText(t("vs.move.title")).onClick(() => {
        this.close();
        openDocumentMoves(this.plugin);
      }));
    }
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
      // P189: distinguir un .gitignore previo del que crea el propio scaffold.
      const hadGitignore = await adapter.exists(".gitignore");
      const protocolExists = await adapter.exists(PROJECT_VAULT_PROTOCOL_NAME);
      const already = Boolean(this.plugin.projectVault) || protocolExists;
      if (protocolExists) {
        const existing = parseProjectVaultProtocol(await adapter.read(PROJECT_VAULT_PROTOCOL_NAME));
        if (existing.zones.private !== ZONE_FOLDER.private || existing.zones.public !== ZONE_FOLDER.public) {
          throw new Error(t("vs.init.customZones"));
        }
      }
      // P191: la higiene edita `configDir/app.json`; se pide permiso antes.
      const hygieneAllowedNow = await ensureHygieneConsent(this.plugin);
      const report = await scaffoldEmptyProjectVault(this.app, { id, title });
      let hygieneChanges: HygieneChanges | null = null;
      let ignoreResult: "created" | "updated" | "unchanged" | "needed" | undefined;
      try {
        ignoreResult = await privateIgnore(this.app, ZONE_FOLDER.private, true);
      } catch (error) {
        report.failed.push({ path: ".gitignore", message: error instanceof Error ? error.message : String(error) });
      }
      try {
        if (hygieneAllowedNow) {
          hygieneChanges = applyProjectVaultHygiene(this.app).changes;
        }
        this.plugin.projectVault = await discoverProjectVaultFromAppAsync(this.app);
        refreshProjectVaultExplorer();
        if (this.plugin.projectVault) syncProjectVaultIcons(this.app, this.plugin.settings);
        else report.failed.push({ path: PROJECT_VAULT_PROTOCOL_NAME, message: t("vs.init.discoveryFailed") });
      } catch (error) {
        report.failed.push({ path: PROJECT_VAULT_PROTOCOL_NAME, message: error instanceof Error ? error.message : String(error) });
      }
      const summary = t("vs.init.summary", { created: report.created.length, existing: report.existing.length });
      let outside: string;
      try {
        const count = await countOutsideZoneFiles(
          (path) => adapter.list(path),
          [ZONE_FOLDER.private, ZONE_FOLDER.public],
          this.app.vault.configDir,
        );
        outside = t("vs.init.outside", { count });
      } catch {
        outside = t("vs.init.outsideUnknown");
      }
      // P190: sin repositorio no hay «archivos ya versionados» que avisar.
      const git = await detectGitPresenceAsync(
        (path) => adapter.exists(path),
        async (path) =>
          (await adapter.exists(path)) ? adapter.read(path) : undefined,
      ).catch(() => "none" as const);
      const warning = [
        ...initWarningLines({
          outside,
          ignoreResult: ignoreResult ?? null,
          hadGitignore,
          git,
        }),
        ...initHygieneLines({ allowed: hygieneAllowedNow, changes: hygieneChanges }),
      ].join("\n");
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
      const messageKey = initReportKey({
        already,
        created: report.created.length,
        ignoreUnchanged: ignoreResult !== "created" && ignoreResult !== "updated",
        incomplete: false,
      });
      this.finished = true;
      this.reportText = [t(messageKey), summary, warning].filter(Boolean).join("\n");
      this.render();
      new Notice(t(messageKey), messageKey === "vs.init.already" ? 8000 : undefined);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      new Notice(`${t("common.error")}: ${message}`);
    } finally {
      this.busy = false;
    }
  }
}
