import { MarkdownView, Notice, TFile, type App } from "obsidian";
import type { ComposioTool } from "../../../integrations/others/composio/client";
import { t } from "../../../core/i18n";
import { type CatalogEntry } from "../../../integrations/others/composio/catalog";
import { blockOptions, buildBlockSnippet } from "../../../integrations/others/composio/tools/snippet";

/** Inserta texto en el cursor de una vista Markdown en modo source. */
function insertAtCursor(view: MarkdownView, snippet: string): void {
  const editor = view.editor;
  const from = editor.getCursor("from");
  const to = editor.getCursor("to");
  const before = from.ch > 0 ? "\n" : "";
  const after = to.ch < editor.getLine(to.line).length ? "\n" : "";
  editor.transaction({
    changes: [{ from, to, text: before + snippet + after }],
  });
}

/** Bloque base editable para seguir escribiendo aunque el catálogo no cargue. */
export function insertEmptyComposioBlock(app: App): boolean {
  const view = app.workspace.getActiveViewOfType(MarkdownView);
  if (!view || !view.file || view.getMode() !== "source") {
    new Notice(t("detail.openNoteForBlock"));
    return false;
  }
  insertAtCursor(view, "```composio\ntype: value\ntool: \n```");
  new Notice(t("detail.emptyBlockInserted"));
  return true;
}

export type InsertFrameArgs = {
  app: App;
  tool: ComposioTool;
  type: string;
  entry?: CatalogEntry;
  accountId?: string;
  /** Si cambia durante awaits (p. ej. scope de cuenta), abortar. */
  scopeAtStart?: string;
  scopeNow?: () => string;
};

/** Inserta un fence `composio` en la nota Markdown activa en modo source. */
export async function insertFrameIntoNote(args: InsertFrameArgs): Promise<boolean> {
  const { app, tool, type, entry, accountId } = args;
  const workspace = app.workspace;
  const view = workspace.getActiveViewOfType(MarkdownView) ?? workspace.getMostRecentLeaf()?.view;
  if (!(view instanceof MarkdownView) || !view.file || view.getMode() !== "source") {
    new Notice(t("detail.openNoteForBlock"));
    return false;
  }
  if (!blockOptions(entry, tool).includes(type)) return false;

  const target = view.file;
  let fichaText: string | undefined;
  try {
    const file = entry && app.vault.getAbstractFileByPath(entry.path);
    if (file instanceof TFile) fichaText = await app.vault.read(file);
  } catch {
    fichaText = undefined;
  }

  if (view.file !== target) {
    new Notice(t("detail.noteChanged"));
    return false;
  }
  if (
    args.scopeAtStart !== undefined &&
    args.scopeNow &&
    args.scopeAtStart !== args.scopeNow()
  ) {
    new Notice(t("detail.noteChanged"));
    return false;
  }

  const snippet = buildBlockSnippet(tool, type, entry, fichaText, accountId);
  insertAtCursor(view, snippet);
  new Notice(t("detail.blockInserted", { type }));
  return true;
}
