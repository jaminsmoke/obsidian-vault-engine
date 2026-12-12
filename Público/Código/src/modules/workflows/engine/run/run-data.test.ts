import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../core/i18n";
import { WORKFLOW_FENCE_LANG } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { runWorkflow, type WorkflowNodeState } from "./run";

/** Mensaje con el que falla la promesa (las aserciones `rejects` no pasan el lint). */
async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

type Edge = { fromNode: string; toNode: string; label?: string; fromPin?: string; toPin?: string };

const card = (id: string, lines: string[]) => ({
  id: `canvas-${id}`, type: "text", text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n"),
});
const flow = (from: string, to: string, label?: string): Edge => ({ fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label });
const data = (from: string, fromPin: string, to: string, toPin: string): Edge => ({
  fromNode: `canvas-${from}`, toNode: `canvas-${to}`, fromPin, toPin,
});
const read = (nodes: ReturnType<typeof card>[], edges: Edge[]) => readWorkflowGraph({ nodes, edges }, Bun.YAML.parse);

function runtime(responses: Record<string, unknown>) {
  const states = new Map<string, WorkflowNodeState>();
  const calls: { tool: string; args: Record<string, unknown> }[] = [];
  return {
    states, calls,
    runtime: {
      execute: (node: { tool: string }, args: Record<string, unknown>) => {
        calls.push({ tool: node.tool, args });
        return Promise.resolve(responses[node.tool]);
      },
      update: (id: string, state: WorkflowNodeState) => { states.set(id, state); },
    },
  };
}

const nodes = () => [
  card("inicio", ["type: event", "event: manual", "value: semilla"]),
  card("a", ["type: tool", "tool: A", "args: { q: '{{item}}' }"]),
  card("b", ["type: tool", "tool: B", "args: { q: '{{item}}' }"]),
  card("fin", ["type: return", "name: salida"]),
];

describe("cables de datos en el motor (P256)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("sin cables explícitos, el dato implícito del flujo sigue igual", async () => {
    const graph = read(nodes(), [flow("inicio", "a"), flow("a", "b"), flow("b", "fin")]);
    const run = runtime({ A: "de-a", B: "de-b" });
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(run.calls).toEqual([{ tool: "A", args: { q: "semilla" } }, { tool: "B", args: { q: "de-a" } }]);
    expect(results.get("salida")?.data).toBe("de-b");
  });

  test("un cable a data-in sustituye al dato implícito por el de un nodo anterior", async () => {
    const graph = read(nodes(), [flow("inicio", "a"), flow("a", "b"), flow("b", "fin"), data("inicio", "data-next", "b", "data-in")]);
    const run = runtime({ A: "de-a", B: "de-b" });
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.calls[1]).toEqual({ tool: "B", args: { q: "semilla" } });
  });

  test("las listas viajan por el cable explícito como lote", async () => {
    const graph = read([
      card("inicio", ["type: event", "event: manual"]),
      card("lista", ["type: dataview", "query: LIST"]),
      card("a", ["type: tool", "tool: A", "args: {}"]),
      card("fin", ["type: return", "name: salida"]),
    ], [flow("inicio", "lista"), flow("lista", "a"), flow("a", "fin"), data("lista", "data-next", "fin", "data-in")]);
    const run = runtime({ A: "uno" });
    const results = await runWorkflow(graph, "inicio", { ...run.runtime, dataview: () => Promise.resolve([1, 2]) });
    expect(results.get("salida")?.data).toEqual([1, 2]);
    expect(run.calls).toHaveLength(2);
  });

  test("un cable al umbral del if sustituye su valor y se valida como número", async () => {
    const graph = read([
      card("inicio", ["type: event", "event: manual", "value: { n: 5 }"]),
      card("limite", ["type: tool", "tool: L", "args: {}"]),
      card("si", ["type: if", "path: n", "op: gt", "value: 100"]),
      card("ok", ["type: return", "name: ok"]),
      card("no", ["type: return", "name: no"]),
    ], [flow("inicio", "limite"), flow("limite", "si"), flow("si", "ok", "Sí"), flow("si", "no", "No"),
      data("inicio", "data-next", "si", "data-in"), data("limite", "data-next", "si", "threshold")]);
    const yes = await runWorkflow(graph, "inicio", runtime({ L: 3 }).runtime);
    expect(yes.get("ok")?.data).toEqual({ n: 5 });
    const no = await runWorkflow(graph, "inicio", runtime({ L: 9 }).runtime);
    expect(no.get("no")?.data).toEqual({ n: 5 });
    const run = runtime({ L: "tres" });
    expect(await failure(runWorkflow(graph, "inicio", run.runtime))).toContain("El pin threshold esperaba un valor de tipo Number.");
    expect(run.states.get("si")).toMatchObject({ status: "error" });
  });

  test("leer de un nodo que no se ha ejecutado en la ruta falla con un error claro", async () => {
    const graph = read([
      card("inicio", ["type: event", "event: manual", "value: 1"]),
      card("si", ["type: if", "op: exists"]),
      card("rama", ["type: tool", "tool: R", "args: {}"]),
      card("otra", ["type: return", "name: otra"]),
    ], [flow("inicio", "si"), flow("si", "rama", "No"), flow("si", "otra", "Sí"), data("rama", "data-next", "otra", "data-in")]);
    const run = runtime({ R: "r" });
    expect(await failure(runWorkflow(graph, "inicio", run.runtime))).toContain("otra lee data-in de rama, que aún no se ha ejecutado en esta ruta.");
    expect(run.states.get("rama")).toBeUndefined();
    expect(run.states.get("otra")).toMatchObject({ status: "error" });
  });
});
