import { Setting, SettingPage, type SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import {
  applyProjectVaultHygiene,
  containmentIssueMessage,
  normalizeHygieneConsent,
  openDocumentMoves,
  openInitProjectVaultModal,
  openVaultControlPanel,
} from "../../../modules/vault-system/host";
import { type ProjectVaultSnapshot, subvaultTypeDisplay } from "../../../modules/vault-system";
import { renderBreadcrumb } from "../breadcrumb";
import type { VaultEngineSettingTab } from "../tab";

function gitLabel(snapshot: ProjectVaultSnapshot): string {
  switch (snapshot.git) {
    case "none":
      return t("settings.vaults.gitNone");
    case "local":
      return t("settings.vaults.gitLocal");
    case "remote":
      return t("settings.vaults.gitRemote");
    default:
      return snapshot.git;
  }
}

function publicationLabel(snapshot: ProjectVaultSnapshot): string {
  switch (snapshot.publication) {
    case "hidden":
      return t("settings.vaults.pubHidden");
    case "local":
      return t("settings.vaults.pubLocal");
    case "cloud":
      return t("settings.vaults.pubCloud");
    default:
      return snapshot.publication;
  }
}

/** Página Ajustes → General → Bóvedas; lee el snapshot al abrirse. */
class VaultsSettingsPage extends SettingPage {
  title: string;

  constructor(private readonly tab: VaultEngineSettingTab) {
    super();
    this.title = t("settings.vaults.title");
  }

  display(): void {
    this.containerEl.empty();
    renderBreadcrumb(this.containerEl, [t("settings.section.general"), t("settings.vaults.title")]);
    const snapshot = this.tab.plugin.projectVault;
    if (!snapshot) {
      new Setting(this.containerEl)
        .setName(t("settings.vaults.emptyName"))
        .setDesc(t("settings.vaults.emptyDesc"))
        .addButton((button) =>
          button
            .setButtonText(t("settings.vaults.init"))
            .setCta()
            .onClick(() => openInitProjectVaultModal(this.tab.plugin)),
        );
      return;
    }

    const { protocol } = snapshot;
    const zones = protocol.zones;
    this.containerEl.createEl("h3", { text: t("settings.vaults.project") });
    new Setting(this.containerEl)
      .setName(protocol.title || protocol.id)
      .setDesc(
        t("settings.vaults.projectDesc", {
          root: snapshot.root || "/",
          git: gitLabel(snapshot),
          publication: publicationLabel(snapshot),
        }),
      )
      .addButton((button) =>
        button
          .setButtonText(t("settings.vaults.openPanel"))
          .setCta()
          .onClick(() => openVaultControlPanel(this.tab.plugin, { kind: "project" })),
      );

    const hygieneConsent = normalizeHygieneConsent(
      this.tab.plugin.settings.projectVaultHygieneConsent,
    );
    new Setting(this.containerEl)
      .setName(t("settings.vaults.hygiene"))
      .setDesc(
        t("settings.vaults.hygieneDesc", {
          state: t(
            hygieneConsent === "granted"
              ? "settings.vaults.hygieneGranted"
              : hygieneConsent === "denied"
                ? "settings.vaults.hygieneDenied"
                : "settings.vaults.hygieneAsk",
          ),
        }),
      )
      .addDropdown((dropdown) =>
        dropdown
          .addOption("ask", t("settings.vaults.hygieneAsk"))
          .addOption("granted", t("settings.vaults.hygieneGranted"))
          .addOption("denied", t("settings.vaults.hygieneDenied"))
          .setValue(hygieneConsent)
          .onChange(async (value) => {
            const consent = normalizeHygieneConsent(value);
            this.tab.plugin.settings.projectVaultHygieneConsent = consent;
            await this.tab.plugin.saveSettings();
            if (consent === "granted") applyProjectVaultHygiene(this.tab.plugin.app);
            this.tab.update();
          }),
      );

    new Setting(this.containerEl)
      .setName(t("settings.vaults.actions"))
      .setDesc(t("settings.vaults.actionsDesc"))
      .addButton((button) =>
        button
          .setButtonText(t("settings.vaults.organize"))
          .onClick(() => openDocumentMoves(this.tab.plugin)),
      )
      .addButton((button) =>
        button
          .setButtonText(t("settings.vaults.init"))
          .onClick(() => openInitProjectVaultModal(this.tab.plugin)),
      );

    this.containerEl.createEl("h3", { text: t("settings.vaults.zones") });
    for (const zone of ["private", "public"] as const) {
      const path = zones[zone];
      const count = snapshot.subvaults.filter((sub) => sub.protocol.zone === zone).length;
      new Setting(this.containerEl)
        .setName(path)
        .setDesc(
          t("settings.vaults.zoneDesc", {
            kind: zone === "private" ? t("settings.vaults.private") : t("settings.vaults.public"),
            count,
          }),
        )
        .addButton((button) =>
          button
            .setButtonText(t("settings.vaults.openPanel"))
            .onClick(() =>
              openVaultControlPanel(this.tab.plugin, { kind: "zone", zone, path }),
            ),
        );
    }

    if (snapshot.subvaults.length) {
      this.containerEl.createEl("h3", { text: t("settings.vaults.subvaults") });
      for (const sub of snapshot.subvaults) {
        const desc = [
          subvaultTypeDisplay(sub.protocol.type),
          sub.protocol.zone === "private"
            ? t("settings.vaults.private")
            : t("settings.vaults.public"),
          sub.protocol.publicAccess
            ? t("settings.vaults.publicAccess", { value: sub.protocol.publicAccess })
            : "",
        ]
          .filter(Boolean)
          .join(" · ");
        new Setting(this.containerEl)
          .setName(sub.protocol.title || sub.path)
          .setDesc(desc)
          .addButton((button) =>
            button
              .setButtonText(t("settings.vaults.openPanel"))
              .onClick(() =>
                openVaultControlPanel(this.tab.plugin, { kind: "subvault", path: sub.path }),
              ),
          );
      }
    }

    if (snapshot.issues.length) {
      this.containerEl.createEl("h3", { text: t("settings.vaults.issues") });
      for (const issue of snapshot.issues) {
        new Setting(this.containerEl).setName(issue.path).setDesc(containmentIssueMessage(issue));
      }
    }
  }
}

/** Entrada de página para General. */
export function buildVaultsSettingsPage(tab: VaultEngineSettingTab): SettingDefinitionItem {
  return {
    type: "page",
    id: "vaults",
    name: t("settings.vaults.title"),
    desc: t("settings.vaults.desc"),
    page: () => new VaultsSettingsPage(tab),
  };
}
