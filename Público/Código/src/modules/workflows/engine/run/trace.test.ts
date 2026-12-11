import { describe, expect, test } from "bun:test";
import { openWorkflowFence } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { runWorkflow, type WorkflowNodeState, type WorkflowResult } from "./run";
import {
  maxNestedNodes, NestedCallError, preview, trimNestedNodes, type NestedTrace,
} from "./trace";

type Edge = { fromNode: string; toNode: string; label?: string };

function card(id: string, lines: string[]) {
  return { id: `canvas-${id}`, type: "text", text: openWorkflowFence(`id: ${id}`, ...lines) };
}

function edge(from: string, to: string, label?: string): Edge {
  return { fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label };
}

function read(nodes: ReturnType<typeof card>[], edges: Edge[] = []) {
  return readWorkflowGraph({ nodes, edges }, Bun.YAML.parse);
}

function records() {
  const states = new Map<string, WorkflowNodeState>();
  return { states, update: (id: string, state: WorkflowNodeState) => { states.set(id, state); } };
}

describe("traza de la ejecución", () => {
  test("la vista previa recorta listas y oculta credenciales", () => {
    const shown = preview({
      list: Array.from({ length: 30 }, (_, index) => index),
      nested: { token: "secreto", Authorization: "Bearer x", ok: 1 },
      "x-api-key": "clave",
      deep: { a: { b: { c: { d: { e: 1 } } } } },
    });
    const value = shown.value as Record<string, unknown>;
    expect(value.list).toHaveLength(20);
    expect(shown.truncated).toBe(true);
    const nested = value.nested as Record<string, unknown>;
    expect(nested.token).toBe("••••");
    expect(nested.Authorization).toBe("••••");
    expect(nested.ok).toBe(1);
    expect(value["x-api-key"]).toBe("••••");
  });

  test("un objeto enorme se entrega como texto recortado", () => {
    const wide = Object.fromEntries(Array.from({ length: 40 }, (_, index) => [`k${index}`, "x".repeat(300)]));
    const shown = preview(wide);
    expect(typeof shown.value).toBe("string");
    expect((shown.value as string).length).toBeLessThan(4100);
    expect(shown.truncated).toBe(true);
  });

  test("cada nodo guarda su entrada, sus salidas y su tiempo", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [{id: 1}, {id: 2}]"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST"]),
      card("salida", ["type: return", "name: datos"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const state = records();
    await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.resolve([{ id: 1 }, { id: 2 }]),
      now: () => 5000,
    });
    const done = state.states.get("consulta");
    if (done?.status !== "done") throw new Error("Se esperaba un nodo completado.");
    expect(done.trace?.input).toEqual([{ id: 1 }, { id: 2 }]);
    expect(done.trace?.outputs[0]).toMatchObject({ port: "next", size: 2 });
    expect(done.trace?.ms).toBe(0);
    expect(done.trace?.truncated).toBe(false);
  });

  test("un tool guarda sus argumentos resueltos y oculta credenciales", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [{id: 1}, {id: 2}]"]),
      card("recorrer", ["type: for"]),
      card("consulta", [
        "type: tool", "tool: EXAMPLE_LIST",
        "args:", '  id: "{{item.id}}"', '  api_key: "secreta"',
      ]),
      card("salida", ["type: return", "name: datos"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "consulta"), edge("consulta", "salida")]);
    const state = records();
    await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: (_node, args) => Promise.resolve(args),
      now: () => 5000,
    });
    const done = state.states.get("consulta");
    if (done?.status !== "done") throw new Error("Se esperaba un nodo completado.");
    expect(done.trace?.args).toEqual([
      { id: 1, api_key: "••••" },
      { id: 2, api_key: "••••" },
    ]);
  });

  test("recorta los nodos de una traza anidada y conserva el total", () => {
    const nodes = Array.from({ length: maxNestedNodes + 5 }, (_, index) => index);
    expect(trimNestedNodes(nodes)).toEqual({
      nodes: nodes.slice(0, maxNestedNodes),
      totalNodes: maxNestedNodes + 5,
    });
    expect(trimNestedNodes([1, 2])).toEqual({ nodes: [1, 2] });
  });

  test("la tarjeta de un flujo llamado recibe su traza", async () => {
    const graph = read([
      card("inicio", ["type: start"]),
      card("llamar", ["type: call", "workflow: b.uno", "output: datos"]),
      card("salida", ["type: return", "name: final"]),
    ], [edge("inicio", "llamar"), edge("llamar", "salida")]);
    const trace: NestedTrace = {
      workflow: "b.uno",
      params: { api_key: "secreta" },
      nodes: [{
        id: "consulta", type: "tool",
        trace: { input: [], outputs: [{ port: "next", size: 1, preview: [1] }], ms: 2, truncated: false },
      }],
    };
    const results = new Map<string, WorkflowResult>([[
      "datos", { node: { type: "return", id: "salida", name: "datos" }, data: [1] },
    ]]);
    const state = records();
    await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      call: () => Promise.resolve({ results, trace }),
    });
    const done = state.states.get("llamar");
    if (done?.status !== "done") throw new Error("Se esperaba una llamada completada.");
    expect(done.trace?.nested?.[0]?.workflow).toBe("b.uno");
    expect(done.trace?.nested?.[0]?.nodes[0]?.id).toBe("consulta");
    expect(done.trace?.outputs[0]).toMatchObject({ port: "next", size: 1 });
  });

  test("un subflujo con error deja su traza en la llamada", async () => {
    const graph = read([
      card("inicio", ["type: start"]),
      card("llamar", ["type: call", "label: contar", "workflow: b.uno", "output: datos"]),
    ], [edge("inicio", "llamar")]);
    const trace: NestedTrace = {
      workflow: "b.uno",
      params: {},
      error: "consulta: sin permiso",
      nodes: [{ id: "consulta", type: "tool", error: "sin permiso" }],
    };
    const state = records();
    const failure = await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      call: () => Promise.reject(new NestedCallError("consulta: sin permiso", trace)),
    }).then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error anidado.");
    expect(failure.message).toBe("contar › consulta: sin permiso");
    const failed = state.states.get("llamar");
    if (failed?.status !== "error") throw new Error("Se esperaba una llamada fallida.");
    expect(failed.trace?.nested?.[0]?.error).toBe("consulta: sin permiso");
    expect(failed.trace?.nested?.[0]?.nodes[0]?.error).toBe("sin permiso");
  });
});
