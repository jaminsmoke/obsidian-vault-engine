import { MarkdownView, setIcon, type App, type WorkspaceLeaf } from "obsidian";
import { isDocumentBarTarget } from "../lib/document-bar-target";
import { t } from "../i18n";
import type ComposioToolsPlugin from "../main";
import { promptInsertFrame } from "./insert-frame-picker";

const BAR_ATTR = "data-composio-document-bar";

type AppCommands = App & {
  commands: { executeCommandById: (id: string) => boolean };
};

type CoreAction = {
  id: string;
  icon: string;
  labelKey: "docbar.bold" | "docbar.italic" | "docbar.link" | "docbar.heading";
  commandId: string;
};

const CORE_ACTIONS: CoreAction[] = [
  { id: "bold", icon: "bold", labelKey: "docbar.bold", commandId: "editor:toggle-bold" },
  { id: "italic", icon: "italic", labelKey: "docbar.italic", commandId: "editor:toggle-italics" },
  { id: "link", icon: "link", labelKey: "docbar.link", commandId: "editor:insert-link" },
  { id: "heading", icon: "heading", labelKey: "docbar.heading", commandId: "editor:set-heading" },
];

/** Monta/desmonta la document bar en leaves Markdown elegibles. */
export function registerDocumentBar(plugin: ComposioToolsPlugin): void {
  const sync = () => syncDocumentBars(plugin);
  plugin.registerEvent(plugin.app.workspace.on("active-leaf-change", sync));
  plugin.registerEvent(plugin.app.workspace.on("layout-change", sync));
  plugin.registerEvent(plugin.app.workspace.on("file-open", sync));
  plugin.app.workspace.onLayoutReady(sync);
  plugin.register(() => {
    plugin.app.workspace.iterateAllLeaves((leaf) => removeBar(leaf));
  });
}

function syncDocumentBars(plugin: ComposioToolsPlugin): void {
  plugin.app.workspace.iterateAllLeaves((leaf) => {
    const view = leaf.view;
    if (!(view instanceof MarkdownView) || !view.file) {
      removeBar(leaf);
      return;
    }
    if (
      !isDocumentBarTarget({
        viewType: view.getViewType(),
        fileExtension: view.file.extension,
        mode: view.getMode(),
      })
    ) {
      removeBar(leaf);
      return;
    }
    ensureBar(plugin, view);
  });
}

function ensureBar(plugin: ComposioToolsPlugin, view: MarkdownView): void {
  const host = view.contentEl;
  let bar = host.querySelector<HTMLElement>(`[${BAR_ATTR}]`);
  if (bar) return;

  bar = host.createDiv({ cls: "composio-document-bar" });
  bar.setAttr(BAR_ATTR, "1");
  bar.setAttr("role", "toolbar");
  bar.setAttr("aria-label", t("docbar.aria"));
  host.prepend(bar);

  const format = bar.createDiv({ cls: "composio-document-bar-group" });
  for (const action of CORE_ACTIONS) {
    const button = format.createEl("button", { cls: "composio-document-bar-button" });
    setIcon(button, action.icon);
    button.setAttribute("aria-label", t(action.labelKey));
    button.setAttribute("title", t(action.labelKey));
    button.onclick = (event) => {
      event.preventDefault();
      (plugin.app as AppCommands).commands.executeCommandById(action.commandId);
    };
  }

  const composio = bar.createDiv({ cls: "composio-document-bar-group" });
  const insert = composio.createEl("button", {
    cls: "composio-document-bar-button is-composio",
  });
  setIcon(insert, "puzzle");
  insert.setAttribute("aria-label", t("docbar.insertFrame"));
  insert.setAttribute("title", t("docbar.insertFrame"));
  insert.onclick = (event) => {
    event.preventDefault();
    void promptInsertFrame(plugin);
  };
}

function removeBar(leaf: WorkspaceLeaf): void {
  const view = leaf.view;
  if (view instanceof MarkdownView) {
    view.contentEl.querySelector(`[${BAR_ATTR}]`)?.remove();
    return;
  }
  leaf.view?.containerEl?.querySelector(`[${BAR_ATTR}]`)?.remove();
}
