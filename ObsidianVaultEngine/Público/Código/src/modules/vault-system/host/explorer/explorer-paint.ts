import type VaultEnginePlugin from "../../../../main";
import {
  classifyVaultFolder,
  findSubvault,
  resolveFolderZone,
  subvaultTypeDisplay,
  vaultTrackLabelForNode,
  vaultTreeRoleDisplay,
} from "../../model/tree";
import { issuesForTarget } from "../../model/issues";
import type { VaultZone } from "../../model/types";
import type { DashboardTarget } from "../../model/dashboard";
import { containmentIssueMessage } from "../issue-message";
import {
  clearVaultTags,
  isHtmlElement,
  ROOT_CLASS,
  titleHasVaultChrome,
} from "./explorer-trailing";
import { paintFolderTitle, rootItemContainer } from "./explorer-dom";
import { clearMemberMarks, markProjectMembers } from "./explorer-members";
import {
  ensureSyntheticRoot,
  reapplyProjectCollapsed,
  teardownSyntheticRoot,
} from "./explorer-synthetic-root";

/** Carpeta real de la raíz del proyecto en el árbol (P273). */
function realProjectFolder(rootChildren: HTMLElement, path: string): HTMLElement | undefined {
  for (const title of Array.from(rootChildren.querySelectorAll(".nav-folder-title[data-path]"))) {
    if (!isHtmlElement(title) || title.getAttribute("data-path") !== path) continue;
    const folder = title.parentElement;
    if (folder && isHtmlElement(folder)) return folder;
  }
  return undefined;
}

export function paintExplorer(composio: VaultEnginePlugin): void {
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
        for (const title of Array.from(
          rootChildren.querySelectorAll(":scope .nav-folder-title"),
        )) {
          if (!isHtmlElement(title)) continue;
          if (titleHasVaultChrome(title)) clearVaultTags(title);
        }
        continue;
      }

      // Huérfanos de un paint previo en contenedor equivocado.
      for (const orphan of Array.from(container.querySelectorAll(`.${ROOT_CLASS}`))) {
        if (!isHtmlElement(orphan)) continue;
        if (orphan.parentElement === rootChildren) continue;
        orphan.remove();
      }

      const real = snapshot.root ? realProjectFolder(rootChildren, snapshot.root) : undefined;
      if (real) {
        // Proyecto con carpeta real (P273): la cabecera la pinta Obsidian y el
        // colapso es el nativo. No hay cabecera sintética.
        teardownSyntheticRoot(rootChildren);
        const bucket = real.querySelector(":scope > .nav-folder-children");
        if (bucket && isHtmlElement(bucket)) markProjectMembers(bucket, real);
        const realTitle = real.querySelector(":scope > .nav-folder-title");
        if (realTitle && isHtmlElement(realTitle)) {
          paintFolderTitle(
            realTitle,
            composio,
            "project",
            vaultTreeRoleDisplay("project"),
            vaultTrackLabelForNode(snapshot.git, "project"),
            { kind: "project" },
          );
        }
      } else {
        const synthetic = ensureSyntheticRoot(rootChildren, snapshot);
        if (rootChildren.firstElementChild !== synthetic) {
          rootChildren.insertBefore(synthetic, rootChildren.firstChild);
        }
        markProjectMembers(rootChildren, synthetic);
        reapplyProjectCollapsed(synthetic);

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
      }

      for (const title of Array.from(
        rootChildren.querySelectorAll(":scope .nav-folder-title[data-path]"),
      )) {
        if (!isHtmlElement(title)) continue;
        const path = title.getAttribute("data-path") ?? "";
        const role = classifyVaultFolder(path, snapshot);
        if (!role) {
          if (titleHasVaultChrome(title)) clearVaultTags(title);
          continue;
        }
        let roleLabel = vaultTreeRoleDisplay(role);
        let zone: VaultZone | undefined = resolveFolderZone(path, snapshot);
        let target: DashboardTarget;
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
        const warning =
          role === "subvault"
            ? issuesForTarget(snapshot, { kind: "subvault", path })
                .map(containmentIssueMessage)
                .join("\n")
            : "";
        paintFolderTitle(
          title,
          composio,
          role,
          roleLabel,
          vaultTrackLabelForNode(snapshot.git, role, zone),
          target,
          warning || undefined,
        );
      }
    }
  }
}
