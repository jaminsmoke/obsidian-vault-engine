import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../core/i18n";
import type { WorkflowGraph } from "../../kismet/document/graph";
import type { WorkflowNode } from "../../kismet/nodes/types";
import { createPureEvaluator, type PureCompute } from "./pure";

/** Mensaje con el que falla la promesa (las aserciones `rejects` no pasan el lint). */
async function failure(promise: Promise<unknown>): Promise<string> {
  try {
    await promise;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  throw new Error("se esperaba un error");
}

const node = (id: string): WorkflowNode => ({ type: "return", id, name: id, label: id.toUpperCase() });

function graphOf(...ids: string[]): WorkflowGraph {
  return { nodes: new Map(ids.map((id) => [id, node(id)])), outgoing: new Map(), data: [], variables: {} };
}

describe("evaluación a demanda de nodos puros (P256)", () => {
  test("cachea por ejecución los nodos cacheables y marca cada evaluación", async () => {
    let computed = 0;
    const evaluated: string[] = [];
    const pure = createPureEvaluator({
      graph: graphOf("a"),
      compute: () => ({ value: ++computed }),
      input: () => Promise.resolve(undefined),
      evaluated: (id) => { evaluated.push(id); },
      cacheable: () => true,
    });
    expect(await pure.read("a", "value", "x")).toBe(1);
    expect(await pure.read("a", "value", "y")).toBe(1);
    expect(computed).toBe(1);
    expect(evaluated).toEqual(["a"]);
  });

  test("los nodos no cacheables se recalculan en cada lectura", async () => {
    let computed = 0;
    const pure = createPureEvaluator({
      graph: graphOf("a"),
      compute: () => ({ value: ++computed }),
      input: () => Promise.resolve(undefined),
      evaluated: () => undefined,
      cacheable: () => false,
    });
    await pure.read("a", "value", "x");
    expect(await pure.read("a", "value", "x")).toBe(2);
  });

  test("resuelve sus entradas a demanda, encadenando nodos puros", async () => {
    const graph = graphOf("a", "b");
    const compute: PureCompute = async (current, read) => current.id === "a"
      ? { value: 2 }
      : { value: (await read("left") as number) * 10 };
    const pure = createPureEvaluator({
      graph, compute, evaluated: () => undefined, cacheable: () => true,
      input: (id, pin) => (id === "b" && pin === "left" ? pure.read("a", "value", "b") : Promise.resolve(undefined)),
    });
    expect(await pure.read("b", "value", "consumidor")).toBe(20);
  });

  test("detecta bucles y atribuye el error al nodo puro de origen", async () => {
    const graph = graphOf("a", "b");
    const pure = createPureEvaluator({
      graph, evaluated: () => undefined, cacheable: () => true,
      compute: async (_current, read) => ({ value: await read("in") }),
      input: (id) => pure.read(id === "a" ? "b" : "a", "value", id),
    });
    setLocaleOverride("es");
    try {
      expect(await failure(pure.read("a", "value", "fin"))).toContain("Nodo puro B: Los nodos puros que alimentan b forman un bucle.");
    } finally {
      setLocaleOverride(null);
    }
    const failing = createPureEvaluator({
      graph, evaluated: () => undefined, input: () => Promise.resolve(undefined),
      compute: () => { throw new Error("boom"); },
    });
    setLocaleOverride("en");
    try {
      expect(await failure(failing.read("a", "value", "fin"))).toContain("Pure node A: boom");
      expect(await failure(failing.read("zzz", "value", "fin"))).toContain("zzz");
    } finally {
      setLocaleOverride(null);
    }
  });
});
