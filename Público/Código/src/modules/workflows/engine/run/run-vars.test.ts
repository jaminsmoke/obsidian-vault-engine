import { expect, test } from "bun:test";
import { openWorkflowFence } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { runWorkflow, type WorkflowNodeState } from "./run";

type Edge = { fromNode: string; toNode: string; label?: string };

function card(id: string, lines: string[]) {
  return { id: `canvas-${id}`, type: "text", text: openWorkflowFence(`id: ${id}`, ...lines) };
}

function edge(from: string, to: string, label?: string): Edge {
  return { fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label };
}

function read(nodes: ReturnType<typeof card>[], edges: Edge[]) {
  return readWorkflowGraph({ nodes, edges }, Bun.YAML.parse);
}

function records() {
  const states = new Map<string, WorkflowNodeState>();
  return { states, update: (id: string, state: WorkflowNodeState) => { states.set(id, state); } };
}

const vars = [
  "vars:",
  "  limite:",
  "    type: number",
  "    default: 10",
  "  etiqueta:",
  "    type: text",
  "    default: hola",
];

test("un nodo set publica una variable que otro nodo lee con vars", async () => {
  const graph = read([
    card("inicio", ["type: event", "id: inicio", "event: manual", ...vars]),
    card("guardar", ["type: set", "id: guardar", "name: limite", "value: 25"]),
    card("consulta", [
      "type: tool", "id: consulta", "tool: EXAMPLE_LIST",
      "args:", '  limite: "{{vars.limite}}"', '  etiqueta: "{{vars.etiqueta}}"',
    ]),
    card("salida", ["type: return", "id: salida", "name: datos"]),
  ], [edge("inicio", "guardar"), edge("guardar", "consulta"), edge("consulta", "salida")]);
  const state = records();
  const calls: Record<string, unknown>[] = [];
  await runWorkflow(graph, "inicio", {
    update: state.update,
    execute: (_node, args) => {
      calls.push(args);
      return Promise.resolve(args);
    },
  });
  expect(calls).toEqual([{ limite: 25, etiqueta: "hola" }]);
  const done = state.states.get("guardar");
  if (done?.status !== "done") throw new Error("Se esperaba el nodo set completado.");
  expect(done.trace?.vars).toEqual({ limite: 25, etiqueta: "hola" });
});

test("una variable no declarada falla antes de llamar a Composio", async () => {
  const graph = read([
    card("inicio", ["type: event", "id: inicio", "event: manual", ...vars]),
    card("guardar", ["type: set", "id: guardar", "name: otra", "value: 1"]),
    card("consulta", ["type: tool", "id: consulta", "tool: EXAMPLE_LIST"]),
  ], [edge("inicio", "guardar"), edge("guardar", "consulta")]);
  const state = records();
  let calls = 0;
  const failure = await runWorkflow(graph, "inicio", {
    update: state.update,
    execute: () => { calls += 1; return Promise.resolve({}); },
  }).then(() => undefined, (error: unknown) => error);
  if (!(failure instanceof Error)) throw new Error("Se esperaba un error.");
  expect(failure.message).toContain("otra");
  expect(calls).toBe(0);
});

test("leer una variable sin valor falla antes de llamar a Composio", async () => {
  const graph = read([
    card("inicio", ["type: event", "id: inicio", "event: manual", "vars:", "  pendiente:", "    type: number"]),
    card("consulta", ["type: tool", "id: consulta", "tool: EXAMPLE_LIST", "args:", '  valor: "{{vars.pendiente}}"']),
  ], [edge("inicio", "consulta")]);
  const state = records();
  let calls = 0;
  const failure = await runWorkflow(graph, "inicio", {
    update: state.update,
    execute: () => { calls += 1; return Promise.resolve({}); },
  }).then(() => undefined, (error: unknown) => error);
  if (!(failure instanceof Error)) throw new Error("Se esperaba un error.");
  expect(failure.message).toContain("pendiente");
  expect(calls).toBe(0);
});

test("las variables no se mezclan entre ejecuciones", async () => {
  const graph = read([
    card("inicio", [
      "type: event", "id: inicio", "event: manual",
      "inputs:", "  origen:", "    type: number",
      "vars:", "  valor:", "    type: number",
    ]),
    card("guardar", ["type: set", "id: guardar", "name: valor", "value: \"{{input.origen}}\""]),
    card("consulta", ["type: tool", "id: consulta", "tool: EXAMPLE_LIST", "args:", '  valor: "{{vars.valor}}"']),
  ], [edge("inicio", "guardar"), edge("guardar", "consulta")]);
  const calls: Record<string, unknown>[] = [];
  const execute = (_node: unknown, args: Record<string, unknown>) => {
    calls.push(args);
    return Promise.resolve(args);
  };
  await runWorkflow(graph, "inicio", { update: () => undefined, execute }, { origen: 1 });
  await runWorkflow(graph, "inicio", { update: () => undefined, execute }, { origen: 2 });
  expect(calls).toEqual([{ valor: 1 }, { valor: 2 }]);
});
