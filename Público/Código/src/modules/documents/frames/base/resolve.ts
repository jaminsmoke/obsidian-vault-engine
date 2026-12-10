import { MarkdownView, TFile } from "obsidian";
import { asText, isRecord } from "../shared/helpers";
import type { BaseComposioFrame } from "./base";

export async function resolveValue(this: BaseComposioFrame, value: unknown): Promise<unknown> {
  if (typeof value === "string") return this.resolveVariables(value);
  if (Array.isArray(value)) {
    return Promise.all(value.map((item) => this.resolveValue(item)));
  }
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = await this.resolveValue(item);
    }
    return out;
  }
  return value;
}

export async function resolveValueWithContext(
  this: BaseComposioFrame,
  value: unknown,
  context: Record<string, unknown>,
): Promise<unknown> {
  if (typeof value === "string") return this.resolveVariablesWithContext(value, context);
  if (Array.isArray(value)) {
    return Promise.all(value.map((item) => this.resolveValueWithContext(item, context)));
  }
  if (isRecord(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = await this.resolveValueWithContext(item, context);
    }
    return out;
  }
  return value;
}

export async function resolveVariablesWithContext(
  this: BaseComposioFrame,
  text: string,
  context: Record<string, unknown>,
): Promise<string> {
  const withContext = text.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (match, rawKey: string) => {
    const key = rawKey.trim();
    return Object.prototype.hasOwnProperty.call(context, key)
      ? asText(context[key])
      : match;
  });
  return this.resolveVariables(withContext);
}

export async function resolveVariables(this: BaseComposioFrame, text: string): Promise<string> {
  const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
  const tfile = file instanceof TFile ? file : null;
  const content = tfile ? await this.plugin.app.vault.cachedRead(tfile) : "";
  const frontmatter = tfile
    ? ((this.plugin.app.metadataCache.getFileCache(tfile)?.frontmatter ?? {}) as Record<
        string,
        unknown
      >)
    : {};
  const activeView = this.plugin.app.workspace.getActiveViewOfType(MarkdownView);
  const selection =
    activeView && activeView.file?.path === this.ctx.sourcePath
      ? activeView.editor.getSelection()
      : "";
  const now = new Date();

  return text.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (match, rawKey: string) => {
    const key = rawKey.trim();
    switch (key) {
      case "title":
        return tfile?.basename ?? "";
      case "file":
        return tfile?.name ?? "";
      case "path":
        return this.ctx.sourcePath;
      case "content":
        return content;
      case "body":
        return content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
      case "selection":
        return selection;
      case "date":
        return now.toLocaleDateString("es-ES");
      case "time":
        return now.toLocaleTimeString("es-ES");
      case "datetime":
        return now.toLocaleString("es-ES");
      default:
        if (key.startsWith("frontmatter.")) {
          return asText(frontmatter[key.slice(12)]);
        }
        if (key.startsWith("value:")) {
          return this.plugin.getBlockValue(key.slice(6)) ?? "";
        }
        return match;
    }
  });
}
