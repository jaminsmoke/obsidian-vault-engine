import { setIcon, Setting, SettingPage, type SettingDefinitionItem } from "obsidian";
import { t } from "../../../core/i18n";
import {
  applyProjectVaultHygiene,
  containmentIssueMessage,
  normalizeHygieneConsent,
  openDocumentMoves,
  openInitProjectVaultModal,
  openVaultControlPanel,
  panelTargetIcon,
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

    // P235: zonas y subbóvedas agrupadas; cada fila abre su panel (sin columna de botones).
    this.containerEl.createEl("h3", { text: t("settings.vaults.zonesAndSubvaults") });
    this.containerEl.createDiv({ cls: "ve-vaults-hint", text: t("settings.vaults.rowHint") });
    for (const zone of ["public", "private"] as const) {
      const path = zones[zone];
      const subs = snapshot.subvaults.filter((sub) => sub.protocol.zone === zone);
      const card = this.containerEl.createDiv({ cls: "ve-vaults-zone" });
      this.renderRow(card, {
        cls: "is-zone",
        icon: zone === "private" ? "lock" : "globe",
        name: path,
        meta: t("settings.vaults.zoneDesc", {
          kind: zone === "private" ? t("settings.vaults.private") : t("settings.vaults.public"),
          count: subs.length,
        }),
        // P276: mismo texto que el árbol (Sin trackear / Local / Remoto).
        badge: {
          text: t(`vs.tracking.${snapshot.tracking[zone]}`),
          cls: snapshot.tracking[zone] === "remote" ? "is-yellow" : "is-gray",
        },
        target: { kind: "zone", zone, path },
      });
      for (const sub of subs) {
        const access = sub.protocol.publicAccess;
        const name = sub.protocol.title || sub.path;
        const type = subvaultTypeDisplay(sub.protocol.type);
        this.renderRow(card, {
          cls: "is-subvault",
          icon: panelTargetIcon("subvault", sub.protocol.type),
          name,
          // El tipo ya lo dicen el icono y, casi siempre, el título.
          meta: name.toLowerCase() === type.toLowerCase() ? sub.path : `${type} · ${sub.path}`,
          badge: access
            ? {
                text: t("settings.vaults.publicAccess", {
                  value:
                    access === "allow"
                      ? t("vs.panel.publicAccessAllow")
                      : t("vs.panel.publicAccessDeny"),
                }),
                cls: access === "allow" ? "is-yellow" : "is-gray",
              }
            : undefined,
          target: { kind: "subvault", path: sub.path },
        });
      }
    }

    if (snapshot.issues.length) {
      this.containerEl.createEl("h3", { text: t("settings.vaults.issues") });
      for (const issue of snapshot.issues) {
        new Setting(this.containerEl).setName(issue.path).setDesc(containmentIssueMessage(issue));
      }
    }
  }

  /** Fila clicable (zona o subbóveda) que abre el panel de control de su nodo. */
  private renderRow(parent: HTMLElement, row: VaultRow): void {
    const button = parent.createEl("button", {
      cls: `ve-vaults-row ${row.cls}`,
      attr: { type: "button", "aria-label": t("settings.vaults.openPanelOf", { name: row.name }) },
    });
    setIcon(button.createSpan({ cls: "ve-vaults-row-icon" }), row.icon);
    const body = button.createSpan({ cls: "ve-vaults-row-body" });
    body.createSpan({ cls: "ve-vaults-row-name", text: row.name });
    body.createSpan({ cls: "ve-vaults-row-meta", text: row.meta });
    if (row.badge) button.createSpan({ cls: `ve-badge ${row.badge.cls}`, text: row.badge.text });
    setIcon(button.createSpan({ cls: "ve-vaults-row-chevron" }), "chevron-right");
    button.addEventListener("click", () => openVaultControlPanel(this.tab.plugin, row.target));
  }
}

type VaultRow = {
  cls: string;
  icon: string;
  name: string;
  meta: string;
  badge?: { text: string; cls: string };
  target: Parameters<typeof openVaultControlPanel>[1];
};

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
