import { setIcon } from "obsidian";
import { t } from "../../../../core/i18n";
import { ConfirmMessageModal } from "../../../../ui/modals";
import type VaultEnginePlugin from "../../../../main";
import { findSubvault } from "../../model/tree";
import {
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
  isUnderPrivateZone,
  isUnderPublicZone,
} from "../../model/paths";
import { withSubVaultZone } from "../../model/rule-edits";
import { serializeSubVaultProtocol } from "../../protocol/format";
import { issuesForTarget } from "../../model/issues";
import type { ContainmentIssue, ProjectVaultSnapshot, VaultZone } from "../../model/types";
import type { DashboardTarget } from "../../model/dashboard";
import { noticeError } from "../notices";
import { containmentIssueMessage } from "../issue-message";

/** Título humano por código; el `snake_case` queda en texto pequeño (P201). */
function issueTitle(code: ContainmentIssue["code"]): string {
  switch (code) {
    case "public_under_private":
      return t("vs.panel.issueTitlePublicUnderPrivate");
    case "zone_mismatch":
      return t("vs.panel.issueTitleZoneMismatch");
    case "path_outside_zone":
      return t("vs.panel.issueTitlePathOutsideZone");
    case "zones_fixed":
      return t("vs.panel.issueTitleZonesFixed");
    case "private_remote":
      return t("vs.panel.issueTitlePrivateRemote");
    default: {
      const _exhaustive: never = code;
      return _exhaustive;
    }
  }
}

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
    case "private_remote":
      return t("vs.panel.issuePrivateRemote");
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
    noticeError(error);
  }
}

/** Problemas del nodo con abrir/copiar y la corrección segura de zone_mismatch. La cabecera la pone la sección (P200). */
export function renderPanelIssues(
  contentEl: HTMLElement,
  plugin: VaultEnginePlugin,
  target: DashboardTarget,
  snapshot: ProjectVaultSnapshot,
  actions: IssuesActions,
): void {
  const issues = issuesForTarget(snapshot, target);
  if (issues.length === 0) return;
  for (const issue of issues) {
    const item = contentEl.createDiv({ cls: "ve-vault-issue-item" });
    item.dataset.code = issue.code;
    item.setAttribute("title", containmentIssueMessage(issue));
    const head = item.createDiv({ cls: "ve-vault-issue-head" });
    const icon = head.createSpan({ cls: "ve-vault-issue-icon" });
    setIcon(icon, "shield-alert");
    head.createSpan({ cls: "ve-vault-issue-title", text: issueTitle(issue.code) });
    head.createSpan({ cls: "ve-vault-issue-code", text: issue.code });
    item.createEl("p", {
      text: issueExplanation(issue.code),
      cls: "ve-vault-issue-explain",
    });
    item.createEl("p", { text: issue.path, cls: "ve-vault-issue-path" });
    const bar = item.createDiv({ cls: "ve-vault-issue-actions" });
    const addAction = (label: string, run: () => void): void => {
      const button = bar.createEl("button", { text: label });
      button.addEventListener("click", run);
    };
    const sub = findSubvault(issue.path, snapshot);
    const protocolPath = sub
      ? `${sub.path}/${SUBVAULT_PROTOCOL_NAME}`
      : PROJECT_VAULT_PROTOCOL_NAME;
    addAction(t("vs.panel.openProtocol"), () =>
      actions.openProtocol(protocolPath),
    );
    addAction(t("vs.panel.copyPath"), () => actions.copy(issue.path));
    const zone = expectedZone(issue.path, snapshot);
    if (issue.code === "zone_mismatch" && sub && zone && sub.protocol.zone !== zone) {
      addAction(t("vs.panel.fixZone"), () => {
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
      });
    }
  }
}
