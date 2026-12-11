import type { ComposioTool } from "../../../../integrations/others/composio/client";
import type { WorkflowGraph } from "../../kismet/document/graph";
import { isWorkflowWriteTool } from "../../kismet/nodes/families/call/read-tools";

/** True si el grafo incluye alguna tool de escritura conocida en el catálogo. */
export function graphNeedsWriteConfirm(
  graph: WorkflowGraph,
  tools: readonly Pick<ComposioTool, "slug" | "tags">[],
): boolean {
  const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));
  for (const node of graph.nodes.values()) {
    if (node.type !== "tool") continue;
    const tool = bySlug.get(node.tool);
    if (tool && isWorkflowWriteTool(tool)) return true;
  }
  return false;
}
