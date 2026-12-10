import { parseYaml } from "obsidian";
import { t } from "../../../../core/i18n";
import { createNodeText, nextNodeId, nodeFamilies, type NodeDefinition } from "../nodes/library";
import type { EventKind } from "../nodes/types";
import { existingNodeIds } from "../document/graph";
import { getCanvasSurface, type CanvasSurface } from "./native";
import { placeInCanvas, type NodePlacement } from "./placement";

export function insertWorkflowNode(
  target: CanvasSurface,
  placement: NodePlacement,
  definition: NodeDefinition,
  tool?: { slug: string; name: string },
  workflow?: string,
  eventKind?: EventKind,
): void {
  const live = getCanvasSurface(target.view);
  if (!live || live.canvas !== target.canvas || live.path !== target.path || live.canvas.readonly) {
    throw new Error(t("wfe.reopenEdit"));
  }
  const raw: unknown = JSON.parse(live.view.getViewData());
  const ids = existingNodeIds(raw, (source) => parseYaml(source) as unknown);
  const id = nextNodeId(definition.type, ids);
  const pos = placeInCanvas(placement, definition.size, raw);
  const node = live.canvas.createTextNode({
    pos, size: definition.size, text: createNodeText(definition.type, id, tool, workflow, eventKind), save: false, focus: false,
  });
  node.setColor?.(nodeFamilies[definition.family].color);
  live.canvas.requestSave();
  live.canvas.selectOnly?.(node);
}
