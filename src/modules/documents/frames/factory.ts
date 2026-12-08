import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  parseYaml,
} from "obsidian";
import { parseFrameConfig } from "./helpers";
import type { ComposioFrameConfig } from "./types";
import { ValuesFrame } from "./values";
import { CollectionsFrame } from "./collections";
import { ActionsFrame } from "./actions";
import type ComposioToolsPlugin from "../../../main";

export function createComposioFrame(
  el: HTMLElement,
  plugin: ComposioToolsPlugin,
  ctx: MarkdownPostProcessorContext,
  source: string,
): MarkdownRenderChild {
  const config = parseFrameConfig<ComposioFrameConfig>(source, parseYaml);
  if (
    config.type === "button" ||
    config.type === "actions" ||
    config.type === "form"
  ) {
    return new ActionsFrame(el, plugin, ctx, source);
  }
  if (
    config.type === "list" ||
    config.type === "table" ||
    config.type === "chart" ||
    config.type === "timeline"
  ) {
    return new CollectionsFrame(el, plugin, ctx, source);
  }
  return new ValuesFrame(el, plugin, ctx, source);
}
