import type { ComposioTool } from "../../../../../../integrations/others/composio/client";

function toolTags(tool: Pick<ComposioTool, "tags">): string[] {
  return (tool.tags ?? []).map((tag) => tag.toLowerCase());
}

function hasWriteHint(tags: readonly string[]): boolean {
  return tags.some((tag) => /(create|update|delete|destructive|write)/.test(tag));
}

export function isWorkflowReadTool(tool: Pick<ComposioTool, "tags">): boolean {
  const tags = toolTags(tool);
  return tags.some((tag) => tag === "readonlyhint" || tag === "readonly")
    && !hasWriteHint(tags);
}

/** Tool con etiqueta de escritura (create/update/delete/…). */
export function isWorkflowWriteTool(tool: Pick<ComposioTool, "tags">): boolean {
  return hasWriteHint(toolTags(tool));
}

/** Lectura siempre; escritura solo si el ajuste lo permite. */
export function workflowSelectableTools<T extends Pick<ComposioTool, "tags">>(
  tools: readonly T[],
  allowWriteActions: boolean,
): T[] {
  return tools.filter((tool) =>
    isWorkflowReadTool(tool) || (allowWriteActions && isWorkflowWriteTool(tool)));
}
