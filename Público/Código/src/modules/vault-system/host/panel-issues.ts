import { Notice, Setting } from "obsidian";
import { t } from "../../../core/i18n";
import { ConfirmMessageModal } from "../../../ui/modals";
import type VaultEnginePlugin from "../../../main";
import { findSubvault } from "../model/tree";
import {
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
  isUnderPrivateZone,
  isUnderPublicZone,
} from "../model/paths";
import { withSubVaultZone } from "../model/rule-edits";
import { serializeSubVaultProtocol } from "../protocol/format";
import { issuesForTarget } from "../model/issues";
import type { ContainmentIssue, ProjectVaultSnapshot, VaultZone } from "../model/types";
import type { DashboardTarget } from "../model/dashboard";

function issueExplanation(code: ContainmentIssue["code"]): string {
  switch (code) {
    case "public_under_private":
      return t("vs.panel.issuePublicUnderPrivate");
    case "zone_mismatch":
      return t("vs.panel.issueZoneMismatch");
    case "path_outside_zone":
      return t("vs.panel.issuePathOutsideZone");
    case "zones_fixed":
      return t("vs.panel.issueZonesFixed");
    default: {
      const _exhaustive: never = code;
      return _exhaustive;
    }
  }
}

function expectedZone(
  path: string,
  snapshot: ProjectVaultSnapshot,
): VaultZone | undefined {
  if (isUnderPrivateZone(path, snapshot.protocol.zones.private)) return "private";
  if (isUnderPublicZone(path, snapshot.protocol.zones.public)) return "public";
  return undefined;
}

export type IssuesActions = {
  openProtocol: (path: string) => void;
  copy: (text: string) => void;
  refresh: () => Promise<void>;
  zoneDisplay: (zone: VaultZone) => string;
};

async function applyZoneFix(
  plugin: VaultEnginePlugin,
  path: string,
  protocol: ProjectVaultSnapshot["subvaults"][number]["protocol"],
  zone: VaultZone,
  refresh: () => Promise<void>,
): Promise<void> {
  try {
    const next = withSubVaultZone(protocol, zone);
    await plugin.app.vault.adapter.write(
      `${path}/${SUBVAULT_PROTOCOL_NAME}`,
      serializeSubVaultProtocol(next),
    );
    await refresh();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    new Notice(`${t("common.error")}: ${message}`);
  }
}

/** Problemas del nodo con abrir/copiar y la corrección segura de zone_mismatch. */
export function renderPanelIssues(
  contentEl: HTMLElement,
  plugin: VaultEnginePlugin,
  target: DashboardTarget,
  snapshot: ProjectVaultSnapshot,
  actions: IssuesActions,
): void {
  const issues = issuesForTarget(snapshot, target);
  if (issues.length === 0) return;
  contentEl.createEl("h3", { text: t("vs.panel.issues") });
  for (const issue of issues) {
    const item = contentEl.createDiv({ cls: "ve-vault-issue-item" });
    item.createEl("p", {
      text: `${t("vs.panel.issueCode", { code: issue.code })} · ${issue.message}`,
      cls: "ve-vault-issue",
    });
    item.createEl("p", {
      text: issueExplanation(issue.code),
      cls: "ve-modal-hint",
    });
    const sub = findSubvault(issue.path, snapshot);
    const protocolPath = sub
      ? `${sub.path}/${SUBVAULT_PROTOCOL_NAME}`
      : PROJECT_VAULT_PROTOCOL_NAME;
    const setting = new Setting(item).setDesc(issue.path);
    setting.addButton((button) =>
      button
        .setButtonText(t("vs.panel.openProtocol"))
        .onClick(() => actions.openProtocol(protocolPath)),
    );
    setting.addButton((button) =>
      button.setButtonText(t("vs.panel.copyPath")).onClick(() => actions.copy(issue.path)),
    );
    const zone = expectedZone(issue.path, snapshot);
    if (issue.code === "zone_mismatch" && sub && zone && sub.protocol.zone !== zone) {
      setting.addButton((button) =>
        button.setButtonText(t("vs.panel.fixZone")).onClick(() => {
          new ConfirmMessageModal(
            plugin.app,
            t("vs.panel.fixZoneTitle"),
            t("vs.panel.fixZoneBody", {
              path: sub.path,
              zone: actions.zoneDisplay(zone),
            }),
            t("vs.panel.fixZone"),
            () => {
              void applyZoneFix(plugin, sub.path, sub.protocol, zone, actions.refresh);
            },
            true,
          ).open();
        }),
      );
    }
  }
}
