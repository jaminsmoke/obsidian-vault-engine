import { describe, expect, test } from "bun:test";
import type { WorkflowGraph } from "../../kismet/document/graph";
import { parseWorkflowNode } from "../../kismet/nodes/parse";
import type { WorkflowNode } from "../../kismet/nodes/types";
import { runWorkflow } from "./run";

function graph(): WorkflowGraph {
  const event = parseWorkflowNode({ type: "event", id: "inicio", event: "manual" });
  const notice = parseWorkflowNode({ type: "notice", id: "aviso", message: "Hecho" });
  const nodes = new Map<string, WorkflowNode>([[event.id, event], [notice.id, notice]]);
  return {
    nodes,
    outgoing: new Map([[event.id, [{ from: event.id, to: notice.id, port: "next" as const }]]]),
    data: [],
    variables: {},
  };
}

describe("ejecución de Notice (P267)", () => {
  test("muestra el aviso y deja el texto en el resultado", async () => {
    const shown: string[] = [];
    const results = await runWorkflow(graph(), "inicio", {
      execute: () => Promise.resolve(undefined),
      update: () => undefined,
      notice: (text) => shown.push(text),
    });
    expect(shown).toEqual(["Hecho"]);
    expect(results.size).toBe(0);
  });

  test("sin callback no rompe la ejecución", async () => {
    const states: string[] = [];
    await runWorkflow(graph(), "inicio", {
      execute: () => Promise.resolve(undefined),
      update: (id, state) => states.push(`${id}:${state.status}`),
    });
    expect(states).toContain("aviso:done");
  });
});
