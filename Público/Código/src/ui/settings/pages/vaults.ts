import type { SettingDefinitionItem, SettingGroupItem } from "obsidian";
import { t } from "../../../core/i18n";
import {
  openDocumentMoves,
  openInitProjectVaultModal,
  openVaultControlPanel,
  subvaultTypeDisplay,
  type ControlPanelTarget,
} from "../../../modules/vault-system";
import type { ProjectVaultSnapshot } from "../../../modules/vault-system/model/types";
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

function openPanel(tab: VaultEngineSettingTab, target: ControlPanelTarget): void {
  openVaultControlPanel(tab.plugin, target);
}

/** Subpágina Ajustes → General → Bóvedas. */
export function buildVaultsSettingsPage(tab: VaultEngineSettingTab): SettingDefinitionItem {
  const snapshot = tab.plugin.projectVault;
  if (!snapshot) {
    return {
      type: "page",
      id: "vaults",
      name: t("settings.vaults.title"),
      desc: t("settings.vaults.desc"),
      items: [
        {
          id: "vaults-empty",
          name: t("settings.vaults.emptyName"),
          desc: t("settings.vaults.emptyDesc"),
          render: (setting) => {
            setting.addButton((button) =>
              button
                .setButtonText(t("settings.vaults.init"))
                .setCta()
                .onClick(() => openInitProjectVaultModal(tab.plugin)),
            );
          },
        },
      ],
    };
  }

  const { protocol } = snapshot;
  const zones = protocol.zones;
  const zoneRows: SettingGroupItem[] = (["private", "public"] as const).map((zone) => {
    const path = zones[zone];
    const count = snapshot.subvaults.filter((sub) => sub.protocol.zone === zone).length;
    return {
      id: `vault-zone-${zone}`,
      name: path,
      desc: t("settings.vaults.zoneDesc", {
        kind: zone === "private" ? t("settings.vaults.private") : t("settings.vaults.public"),
        count,
      }),
      render: (setting) => {
        setting.addButton((button) =>
          button
            .setButtonText(t("settings.vaults.openPanel"))
            .onClick(() => openPanel(tab, { kind: "zone", zone, path })),
        );
      },
    };
  });

  const subvaultRows: SettingGroupItem[] = snapshot.subvaults.map((sub) => ({
    id: `vault-sub-${sub.path}`,
    name: sub.protocol.title || sub.path,
    desc: [
      subvaultTypeDisplay(sub.protocol.type),
      sub.protocol.zone === "private" ? t("settings.vaults.private") : t("settings.vaults.public"),
      sub.protocol.publicAccess
        ? t("settings.vaults.publicAccess", { value: sub.protocol.publicAccess })
        : "",
    ]
      .filter(Boolean)
      .join(" · "),
    render: (setting) => {
      setting.addButton((button) =>
        button
          .setButtonText(t("settings.vaults.openPanel"))
          .onClick(() => openPanel(tab, { kind: "subvault", path: sub.path })),
      );
    },
  }));

  const items: SettingDefinitionItem[] = [
    {
      type: "group",
      id: "vaults-project",
      heading: t("settings.vaults.project"),
      items: [
        {
          id: "vault-project-summary",
          name: protocol.title || protocol.id,
          desc: t("settings.vaults.projectDesc", {
            root: snapshot.root,
            git: gitLabel(snapshot),
            publication: publicationLabel(snapshot),
          }),
          render: (setting) => {
            setting.addButton((button) =>
              button
                .setButtonText(t("settings.vaults.openPanel"))
                .setCta()
                .onClick(() => openPanel(tab, { kind: "project" })),
            );
          },
        },
        {
          id: "vault-project-actions",
          name: t("settings.vaults.actions"),
          desc: t("settings.vaults.actionsDesc"),
          render: (setting) => {
            setting.addButton((button) =>
              button
                .setButtonText(t("settings.vaults.organize"))
                .onClick(() => openDocumentMoves(tab.plugin)),
            );
            setting.addButton((button) =>
              button
                .setButtonText(t("settings.vaults.init"))
                .onClick(() => openInitProjectVaultModal(tab.plugin)),
            );
          },
        },
      ],
    },
    {
      type: "group",
      id: "vaults-zones",
      heading: t("settings.vaults.zones"),
      items: zoneRows,
    },
  ];

  if (subvaultRows.length) {
    items.push({
      type: "group",
      id: "vaults-subs",
      heading: t("settings.vaults.subvaults"),
      items: subvaultRows,
    });
  }

  if (snapshot.issues.length) {
    items.push({
      type: "group",
      id: "vaults-issues",
      heading: t("settings.vaults.issues"),
      items: snapshot.issues.map((issue, index) => ({
        id: `vault-issue-${index}`,
        name: issue.path,
        desc: issue.message,
      })),
    });
  }

  return {
    type: "page",
    id: "vaults",
    name: t("settings.vaults.title"),
    desc: t("settings.vaults.desc"),
    items,
  };
}
