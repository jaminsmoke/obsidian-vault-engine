import type VaultEnginePlugin from "../../../../../../main";
import type { EventNode, WorkflowNode } from "../../../nodes/types";
import { renderCallForm } from "./call";
import { renderCallDestination } from "./call-destination";
import { renderIfForm } from "./condition";
import { renderDataviewForm } from "./dataview";
import { renderEventForm } from "./event";
import { renderForForm } from "./for";
import type { RenderedEditor, SaveNode } from "./form";
import { renderPrintForm } from "./print";
import { renderReturnForm } from "./return";
import { renderSetForm } from "./set";
import { renderTemplaterForm } from "./templater";
import { renderToolForm } from "./tool";

export type NodeFormContext = {
  plugin: VaultEnginePlugin;
  path: string;
  start?: EventNode;
  save: SaveNode;
};

export function renderNodeForm(
  parent: HTMLElement,
  node: WorkflowNode,
  context: NodeFormContext,
): RenderedEditor {
  renderCallDestination(parent, node, context.save, context.plugin);
  switch (node.type) {
    case "event":
      return renderEventForm(parent, node, context.save);
    case "if":
      return renderIfForm(parent, node, context.save);
    case "dataview":
      return renderDataviewForm(parent, node, context);
    case "tool":
      return renderToolForm(parent, node, context.save, context.plugin);
    case "for":
      return renderForForm(parent, node, context.save);
    case "return":
      return renderReturnForm(parent, node, context.save);
    case "call":
      return renderCallForm(parent, node, context.save, context.plugin);
    case "templater":
      return renderTemplaterForm(parent, node, context.save);
    case "print":
      return renderPrintForm(parent, node, context.save);
    case "set":
      return renderSetForm(parent, node, context.save, context.start?.vars);
  }
}
