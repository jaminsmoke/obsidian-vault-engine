import {
  MarkdownPostProcessorContext,
  MarkdownRenderChild,
  parseYaml,
} from "obsidian";
import { parseFrameConfig } from "../shared/helpers";
import type { FrameConfig } from "../shared/types";
import { ValuesFrame } from "../entrypoints/values";
import { CollectionsFrame } from "../entrypoints/collections";
import { ActionsFrame } from "../entrypoints/actions";
import type VaultEnginePlugin from "../../../../main";

export function createFrame(
  el: HTMLElement,
  plugin: VaultEnginePlugin,
  ctx: MarkdownPostProcessorContext,
  source: string,
): MarkdownRenderChild {
  const parsed = parseFrameConfig<FrameConfig>(source, parseYaml);
  const { config } = parsed;
  if (
    config.type === "button" ||
    config.type === "actions" ||
    config.type === "form"
  ) {
    return new ActionsFrame(el, plugin, ctx, source, parsed);
  }
  if (
    config.type === "list" ||
    config.type === "table" ||
    config.type === "chart" ||
    config.type === "timeline"
  ) {
    return new CollectionsFrame(el, plugin, ctx, source, parsed);
  }
  return new ValuesFrame(el, plugin, ctx, source, parsed);
}
