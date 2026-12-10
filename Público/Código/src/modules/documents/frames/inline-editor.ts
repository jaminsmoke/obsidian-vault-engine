import { editorLivePreviewField } from "obsidian";
import {
  Decoration,
  EditorView,
  ViewPlugin,
  WidgetType,
  type DecorationSet,
  type ViewUpdate,
} from "@codemirror/view";
import type { EditorState, Range } from "@codemirror/state";
import type ComposioToolsPlugin from "../../../main";

const INLINE_PATTERN = /`composio:[^`\n]*=[^`\n]*`/g;

class InlineWidget extends WidgetType {
  constructor(
    readonly source: string,
    readonly plugin: ComposioToolsPlugin,
  ) {
    super();
  }

  eq(other: InlineWidget): boolean {
    return other.source === this.source;
  }

  toDOM(): HTMLElement {
    const span = createSpan({ cls: "composio-inline", text: "…" });
    void this.plugin.renderInline(span, this.source);
    return span;
  }

  ignoreEvent(): boolean {
    return false;
  }
}

function insideFence(state: EditorState, pos: number): boolean {
  let fences = 0;
  for (let line = 1; line <= state.doc.lineAt(pos).number; line++) {
    if (state.doc.line(line).text.trimStart().startsWith("```")) fences++;
  }
  return fences % 2 === 1;
}

function buildDecorations(
  view: EditorView,
  plugin: ComposioToolsPlugin,
): DecorationSet {
  if (!view.state.field(editorLivePreviewField, false)) return Decoration.none;

  const ranges: Range<Decoration>[] = [];
  for (const match of view.state.doc.toString().matchAll(INLINE_PATTERN)) {
    const from = match.index;
    const to = from + match[0].length;
    if (insideFence(view.state, from)) continue;
    if (
      view.state.selection.ranges.some(
        (range) => range.from <= to && range.to >= from,
      )
    ) {
      continue;
    }
    ranges.push(
      Decoration.replace({
        widget: new InlineWidget(match[0].slice(1, -1), plugin),
      }).range(from, to),
    );
  }
  return Decoration.set(ranges, true);
}

function safeBuild(
  view: EditorView,
  plugin: ComposioToolsPlugin,
): DecorationSet {
  try {
    return buildDecorations(view, plugin);
  } catch {
    return Decoration.none;
  }
}

/** Pinta `composio:` inline mientras el cursor no esté dentro del código. */
export function createInlineEditorExtension(plugin: ComposioToolsPlugin) {
  return ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;

      constructor(view: EditorView) {
        this.decorations = safeBuild(view, plugin);
      }

      update(update: ViewUpdate): void {
        if (update.docChanged || update.selectionSet || update.viewportChanged) {
          this.decorations = safeBuild(update.view, plugin);
        }
      }
    },
    {
      decorations: (value) => value.decorations,
    },
  );
}
