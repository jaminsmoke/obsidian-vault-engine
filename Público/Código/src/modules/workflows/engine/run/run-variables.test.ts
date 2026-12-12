import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { runWorkflow, type WorkflowNodeState } from "./run";

type Edge = { fromNode: string; toNode: string; label?: string; fromPin?: string; toPin?: string };

const card = (id: string, lines: string[]) => ({ id: `canvas-${id}`, type: "text", text: openWorkflowFence(`id: ${id}`, ...lines) });
const flow = (from: string, to: string, label?: string): Edge => ({ fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label });
const data = (from: string, fromPin: string, to: string, toPin: string): Edge => ({
  fromNode: `canvas-${from}`, toNode: `canvas-${to}`, fromPin, toPin,
});

async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

function harness(responses: Record<string, unknown> = {}) {
  const states = new Map<string, WorkflowNodeState>();
  const calls: Array<Record<string, unknown>> = [];
  return {
    states, calls,
    runtime: {
      execute: (node: { tool: string }, args: Record<string, unknown>) => {
        calls.push(args);
        return Promise.resolve(responses[node.tool] ?? args);
      },
      update: (id: string, state: WorkflowNodeState) => { states.set(id, state); },
    },
  };
}

const variables = { total: { type: "Number", default: 1 }, zona: { type: "Zone" }, etiqueta: { type: "String", default: "a" } };

describe("variables del workflow en el motor (P257)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("las variables del documento empiezan con su valor y se leen con {{vars.x}}", async () => {
    const graph = readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("t", ["type: tool", "tool: T", "args: { n: '{{vars.total}}', e: '{{vars.etiqueta}}' }"]),
    ], edges: [flow("inicio", "t")] }, Bun.YAML.parse);
    const run = harness();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.calls).toEqual([{ n: 1, e: "a" }]);
  });

  test("Get lee el valor actual en cada lectura (no se cachea) con su tipo", async () => {
    const graph = readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("leer", ["type: get", "name: total"]),
      card("a", ["type: tool", "tool: A", "args: { v: '{{item}}' }"]),
      card("guardar", ["type: set", "name: total", "value: 7"]),
      card("b", ["type: tool", "tool: B", "args: { v: '{{item}}' }"]),
    ], edges: [
      flow("inicio", "a"), flow("a", "guardar"), flow("guardar", "b"),
      data("leer", "value", "a", "data-in"), data("leer", "value", "b", "data-in"),
    ] }, Bun.YAML.parse);
    const run = harness();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.calls).toEqual([{ v: 1 }, { v: 7 }]);
    expect(run.states.get("leer")).toMatchObject({ status: "done" });
  });

  test("Set acepta el valor por cable y valida el tipo de la variable", async () => {
    const make = (value: string) => readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual", `value: ${value}`]),
      card("guardar", ["type: set", "name: zona"]),
      card("t", ["type: tool", "tool: T", "args: { z: '{{vars.zona}}' }"]),
    ], edges: [flow("inicio", "guardar"), flow("guardar", "t"), data("inicio", "data-next", "guardar", "value")] }, Bun.YAML.parse);
    const ok = harness();
    await runWorkflow(make("Público"), "inicio", ok.runtime);
    expect(ok.calls).toEqual([{ z: "Público" }]);
    const bad = harness();
    expect(await failure(runWorkflow(make("Público/Lógica"), "inicio", bad.runtime)))
      .toContain("El pin value esperaba un valor de tipo Zone.");
  });

  test("Set escrito valida el tipo de las variables nuevas", async () => {
    const graph = readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("guardar", ["type: set", "name: total", "value: diez"]),
    ], edges: [flow("inicio", "guardar")] }, Bun.YAML.parse);
    expect(await failure(runWorkflow(graph, "inicio", harness().runtime))).toContain("La variable total esperaba un valor de tipo Number.");
  });

  test("event.vars sigue funcionando igual (validación heredada de text/number)", async () => {
    const make = (value: string) => readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual", "vars:", "  limite:", "    type: number", "    default: 10"]),
      card("guardar", ["type: set", "name: limite", `value: ${value}`]),
      card("t", ["type: tool", "tool: T", "args: { l: '{{vars.limite}}' }"]),
    ], edges: [flow("inicio", "guardar"), flow("guardar", "t")] }, Bun.YAML.parse);
    const run = harness();
    await runWorkflow(make("25"), "inicio", run.runtime);
    expect(run.calls).toEqual([{ l: 25 }]);
    expect(await failure(runWorkflow(make("'25'"), "inicio", harness().runtime))).toContain("El parámetro `limite` debe ser un número.");
  });

  test("Get sin valor o sin declarar falla con un error claro en quien lo usa", async () => {
    const make = (name: string) => readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("leer", ["type: get", `name: ${name}`]),
      card("fin", ["type: return", "name: salida"]),
    ], edges: [flow("inicio", "fin"), data("leer", "value", "fin", "data-in")] }, Bun.YAML.parse);
    const run = harness();
    expect(await failure(runWorkflow(make("zona"), "inicio", run.runtime))).toContain("La variable zona no tiene valor");
    expect(run.states.get("fin")).toMatchObject({ status: "error" });
    expect(await failure(runWorkflow(make("nada"), "inicio", harness().runtime))).toContain("La variable nada no está declarada");
  });

  test("un Get tipado alimenta el umbral del if", async () => {
    const graph = readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual", "value: { n: 5 }"]),
      card("leer", ["type: get", "name: total"]),
      card("si", ["type: if", "path: n", "op: gt", "value: 100"]),
      card("ok", ["type: return", "name: ok"]),
    ], edges: [flow("inicio", "si"), flow("si", "ok", "Sí"), data("leer", "value", "si", "threshold")] }, Bun.YAML.parse);
    const results = await runWorkflow(graph, "inicio", harness().runtime);
    expect(results.get("ok")?.data).toEqual({ n: 5 });
  });

  test("el grafo exige valor o cable en Set y no deja meter Get en el flujo", () => {
    expect(() => readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual"]), card("guardar", ["type: set", "name: total"]),
    ], edges: [flow("inicio", "guardar")] }, Bun.YAML.parse)).toThrow("El nodo guardar necesita un valor.");
    expect(() => readWorkflowGraph({ variables, nodes: [
      card("inicio", ["type: event", "event: manual"]), card("leer", ["type: get", "name: total"]),
    ], edges: [flow("inicio", "leer")] }, Bun.YAML.parse)).toThrow("leer es un nodo puro");
  });
});
