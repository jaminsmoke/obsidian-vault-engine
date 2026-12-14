import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { readWorkflowGraph } from "../../../document/graph";
import { dataPins, isPureNode } from "../../node-pins";
import { parseWorkflowNode } from "../../parse";
import { WORKFLOW_FENCE_LANG } from "../../../../shared/fence";
import { runWorkflow, type WorkflowNodeState } from "../../../../engine/run/run";
import type { SharedAccess } from "../../../../engine/shared-variables";

const es = (body: () => void) => () => withLocale("es", body);

type Edge = { fromNode: string; toNode: string; fromPin?: string; toPin?: string };

function card(id: string, lines: string[]) {
  return {
    id: `canvas-${id}`,
    type: "text",
    text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n"),
  };
}

function graphOf(nodes: ReturnType<typeof card>[], edges: Edge[]) {
  return readWorkflowGraph({ nodes, edges }, Bun.YAML.parse);
}

function memoryShared(initial: Record<string, unknown> = {}, allowWrite = true): SharedAccess & { values: Record<string, unknown> } {
  const values = { ...initial };
  return {
    values,
    read: (name) => Promise.resolve(values[name]),
    write: (name, value) => {
      if (!allowWrite) return Promise.reject(new Error("escritura desactivada"));
      values[name] = value;
      return Promise.resolve();
    },
  };
}

function run(graph: ReturnType<typeof graphOf>, shared: SharedAccess) {
  const states = new Map<string, WorkflowNodeState>();
  const avisos: string[] = [];
  const update = (id: string, state: WorkflowNodeState) => { states.set(id, state); };
  const execute = () => Promise.resolve({});
  const notice = (text: string) => { avisos.push(text); };
  return { states, avisos, done: runWorkflow(graph, "inicio", { update, execute, shared, notice }) };
}

/** Error del primer nodo que falla; el motor corta la ejecución. */
async function fallo(tarea: Promise<unknown>): Promise<string> {
  try {
    await tarea;
  } catch (error) {
    return (error as Error).message;
  }
  return "";
}

describe("variables compartidas en los nodos (P271)", () => {
  test("`set` y `get` aceptan la marca shared y el nombre con punto", () => {
    expect(parseWorkflowNode({ type: "set", id: "guarda", name: "equipo.repo", shared: true, value: "x" }))
      .toMatchObject({ type: "set", name: "equipo.repo", shared: true, value: "x" });
    expect(parseWorkflowNode({ type: "get", id: "lee", name: "equipo.repo", shared: true }))
      .toMatchObject({ type: "get", shared: true });
  });

  test("sin shared el nombre con punto no vale y el tipo es el declarado", es(() => {
    expect(() => parseWorkflowNode({ type: "get", id: "lee", name: "equipo.repo" })).toThrow(/nombre/i);
    const ajeno = parseWorkflowNode({ type: "get", id: "lee", name: "equipo.repo", shared: true });
    expect(dataPins(ajeno)[0]?.type).toMatchObject({ name: "Any" });
    expect(isPureNode(ajeno)).toBe(true);
  }));

  test("`set` compartido toma `Any` en su entrada", () => {
    const node = parseWorkflowNode({ type: "set", id: "guarda", name: "equipo.repo", shared: true });
    expect(dataPins(node).find((pin) => pin.key === "value")).toMatchObject({ type: { name: "Any" } });
  });

  test("guarda en el archivo de la zona", async () => {
    const shared = memoryShared();
    const graph = graphOf([
      card("inicio", ["type: start", "value: hola"]),
      card("guarda", ["type: set", "name: equipo.saludo", "shared: true", "value: hola"]),
    ], [{ fromNode: "canvas-inicio", toNode: "canvas-guarda" }]);
    await run(graph, shared).done;
    expect(shared.values["equipo.saludo"]).toBe("hola");
  });

  test("lee una variable guardada y la lleva por cable", async () => {
    const shared = memoryShared({ "equipo.saludo": "hola" });
    const graph = graphOf([
      card("inicio", ["type: start", "value: uno"]),
      card("lee", ["type: get", "name: equipo.saludo", "shared: true"]),
      card("fin", ["type: notice"]),
    ], [{ fromNode: "canvas-inicio", toNode: "canvas-fin" },
      { fromNode: "canvas-lee", fromPin: "value", toNode: "canvas-fin", toPin: "message" }]);
    const { avisos, done } = run(graph, shared);
    await done;
    expect(avisos).toEqual(["hola"]);
  });

  test("sin permiso de escritura, el nodo falla y no toca el archivo", async () => {
    const shared = memoryShared({}, false);
    const graph = graphOf([
      card("inicio", ["type: start", "value: uno"]),
      card("guarda", ["type: set", "name: total", "shared: true", "value: uno"]),
    ], [{ fromNode: "canvas-inicio", toNode: "canvas-guarda" }]);
    const { states, done } = run(graph, shared);
    expect(await fallo(done)).toContain("escritura");
    expect(states.get("guarda")?.status).toBe("error");
    expect(shared.values).toEqual({});
  });

  test("leer una variable que no existe avisa", async () => {
    const graph = graphOf([
      card("inicio", ["type: start", "value: uno"]),
      card("lee", ["type: get", "name: falta", "shared: true"]),
      card("fin", ["type: notice"]),
    ], [{ fromNode: "canvas-inicio", toNode: "canvas-fin" },
      { fromNode: "canvas-lee", fromPin: "value", toNode: "canvas-fin", toPin: "message" }]);
    const { avisos, done } = run(graph, memoryShared());
    expect(await fallo(done)).toContain("falta");
    expect(avisos).toEqual([]);
  });
});
