import { t } from "../../../../core/i18n";
import {
  zoneSubvaultCounts,
  type DashboardTarget,
} from "../../model/dashboard";
import {
  findSubvault,
  subvaultTypeDisplay,
  vaultTrackDisplay,
  vaultTrackLabelForNode,
} from "../../model/tree";
import type { ProjectVaultSnapshot, VaultZone } from "../../model/types";
import { panelChip } from "./panel-chips";

export type PanelHeaderOptions = {
  zoneDisplay: (zone: VaultZone) => string;
  publicationDisplay: (snapshot: ProjectVaultSnapshot) => string;
  issuesCount: number;
  onJumpToIssues: () => void;
};

function nodeZone(
  target: DashboardTarget,
  snapshot: ProjectVaultSnapshot,
): VaultZone | undefined {
  if (target.kind === "project") return undefined;
  if (target.kind === "zone") return target.zone;
  return findSubvault(target.path, snapshot)?.protocol.zone;
}

function visibilityCounts(
  target: DashboardTarget,
  snapshot: ProjectVaultSnapshot,
): { visible: number; total: number } | undefined {
  if (target.kind === "project") {
    return {
      visible: snapshot.visible.length,
      total: snapshot.subvaults.length,
    };
  }
  if (target.kind === "zone") {
    return zoneSubvaultCounts(snapshot, target.zone);
  }
  return undefined;
}

/** Cabecera del nodo: chips de estado + datos secundarios (P201). */
export function renderPanelHeader(
  contentEl: HTMLElement,
  target: DashboardTarget,
  snapshot: ProjectVaultSnapshot,
  options: PanelHeaderOptions,
): void {
  const chips = contentEl.createDiv({ cls: "ve-vault-chips" });
  const zone = nodeZone(target, snapshot);
  const track = vaultTrackLabelForNode(snapshot.git, target.kind, zone);
  panelChip(chips, vaultTrackDisplay(track), { kind: "track", value: track });

  if (target.kind === "project") {
    panelChip(chips, options.publicationDisplay(snapshot), {
      kind: "publication",
      value: snapshot.publication,
    });
  }

  const counts = visibilityCounts(target, snapshot);
  if (counts) {
    panelChip(
      chips,
      t("vs.panel.chipVisible", {
        visible: counts.visible,
        total: counts.total,
      }),
      { kind: "visibility", icon: "eye" },
    );
  }

  if (zone === "private") {
    panelChip(chips, t("vs.panel.chipPrivate"), {
      kind: "lock",
      icon: "lock",
    });
  }

  if (options.issuesCount > 0) {
    const badge = panelChip(chips, String(options.issuesCount), {
      kind: "issues",
      icon: "shield-alert",
      title: t("vs.panel.issuesBadge", { count: options.issuesCount }),
    });
    badge.setAttribute("role", "button");
    badge.tabIndex = 0;
    badge.addEventListener("click", options.onJumpToIssues);
    badge.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      options.onJumpToIssues();
    });
  }

  const meta = contentEl.createDiv({ cls: "ve-vault-meta" });
  const row = (label: string, value: string): void => {
    const item = meta.createSpan({ cls: "ve-vault-meta-item" });
    item.createSpan({ cls: "ve-vault-meta-label", text: label });
    item.createSpan({ cls: "ve-vault-meta-value ve-vault-mono", text: value });
  };
  if (target.kind === "project") {
    row(t("vs.panel.project"), snapshot.protocol.id);
    row(t("vs.panel.path"), snapshot.root || "/");
  } else if (target.kind === "zone") {
    row(t("vs.panel.zone"), options.zoneDisplay(target.zone));
    row(t("vs.panel.path"), target.path);
  } else {
    const sub = findSubvault(target.path, snapshot);
    row(t("vs.panel.type"), sub ? subvaultTypeDisplay(sub.protocol.type) : "—");
    row(t("vs.panel.zone"), sub ? options.zoneDisplay(sub.protocol.zone) : "—");
    row(t("vs.panel.path"), target.path);
  }
}
