import { describe, expect, test } from "bun:test";
import { isWorkflowReadTool } from "./read-tools";

describe("isWorkflowReadTool", () => {
  test("acepta una tool marcada como solo lectura", () => {
    expect(isWorkflowReadTool({ tags: ["readOnlyHint"] })).toBe(true);
    expect(isWorkflowReadTool({ tags: ["readonly"] })).toBe(true);
  });

  test("descarta tools con etiquetas de escritura", () => {
    expect(isWorkflowReadTool({ tags: ["readOnlyHint", "write"] })).toBe(false);
    expect(isWorkflowReadTool({ tags: ["readonly", "destructive"] })).toBe(false);
    expect(isWorkflowReadTool({ tags: ["readonly", "create"] })).toBe(false);
  });

  test("descarta tools sin marca de lectura o sin tags", () => {
    expect(isWorkflowReadTool({ tags: [] })).toBe(false);
    expect(isWorkflowReadTool({ tags: ["github"] })).toBe(false);
    expect(isWorkflowReadTool({ tags: undefined })).toBe(false);
  });

  test("no distingue mayúsculas en las etiquetas", () => {
    expect(isWorkflowReadTool({ tags: ["ReadOnly"] })).toBe(true);
    expect(isWorkflowReadTool({ tags: ["READONLY", "UPDATE"] })).toBe(false);
  });
});
