import { MarkdownView, setIcon, type App, type WorkspaceLeaf } from "obsidian";
import { isDocumentBarTarget } from "./document-bar-target";
import { t, type MessageKey } from "../../../core/i18n";
import type ComposioToolsPlugin from "../../../main";
import { promptInsertFrame } from "./insert-frame-picker";

const BAR_ATTR = "data-composio-document-bar";

type AppCommands = App & {
  commands: { executeCommandById: (id: string) => boolean };
};

type CoreAction = {
  id: string;
  icon: string;
  labelKey: MessageKey;
  /** Comando core, o runner custom cuando hace falta más de un paso. */
  run: (app: App) => void;
};

function runCommand(app: App, commandId: string): void {
  (app as AppCommands).commands.executeCommandById(commandId);
}

/**
 * De texto plano, un cycle deja viñeta y el segundo produce `- [ ]`.
 * Si la línea ya es checklist, un solo cycle basta para avanzar el estado.
 */
function runChecklist(app: App): void {
  const view = app.workspace.getActiveViewOfType(MarkdownView);
  runCommand(app, "editor:cycle-list-checklist");
  if (!view) return;
  const line = view.editor.getLine(view.editor.getCursor().line);
  if (/^\s*-\s+\[[ xX]?\]/.test(line)) return;
  if (/^\s*[-*+]\s+/.test(line)) {
    runCommand(app, "editor:cycle-list-checklist");
  }
}

/** Formato inline / tipografía. */
const FORMAT_ACTIONS: CoreAction[] = [
  {
    id: "bold",
    icon: "bold",
    labelKey: "docbar.bold",
    run: (app) => runCommand(app, "editor:toggle-bold"),
  },
  {
    id: "italic",
    icon: "italic",
    labelKey: "docbar.italic",
    run: (app) => runCommand(app, "editor:toggle-italics"),
  },
  {
    id: "strikethrough",
    icon: "strikethrough",
    labelKey: "docbar.strikethrough",
    run: (app) => runCommand(app, "editor:toggle-strikethrough"),
  },
  {
    id: "highlight",
    icon: "highlighter",
    labelKey: "docbar.highlight",
    run: (app) => runCommand(app, "editor:toggle-highlight"),
  },
  {
    id: "code",
    icon: "code",
    labelKey: "docbar.code",
    run: (app) => runCommand(app, "editor:toggle-code"),
  },
  {
    id: "link",
    icon: "link",
    labelKey: "docbar.link",
    run: (app) => runCommand(app, "editor:insert-link"),
  },
  {
    id: "heading",
    icon: "heading",
    labelKey: "docbar.heading",
    run: (app) => runCommand(app, "editor:set-heading-1"),
  },
];

/** Listas, cita e indentación. */
const STRUCTURE_ACTIONS: CoreAction[] = [
  {
    id: "bullet",
    icon: "list",
    labelKey: "docbar.bulletList",
    run: (app) => runCommand(app, "editor:toggle-bullet-list"),
  },
  {
    id: "numbered",
    icon: "list-ordered",
    labelKey: "docbar.numberedList",
    run: (app) => runCommand(app, "editor:toggle-numbered-list"),
  },
  {
    id: "checklist",
    icon: "list-checks",
    labelKey: "docbar.checklist",
    run: runChecklist,
  },
  {
    id: "blockquote",
    icon: "quote",
    labelKey: "docbar.blockquote",
    run: (app) => runCommand(app, "editor:toggle-blockquote"),
  },
  {
    id: "codeblock",
    icon: "file-code",
    labelKey: "docbar.codeblock",
    run: (app) => runCommand(app, "editor:insert-codeblock"),
  },
  {
    id: "indent",
    icon: "indent",
    labelKey: "docbar.indent",
    run: (app) => runCommand(app, "editor:indent-list"),
  },
  {
    id: "unindent",
    icon: "outdent",
    labelKey: "docbar.unindent",
    run: (app) => runCommand(app, "editor:unindent-list"),
  },
];

/** Monta/desmonta la document bar en leaves Markdown elegibles. */
export function registerDocumentBar(plugin: ComposioToolsPlugin): void {
  const sync = () => refreshDocumentBars(plugin);
  plugin.registerEvent(plugin.app.workspace.on("active-leaf-change", sync));
  plugin.registerEvent(plugin.app.workspace.on("layout-change", sync));
  plugin.registerEvent(plugin.app.workspace.on("file-open", sync));
  plugin.app.workspace.onLayoutReady(sync);
  plugin.register(() => {
    plugin.app.workspace.iterateAllLeaves((leaf) => removeBar(leaf));
  });
}

/** Reaplica el ajuste y el estado de las barras; lo usa Ajustes al cambiar el toggle. */
export function refreshDocumentBars(plugin: ComposioToolsPlugin): void {
  syncDocumentBars(plugin);
}

function syncDocumentBars(plugin: ComposioToolsPlugin): void {
  if (plugin.settings.documentBar === false) {
    plugin.app.workspace.iterateAllLeaves((leaf) => removeBar(leaf));
    return;
  }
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

  mountActionGroup(bar, plugin, FORMAT_ACTIONS);
  mountActionGroup(bar, plugin, STRUCTURE_ACTIONS);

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

function mountActionGroup(
  bar: HTMLElement,
  plugin: ComposioToolsPlugin,
  actions: CoreAction[],
): void {
  const group = bar.createDiv({ cls: "composio-document-bar-group" });
  for (const action of actions) {
    const button = group.createEl("button", { cls: "composio-document-bar-button" });
    setIcon(button, action.icon);
    button.setAttribute("aria-label", t(action.labelKey));
    button.setAttribute("title", t(action.labelKey));
    button.onclick = (event) => {
      event.preventDefault();
      action.run(plugin.app);
    };
  }
}

function removeBar(leaf: WorkspaceLeaf): void {
  const view = leaf.view;
  if (view instanceof MarkdownView) {
    view.contentEl.querySelector(`[${BAR_ATTR}]`)?.remove();
    return;
  }
  leaf.view?.containerEl?.querySelector(`[${BAR_ATTR}]`)?.remove();
}
