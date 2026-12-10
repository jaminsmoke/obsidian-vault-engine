import type { ComposioTool } from "../../../../integrations/others/composio/client";

export function isWorkflowReadTool(tool: Pick<ComposioTool, "tags">): boolean {
  const tags = (tool.tags ?? []).map((tag) => tag.toLowerCase());
  return tags.some((tag) => tag === "readonlyhint" || tag === "readonly")
    && !tags.some((tag) => /(create|update|delete|destructive|write)/.test(tag));
}
