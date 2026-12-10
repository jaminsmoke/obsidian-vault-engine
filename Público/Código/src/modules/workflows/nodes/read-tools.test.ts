import { describe, expect, test } from "bun:test";
import {
  isWorkflowReadTool,
  isWorkflowWriteTool,
  workflowSelectableTools,
} from "./read-tools";

describe("read-tools (P118)", () => {
  test("distingue lectura y escritura", () => {
    expect(isWorkflowReadTool({ tags: ["readOnlyHint"] })).toBe(true);
    expect(isWorkflowWriteTool({ tags: ["readOnlyHint"] })).toBe(false);
    expect(isWorkflowWriteTool({ tags: ["destructiveHint"] })).toBe(true);
    expect(isWorkflowReadTool({ tags: ["readonly", "destructiveHint"] })).toBe(false);
  });

  test("el selector incluye escritura solo con el ajuste", () => {
    const tools = [
      { slug: "R", tags: ["readonly"] },
      { slug: "W", tags: ["createHint"] },
      { slug: "X", tags: ["github"] },
    ];
    expect(workflowSelectableTools(tools, false).map((t) => t.slug)).toEqual(["R"]);
    expect(workflowSelectableTools(tools, true).map((t) => t.slug).sort()).toEqual(["R", "W"]);
  });
});
