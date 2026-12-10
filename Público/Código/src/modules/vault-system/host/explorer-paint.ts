import type ComposioToolsPlugin from "../../../main";
import {
  classifyVaultFolder,
  findSubvault,
  resolveFolderZone,
  subvaultTypeDisplay,
  vaultTrackLabelForNode,
  vaultTreeRoleDisplay,
} from "../tree";
import type { VaultZone } from "../types";
import type { ControlPanelTarget } from "./control-panel";
import {
  clearVaultTags,
  CONTROL_CLASS,
  isHtmlElement,
  isOwnPaintNode,
  paintFolderTitle,
  ROLE_ATTR,
  rootItemContainer,
  TRACK_CLASS,
} from "./explorer-dom";
import {
  clearMemberMarks,
  ensureSyntheticRoot,
  teardownSyntheticRoot,
  wrapProjectMembers,
} from "./explorer-synthetic-root";

/** Solo repintar si hay cambios estructurales reales del file explorer. */
export function mutationNeedsRepaint(records: MutationRecord[]): boolean {
  for (const record of records) {
    if (record.type !== "childList") continue;
    for (const node of Array.from(record.addedNodes)) {
      if (isOwnPaintNode(node)) continue;
      if (node instanceof Element) return true;
    }
    for (const node of Array.from(record.removedNodes)) {
      if (isOwnPaintNode(node)) continue;
      if (node instanceof Element) return true;
    }
  }
  return false;
}

export function paintExplorer(composio: ComposioToolsPlugin): void {
  const snapshot = composio.projectVault;
  const docs = new Set<Document>([composio.app.workspace.containerEl.ownerDocument]);
  composio.app.workspace.iterateAllLeaves((leaf) => {
    docs.add(leaf.view.containerEl.ownerDocument);
  });

  for (const doc of docs) {
    for (const container of Array.from(doc.querySelectorAll(".nav-files-container"))) {
      if (!isHtmlElement(container)) continue;
      const rootChildren = rootItemContainer(container);
      if (!rootChildren) continue;

      if (!snapshot) {
        teardownSyntheticRoot(rootChildren);
        clearMemberMarks(rootChildren);
        for (const title of Array.from(doc.querySelectorAll(".nav-folder-title"))) {
          if (!isHtmlElement(title)) continue;
          if (
            title.hasAttribute(ROLE_ATTR) ||
            title.querySelector(`:scope > .${TRACK_CLASS}`) ||
            title.querySelector(`:scope > .${CONTROL_CLASS}`)
          ) {
            clearVaultTags(title);
          }
        }
        continue;
      }

      const synthetic = ensureSyntheticRoot(rootChildren, snapshot);
      if (rootChildren.firstElementChild !== synthetic) {
        rootChildren.insertBefore(synthetic, rootChildren.firstChild);
      }
      wrapProjectMembers(rootChildren, synthetic);

      const syntheticTitle = synthetic.querySelector(":scope > .nav-folder-title");
      if (syntheticTitle && isHtmlElement(syntheticTitle)) {
        paintFolderTitle(
          syntheticTitle,
          composio,
          "project",
          vaultTreeRoleDisplay("project"),
          vaultTrackLabelForNode(snapshot.git, "project"),
          { kind: "project" },
        );
      }

      for (const title of Array.from(doc.querySelectorAll(".nav-folder-title[data-path]"))) {
        if (!isHtmlElement(title)) continue;
        const path = title.getAttribute("data-path") ?? "";
        const role = classifyVaultFolder(path, snapshot);
        if (!role) {
          if (
            title.hasAttribute(ROLE_ATTR) ||
            title.querySelector(`:scope > .${TRACK_CLASS}`) ||
            title.querySelector(`:scope > .${CONTROL_CLASS}`)
          ) {
            clearVaultTags(title);
          }
          continue;
        }
        let roleLabel = vaultTreeRoleDisplay(role);
        let zone: VaultZone | undefined = resolveFolderZone(path, snapshot);
        let target: ControlPanelTarget;
        if (role === "zone") {
          const resolvedZone = zone ?? "private";
          zone = resolvedZone;
          target = { kind: "zone", zone: resolvedZone, path };
        } else {
          const sub = findSubvault(path, snapshot);
          if (sub) {
            roleLabel = subvaultTypeDisplay(sub.protocol.type);
            zone = sub.protocol.zone;
          }
          target = { kind: "subvault", path };
        }
        paintFolderTitle(
          title,
          composio,
          role,
          roleLabel,
          vaultTrackLabelForNode(snapshot.git, role, zone),
          target,
        );
      }
    }
  }
}
