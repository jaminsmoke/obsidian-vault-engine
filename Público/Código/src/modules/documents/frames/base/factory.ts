import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  parseYaml,
} from "obsidian";
import { parseFrameConfig } from "../shared/helpers";
import type { ComposioFrameConfig } from "../shared/types";
import { ValuesFrame } from "../entrypoints/values";
import { CollectionsFrame } from "../entrypoints/collections";
import { ActionsFrame } from "../entrypoints/actions";
import type ComposioToolsPlugin from "../../../../main";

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
