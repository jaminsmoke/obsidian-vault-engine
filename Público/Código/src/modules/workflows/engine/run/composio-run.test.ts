import { describe, expect, test } from "bun:test";
import { WORKFLOW_FENCE_LANG } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { parseWorkflowNode } from "../../kismet/nodes/parse";
import { runWorkflow, type WorkflowNodeState } from "./run";

const card = (id: string, lines: string[]) => ({
  id: `canvas-${id}`, type: "text", text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n"),
});

describe("acción de Composio con pines y cuenta (P264)", () => {
  test("el cable manda sobre args y la salida marca éxito", async () => {
    const graph = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("texto", ["type: data", "op: to-string", "values:", "  value: cable"]),
        card("accion", ["type: tool", "tool: GITHUB_GET", "toolkit: github", "args:", "  owner: escrito"]),
        card("fin", ["type: return", "name: salida"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-accion" },
        { fromNode: "canvas-accion", toNode: "canvas-fin" },
        { fromNode: "canvas-texto", fromPin: "result", toNode: "canvas-accion", toPin: "owner" },
        { fromNode: "canvas-accion", fromPin: "success", toNode: "canvas-fin", toPin: "data-in" },
      ],
    }, Bun.YAML.parse);
    const calls: Record<string, unknown>[] = [];
    const states = new Map<string, WorkflowNodeState>();
    const results = await runWorkflow(graph, "inicio", {
      execute: (_node, args) => {
        calls.push(args);
        return Promise.resolve({ owner: args.owner });
      },
      update: (id, state) => { states.set(id, state); },
      toolSchema: () => ({ type: "object", required: ["owner"], properties: { owner: { type: "string" }, note: { type: "string" } } }),
    });
    expect(calls).toEqual([{ owner: "cable" }]);
    expect(results.get("salida")?.data).toBe(true);
    expect(states.get("accion")?.status).toBe("done");
  });

  test("sin cable se usan args, y un alias no deja el secreto en el nodo", () => {
    expect(() => parseWorkflowNode({
      id: "accion", type: "tool", tool: "GITHUB_GET", account: "ak_live_secret", args: {},
    })).toThrow(/API key|alias/);
    const node = parseWorkflowNode({
      id: "accion", type: "tool", tool: "GITHUB_GET", account: "trabajo", toolkit: "github", args: { owner: "octo" },
    });
    expect(JSON.stringify(node)).not.toContain("ak_");
    expect(node).toMatchObject({ account: "trabajo", toolkit: "github" });
  });
});
