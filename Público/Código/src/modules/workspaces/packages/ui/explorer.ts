import { setIcon, type Plugin } from "obsidian";
import type VaultEnginePlugin from "../../../../main";
import {
  openCreateWorkspaceModal,
  openRootCreateChooser,
  openWorkspaceContentChooser,
} from "./commands";
import { canUseWorkspaces } from "../lifecycle/create";
import { t } from "../../../../core/i18n";
import {
  classifyWorkspaceFolder,
  workspaceTreeLabel,
  type WorkspaceTreeRole,
} from "../../families/format";
import { workspaceCheck } from "../manifest/package";
import { mutationNeedsRepaint } from "../../../vault-system/host/explorer-mutations";
import { isExplorerPaintLocked } from "../../../vault-system/host/explorer-paint-lock";

const TAG_CLASS = "ve-nav-folder-tag";
const ADD_CLASS = "ve-nav-folder-add";
const ROLE_ATTR = "data-ve-workspace-role";

function isHtmlElement(node: Element): node is HTMLElement {
  const view = node.ownerDocument.defaultView;
  return Boolean(view && node instanceof view.HTMLElement);
}

function paintExplorer(plugin: VaultEnginePlugin): void {
  const check = workspaceCheck(plugin.app.vault);
  const active = canUseWorkspaces(plugin.settings);
  const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
  plugin.app.workspace.iterateAllLeaves((leaf) => {
    docs.add(leaf.view.containerEl.ownerDocument);
  });

  for (const doc of docs) {
    const titles = doc.querySelectorAll(".nav-folder-title[data-path]");
    for (const node of Array.from(titles)) {
      if (!isHtmlElement(node)) continue;
      const path = node.getAttribute("data-path") ?? "";
      const role = classifyWorkspaceFolder(path, check);
      const existingTag = node.querySelector(`:scope > .${TAG_CLASS}`);
      const existingTagEl = existingTag && isHtmlElement(existingTag) ? existingTag : null;
      const existingAdd = node.querySelector(`:scope > .${ADD_CLASS}`);
      const existingAddEl = existingAdd && isHtmlElement(existingAdd) ? existingAdd : null;

      if (!role) {
        existingTagEl?.remove();
        existingAddEl?.remove();
        node.removeAttribute(ROLE_ATTR);
        continue;
      }

      node.setAttribute(ROLE_ATTR, role);
      const tag = existingTagEl ?? node.createSpan({ cls: `nav-file-tag ${TAG_CLASS}` });
      const label = workspaceTreeLabel(role);
      if (tag.textContent !== label) tag.setText(label);

      const wantsAdd = active && (role === "root" || role === "family" || role === "workspace");
      if (!wantsAdd) {
        existingAddEl?.remove();
        continue;
      }

      const addLabel = role === "root"
        ? t("ws.addFamilyOrWorkspace")
        : role === "family"
          ? t("ws.addWorkspace")
          : t("ws.addWorkflowOrWorkpage");

      let add = existingAddEl;
      if (!add) {
        add = node.createEl("button", {
          cls: ADD_CLASS,
          attr: {
            type: "button",
            "aria-label": addLabel,
            title: addLabel,
          },
        });
        setIcon(add, "plus");
        add.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          const currentRole = node.getAttribute(ROLE_ATTR);
          const currentPath = node.getAttribute("data-path") ?? "";
          if (currentRole === "root") openRootCreateChooser(plugin);
          else if (currentRole === "family") {
            const name = currentPath.includes("/")
              ? currentPath.slice(currentPath.lastIndexOf("/") + 1)
              : currentPath;
            openCreateWorkspaceModal(plugin, name);
          } else if (currentRole === "workspace") {
            openWorkspaceContentChooser(plugin, currentPath);
          }
        });
      } else {
        add.setAttribute("aria-label", addLabel);
        add.setAttribute("title", addLabel);
      }
    }
  }
}

let refreshExplorer: (() => void) | undefined;

/** Repinta etiquetas/botones tras cambiar Ajustes. */
export function refreshWorkspaceExplorer(): void {
  refreshExplorer?.();
}

/** Pinta etiquetas y botones «+» en el explorador de archivos. */
export function registerWorkspaceExplorer(plugin: Plugin): void {
  const composio = plugin as VaultEnginePlugin;
  let scheduled = 0;
  const schedule = (): void => {
    if (scheduled) return;
    // Si el Project Vault está pintando, reintentar tras el enfriamiento.
    if (isExplorerPaintLocked()) {
      scheduled = window.setTimeout(() => {
        scheduled = 0;
        schedule();
      }, 120);
      return;
    }
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      if (isExplorerPaintLocked()) {
        schedule();
        return;
      }
      paintExplorer(composio);
    }, 50);
  };
  refreshExplorer = schedule;

  const observers: MutationObserver[] = [];
  const watchExplorer = (): void => {
    for (const observer of observers.splice(0)) observer.disconnect();
    const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
    plugin.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of docs) {
      for (const root of Array.from(doc.querySelectorAll(".nav-files-container"))) {
        const observer = new MutationObserver((records) => {
          // Mismo filtro que Project Vault: ignorar colapso/expansión de carpetas.
          if (!mutationNeedsRepaint(records)) return;
          schedule();
        });
        observer.observe(root, { childList: true, subtree: true });
        observers.push(observer);
      }
    }
  };

  plugin.register(() => {
    if (scheduled) window.clearTimeout(scheduled);
    for (const observer of observers) observer.disconnect();
    if (refreshExplorer === schedule) refreshExplorer = undefined;
  });

  plugin.app.workspace.onLayoutReady(() => {
    watchExplorer();
    schedule();
  });
  plugin.registerEvent(plugin.app.workspace.on("layout-change", () => {
    watchExplorer();
    schedule();
  }));
  plugin.registerEvent(plugin.app.workspace.on("file-open", schedule));
  plugin.registerEvent(plugin.app.vault.on("create", schedule));
  plugin.registerEvent(plugin.app.vault.on("modify", schedule));
  plugin.registerEvent(plugin.app.vault.on("delete", schedule));
  plugin.registerEvent(plugin.app.vault.on("rename", schedule));
  watchExplorer();
  schedule();
}

export type { WorkspaceTreeRole };
