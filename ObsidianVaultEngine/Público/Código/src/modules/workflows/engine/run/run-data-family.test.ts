import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../core/i18n";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { dataPins, isCacheablePure, isPureNode } from "../../kismet/nodes/node-pins";
import { canConnectPins } from "../../kismet/nodes/pin-compat";
import { parseDataNode } from "../../kismet/nodes/families/data/parse";
import { dataOpList, dataSpec, type DataOp } from "../../kismet/nodes/families/data/ops";
import { openWorkflowFence } from "../../shared/fence";
import { runWorkflow, type WorkflowNodeState } from "./run";

type Edge = { fromNode: string; toNode: string; label?: string; fromPin?: string; toPin?: string };

const card = (id: string, lines: string[]) => ({ id: `canvas-${id}`, type: "text", text: openWorkflowFence(`id: ${id}`, ...lines) });
const flow = (from: string, to: string): Edge => ({ fromNode: `canvas-${from}`, toNode: `canvas-${to}` });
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
  const calls: Array<{ tool: string; args: Record<string, unknown> }> = [];
  let evaluations = 0;
  return {
    states, calls, evaluations: () => evaluations,
    runtime: {
      execute: (node: { tool: string }, args: Record<string, unknown>) => {
        calls.push({ tool: node.tool, args });
        return Promise.resolve(responses[node.tool] ?? args);
      },
      update: (id: string, state: WorkflowNodeState) => {
        if (state.status === "done" && id.startsWith("d")) evaluations += 1;
        states.set(id, state);
      },
      now: () => Date.parse("2026-06-15T12:00:00Z"),
    },
  };
}

/** YAML mínimo válido de una operación (sus ajustes obligatorios). */
function minimal(op: DataOp): Record<string, unknown> {
  const yaml: Record<string, unknown> = { op };
  const required = dataSpec(op).required ?? [];
  if (required.includes("fields")) yaml.fields = "a, b";
  if (required.includes("path")) yaml.path = "a";
  if (required.includes("template")) yaml.template = "{a}";
  return yaml;
}

describe("familia Datos en el motor (P258)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("todas las operaciones son puras: sin pines de flujo y con pines de datos", () => {
    for (const op of dataOpList) {
      const yaml = minimal(op);
      const node = parseDataNode(yaml, "n", undefined);
      expect(isPureNode(node)).toBe(true);
      const pins = dataPins(node);
      expect(pins.some((pin) => pin.direction === "output")).toBe(true);
      expect(pins.every((pin) => pin.port === undefined && !pin.key.startsWith("data-"))).toBe(true);
    }
  });

  test("Break Object/Get Field dan campos tipados que respetan la matriz de compatibilidad", () => {
    const pins = dataPins(parseDataNode({ op: "break-object", fields: "titulo: String, n: Number" }, "n", undefined));
    const titulo = pins.find((pin) => pin.key === "titulo");
    const n = pins.find((pin) => pin.key === "n");
    expect(titulo?.type.name).toBe("String");
    expect(n?.type.name).toBe("Number");
    const not = dataPins(parseDataNode({ op: "not" }, "x", undefined)).find((pin) => pin.direction === "input");
    const keys = dataPins(parseDataNode({ op: "keys" }, "k", undefined)).find((pin) => pin.direction === "output");
    const toString = dataPins(parseDataNode({ op: "to-string" }, "s", undefined)).find((pin) => pin.direction === "input");
    if (!n || !not || !keys || !toString) throw new Error("faltan pines");
    expect(canConnectPins(n.type, not.type)).toBe(false);
    expect(canConnectPins(keys.type, not.type)).toBe(false);
    expect(canConnectPins(keys.type, toString.type)).toBe(true);
    const getField = dataPins(parseDataNode({ op: "get-field", path: "a", element: "Date" }, "g", undefined));
    expect(getField.find((pin) => pin.direction === "output")?.type.name).toBe("Date");
  });

  test("se evalúan a demanda, encadenados, y se cachean dentro de la ejecución", async () => {
    const graph = readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual", "value: '{\"n\": 4, \"titulo\": \"hola\"}'"]),
      card("d-json", ["type: data", "op: parse-json"]),
      card("d-campo", ["type: data", "op: get-field", "path: n", "element: Number"]),
      card("d-mayor", ["type: data", "op: compare", "cmp: gt", "values: { b: 3 }"]),
      card("a", ["type: tool", "tool: A", "args: { v: '{{item}}' }"]),
      card("b", ["type: tool", "tool: B", "args: { v: '{{item}}' }"]),
    ], edges: [
      flow("inicio", "a"), flow("a", "b"),
      data("inicio", "data-next", "d-json", "text"),
      data("d-json", "value", "d-campo", "object"),
      data("d-campo", "value", "d-mayor", "a"),
      data("d-mayor", "result", "a", "data-in"),
      data("d-mayor", "result", "b", "data-in"),
    ] }, Bun.YAML.parse);
    const run = harness();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.calls).toEqual([{ tool: "A", args: { v: true } }, { tool: "B", args: { v: true } }]);
    expect(run.evaluations()).toBe(3);
    expect(run.states.get("d-json")).toMatchObject({ status: "done" });
  });

  test("Parse JSON falla con un error claro atribuido al nodo", async () => {
    const graph = readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual", "value: '{roto'"]),
      card("d-json", ["type: data", "op: parse-json", "label: Leer JSON"]),
      card("a", ["type: tool", "tool: A", "args: { v: '{{item}}' }"]),
    ], edges: [flow("inicio", "a"), data("inicio", "data-next", "d-json", "text"), data("d-json", "value", "a", "data-in")] }, Bun.YAML.parse);
    const message = await failure(runWorkflow(graph, "inicio", harness().runtime));
    expect(message).toContain("Leer JSON");
    expect(message).toContain("JSON");
  });

  test("Older Than usa el reloj de la ejecución y Make Object arma objetos", async () => {
    const graph = readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("d-viejo", ["type: data", "op: older-than", "values: { date: '2026-05-01', days: 30 }"]),
      card("d-obj", ["type: data", "op: make-object", "fields: 'viejo: Boolean, nombre: String'", "values: { nombre: nota }"]),
      card("a", ["type: tool", "tool: A", "args: { v: '{{item}}' }"]),
    ], edges: [
      flow("inicio", "a"),
      data("d-viejo", "result", "d-obj", "viejo"),
      data("d-obj", "result", "a", "data-in"),
    ] }, Bun.YAML.parse);
    const run = harness();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.calls).toEqual([{ tool: "A", args: { v: { viejo: true, nombre: "nota" } } }]);
  });

  test("el cable de datos a un pin desconocido de un nodo de Datos se rechaza al leer", () => {
    expect(() => readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("d", ["type: data", "op: not"]),
    ], edges: [data("inicio", "data-next", "d", "zzz")] }, Bun.YAML.parse)).toThrow();
  });

  test("solo Now no se cachea", () => {
    for (const op of dataOpList) {
      const yaml = minimal(op);
      expect(isCacheablePure(parseDataNode(yaml, "n", undefined))).toBe(op !== "now");
    }
  });
});

describe("familia Datos en el motor (P259)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("Now se recalcula en cada lectura; el resto se cachea", async () => {
    let clock = Date.parse("2026-06-15T12:00:00Z");
    const graph = readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("d-ahora", ["type: data", "op: now"]),
      card("a", ["type: tool", "tool: A", "args: { v: '{{item}}' }"]),
      card("b", ["type: tool", "tool: B", "args: { v: '{{item}}' }"]),
    ], edges: [flow("inicio", "a"), flow("a", "b"), data("d-ahora", "result", "a", "data-in"), data("d-ahora", "result", "b", "data-in")] }, Bun.YAML.parse);
    const run = harness();
    await runWorkflow(graph, "inicio", { ...run.runtime, now: () => (clock += 60_000) });
    const [first, second] = run.calls.map((call) => call.args.v as string);
    expect(first).toMatch(/^2026-06-15T12:\d\d:00\.000Z$/);
    expect(second).toMatch(/^2026-06-15T12:\d\d:00\.000Z$/);
    expect(first).not.toBe(second);
  });

  test("Divide entre cero falla con un error claro", async () => {
    const graph = readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("d-div", ["type: data", "op: divide", "values: { a: 1, b: 0 }"]),
      card("a", ["type: tool", "tool: A", "args: { v: '{{item}}' }"]),
    ], edges: [flow("inicio", "a"), data("d-div", "result", "a", "data-in")] }, Bun.YAML.parse);
    expect(await failure(runWorkflow(graph, "inicio", harness().runtime))).toContain("No se puede dividir entre cero.");
  });

  test("Print y Return con datos circulares no rompen la ejecución y Return conserva el dato", async () => {
    const loop: Record<string, unknown> = { name: "a" };
    loop.self = loop;
    const graph = readWorkflowGraph({ nodes: [
      card("inicio", ["type: event", "event: manual"]),
      card("t", ["type: tool", "tool: T"]),
      card("ver", ["type: print"]),
      card("fin", ["type: return", "name: salida"]),
    ], edges: [flow("inicio", "t"), flow("t", "ver"), flow("t", "fin")] }, Bun.YAML.parse);
    const run = harness({ T: loop });
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(results.get("salida")?.data).toBe(loop);
    expect(run.states.get("ver")).toMatchObject({ status: "done" });
  });
});
