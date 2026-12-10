import type { Plugin } from "obsidian";
import type ComposioToolsPlugin from "../../../main";
import { isHtmlElement, rootItemContainer } from "./explorer-dom";
import {
  isExplorerPaintLocked,
  withExplorerPaintLock,
} from "./explorer-paint-lock";
import { mutationNeedsRepaint, paintExplorer } from "./explorer-paint";
import { bindProjectVaultExplorerRefresh } from "./explorer-refresh";
import {
  clearMemberMarks,
  teardownSyntheticRoot,
} from "./explorer-synthetic-root";

export { refreshProjectVaultExplorer } from "./explorer-refresh";
export { isExplorerPaintLocked, withExplorerPaintLock } from "./explorer-paint-lock";

/** Pinta root sintético + etiquetas de zona/subbóveda/trackeo en el file explorer. */
export function registerProjectVaultExplorer(plugin: Plugin): void {
  const composio = plugin as ComposioToolsPlugin;
  let scheduled = 0;
  const schedule = (): void => {
    if (scheduled || isExplorerPaintLocked()) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      if (isExplorerPaintLocked()) return;
      withExplorerPaintLock(() => {
        paintExplorer(composio);
      });
    }, 50);
  };
  const unbindRefresh = bindProjectVaultExplorerRefresh(schedule);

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
          if (isExplorerPaintLocked()) return;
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
    unbindRefresh();
    const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
    plugin.app.workspace.iterateAllLeaves((leaf) => {
      docs.add(leaf.view.containerEl.ownerDocument);
    });
    for (const doc of docs) {
      for (const container of Array.from(doc.querySelectorAll(".nav-files-container"))) {
        if (!isHtmlElement(container)) continue;
        const rootChildren = rootItemContainer(container);
        if (!rootChildren) continue;
        teardownSyntheticRoot(rootChildren);
        clearMemberMarks(rootChildren);
      }
    }
  });

  plugin.app.workspace.onLayoutReady(() => {
    watchExplorer();
    schedule();
  });
  plugin.registerEvent(plugin.app.workspace.on("layout-change", () => {
    watchExplorer();
    schedule();
  }));
  plugin.registerEvent(plugin.app.vault.on("create", schedule));
  plugin.registerEvent(plugin.app.vault.on("delete", schedule));
  plugin.registerEvent(plugin.app.vault.on("rename", schedule));
  watchExplorer();
  schedule();
}
