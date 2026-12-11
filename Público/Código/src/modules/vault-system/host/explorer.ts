import type { Plugin } from "obsidian";
import type VaultEnginePlugin from "../../../main";
import { isHtmlElement, ROOT_CLASS, rootItemContainer } from "./explorer-dom";
import {
  isExplorerPaintLocked,
  onExplorerPaintUnlock,
  withExplorerPaintLock,
} from "./explorer-paint-lock";
import {
  mutationNeedsRepaint,
  mutationRemovesSyntheticRoot,
} from "./explorer-mutations";
import { paintExplorer } from "./explorer-paint";
import { bindProjectVaultExplorerRefresh } from "./explorer-refresh";
import { clearMemberMarks } from "./explorer-members";
import { teardownSyntheticRoot } from "./explorer-synthetic-root";

export { refreshProjectVaultExplorer } from "./explorer-refresh";
export { isExplorerPaintLocked, withExplorerPaintLock } from "./explorer-paint-lock";

/** True si falta el root sintético en algún file explorer visible. */
function projectRootMissing(plugin: VaultEnginePlugin): boolean {
  if (!plugin.projectVault) return false;
  const docs = new Set<Document>([plugin.app.workspace.containerEl.ownerDocument]);
  plugin.app.workspace.iterateAllLeaves((leaf) => {
    docs.add(leaf.view.containerEl.ownerDocument);
  });
  for (const doc of docs) {
    for (const container of Array.from(doc.querySelectorAll(".nav-files-container"))) {
      if (!isHtmlElement(container)) continue;
      const rootChildren = rootItemContainer(container);
      if (!rootChildren) continue;
      // Empty-state: aún no hay lista; no forzar.
      if (!rootChildren.querySelector(":scope > .nav-folder, :scope > .nav-file")) continue;
      if (!rootChildren.querySelector(`:scope > .${ROOT_CLASS}`)) return true;
    }
  }
  return false;
}

/** Pinta root sintético + etiquetas de zona/subbóveda/trackeo en el file explorer. */
export function registerProjectVaultExplorer(plugin: Plugin): void {
  const composio = plugin as VaultEnginePlugin;
  let scheduled = 0;

  const paintNow = (): void => {
    withExplorerPaintLock(() => {
      paintExplorer(composio);
    });
  };

  const schedule = (): void => {
    if (scheduled) return;
    // Bajo lock: reintentar (mismo patrón que Workspaces); no tirar el trabajo.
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
      paintNow();
    }, 50);
  };

  const unbindRefresh = bindProjectVaultExplorerRefresh(schedule);
  const unbindUnlock = onExplorerPaintUnlock(() => {
    if (projectRootMissing(composio)) schedule();
  });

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
          // Root podado: restaurar en el mismo tick (sin debounce de 50ms).
          if (mutationRemovesSyntheticRoot(records)) {
            if (isExplorerPaintLocked()) {
              schedule();
              return;
            }
            paintNow();
            return;
          }
          if (!mutationNeedsRepaint(records)) return;
          if (isExplorerPaintLocked()) {
            schedule();
            return;
          }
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
    unbindUnlock();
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
