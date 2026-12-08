import type { Plugin } from "obsidian";
import {
  classifyWorkspaceFolder,
  workspaceTreeLabel,
  type WorkspaceTreeRole,
} from "./format";
import { workspaceCheck } from "./package";

const TAG_CLASS = "composio-nav-folder-tag";
const ROLE_ATTR = "data-composio-workspace-role";

function isHtmlElement(node: Element): node is HTMLElement {
  const view = node.ownerDocument.defaultView;
  return Boolean(view && node instanceof view.HTMLElement);
}

function paintExplorer(plugin: Plugin): void {
  const check = workspaceCheck(plugin.app.vault);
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
      const existing = node.querySelector(`:scope > .${TAG_CLASS}`);
      const existingEl = existing && isHtmlElement(existing) ? existing : null;
      if (!role) {
        existingEl?.remove();
        node.removeAttribute(ROLE_ATTR);
        continue;
      }
      node.setAttribute(ROLE_ATTR, role);
      const tag = existingEl ?? node.createSpan({ cls: `nav-file-tag ${TAG_CLASS}` });
      const label = workspaceTreeLabel(role);
      if (tag.textContent !== label) tag.setText(label);
    }
  }
}

/** Pinta etiquetas workspaces / family / workspace en el explorador de archivos. */
export function registerWorkspaceExplorer(plugin: Plugin): void {
  let scheduled = 0;
  const schedule = (): void => {
    if (scheduled) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      paintExplorer(plugin);
    }, 50);
  };

  const observers: MutationObserver[] = [];
  const watchExplorer = (): void => {
    for (const observer of observers.splice(0)) observer.disconnect();
    const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
    plugin.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of docs) {
      for (const root of Array.from(doc.querySelectorAll(".nav-files-container"))) {
        const observer = new MutationObserver(schedule);
        observer.observe(root, { childList: true, subtree: true });
        observers.push(observer);
      }
    }
  };

  plugin.register(() => {
    if (scheduled) window.clearTimeout(scheduled);
    for (const observer of observers) observer.disconnect();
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
