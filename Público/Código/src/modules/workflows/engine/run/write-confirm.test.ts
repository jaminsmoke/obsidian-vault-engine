import { describe, expect, test } from "bun:test";
import type { WorkflowGraph } from "../../kismet/document/graph";
import type { WorkflowNode } from "../../kismet/nodes/types";
import { graphNeedsWriteConfirm } from "./write-confirm";

function graphWithTools(...slugs: string[]): WorkflowGraph {
  const nodes = new Map<string, WorkflowNode>();
  for (const [index, slug] of slugs.entries()) {
    nodes.set(`t${index}`, { type: "tool", id: `t${index}`, tool: slug, args: {} });
  }
  return { nodes, outgoing: new Map(), data: [], variables: {} };
}

describe("write-confirm (P118)", () => {
  test("detecta tools de escritura del catálogo", () => {
    const tools = [
      { slug: "READ", tags: ["readonly"] },
      { slug: "WRITE", tags: ["createHint"] },
    ];
    expect(graphNeedsWriteConfirm(graphWithTools("READ"), tools)).toBe(false);
    expect(graphNeedsWriteConfirm(graphWithTools("WRITE"), tools)).toBe(true);
    expect(graphNeedsWriteConfirm(graphWithTools("UNKNOWN"), tools)).toBe(false);
  });
});
