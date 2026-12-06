import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  parseYaml,
} from "obsidian";
import { parseBlockConfig } from "./helpers";
import type { ComposioBlockConfig } from "./types";
import { ValuesBlock } from "./values";
import { CollectionsBlock } from "./collections";
import { ActionsBlock } from "./actions";
import type ComposioToolsPlugin from "../main";

export function createComposioBlock(
  el: HTMLElement,
  plugin: ComposioToolsPlugin,
  ctx: MarkdownPostProcessorContext,
  source: string,
): MarkdownRenderChild {
  const config = parseBlockConfig<ComposioBlockConfig>(source, parseYaml);
  if (
    config.type === "button" ||
    config.type === "actions" ||
    config.type === "form"
  ) {
    return new ActionsBlock(el, plugin, ctx, source);
  }
  if (
    config.type === "list" ||
    config.type === "table" ||
    config.type === "chart" ||
    config.type === "timeline"
  ) {
    return new CollectionsBlock(el, plugin, ctx, source);
  }
  return new ValuesBlock(el, plugin, ctx, source);
}
