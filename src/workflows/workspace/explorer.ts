import type { Plugin } from "obsidian";
import {
  classifyWorkspaceFolder,
  workspaceTreeLabel,
  type WorkspaceTreeRole,
} from "./format";
import { workspaceCheck } from "./package";

const TAG_CLASS = "composio-nav-folder-tag";
const ROLE_ATTR = "data-composio-workspace-role";

function paintExplorer(plugin: Plugin): void {
  const check = workspaceCheck(plugin.app.vault);
  const titles = plugin.app.workspace.containerEl.ownerDocument.querySelectorAll(
    ".nav-folder-title[data-path]",
  );
  for (const node of Array.from(titles)) {
    if (!node.instanceOf(HTMLElement)) continue;
    const path = node.getAttribute("data-path") ?? "";
    const role = classifyWorkspaceFolder(path, check);
    const existing = node.querySelector(`:scope > .${TAG_CLASS}`);
    if (!role) {
      existing?.remove();
      node.removeAttribute(ROLE_ATTR);
      continue;
    }
    node.setAttribute(ROLE_ATTR, role);
    const tag = (existing?.instanceOf(HTMLElement) ? existing : null)
      ?? node.createSpan({ cls: `nav-file-tag ${TAG_CLASS}` });
    const label = workspaceTreeLabel(role);
    if (tag.textContent !== label) tag.setText(label);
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

  plugin.register(() => {
    if (scheduled) window.clearTimeout(scheduled);
  });

  plugin.app.workspace.onLayoutReady(schedule);
  plugin.registerEvent(plugin.app.workspace.on("layout-change", schedule));
  plugin.registerEvent(plugin.app.vault.on("create", schedule));
  plugin.registerEvent(plugin.app.vault.on("modify", schedule));
  plugin.registerEvent(plugin.app.vault.on("delete", schedule));
  plugin.registerEvent(plugin.app.vault.on("rename", schedule));
  schedule();
}

export type { WorkspaceTreeRole };
