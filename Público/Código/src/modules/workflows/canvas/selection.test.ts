import { describe, expect, test } from "bun:test";
import { openWorkflowFence } from "../document/fence";
import { selectedWorkflowNodeId, selectWorkflowNode } from "./selection";
import type { CanvasSurface } from "./native";
import type { Yaml } from "../document/rewrite";

/** Parser mínimo: devuelve solo el `id` del bloque del nodo. */
const yaml: Yaml = {
  parse: (source: string) => {
    const id = /^id:\s*(.+)$/m.exec(source);
    if (/^roto$/m.test(source)) throw new Error("yaml inválido");
    return id ? { id: id[1].trim() } : {};
  },
  stringify: () => "",
};

const card = (text: string) => ({ getData: () => ({ id: "card-1", type: "text", text }) });
const nodeText = (id: string) => openWorkflowFence("type: tool", `id: ${id}`);

describe("selectedWorkflowNodeId", () => {
  test("devuelve el nodo de la única tarjeta seleccionada", () => {
    expect(selectedWorkflowNodeId([card(nodeText("consulta"))], yaml)).toBe("consulta");
  });

  test("sin selección o con varias tarjetas no hay nodo", () => {
    expect(selectedWorkflowNodeId([], yaml)).toBeUndefined();
    expect(selectedWorkflowNodeId([card(nodeText("a")), card(nodeText("b"))], yaml)).toBeUndefined();
  });

  test("una tarjeta sin bloque de nodo no cuenta", () => {
    expect(selectedWorkflowNodeId([card("Solo texto")], yaml)).toBeUndefined();
  });

  test("un nodo sin id o con YAML roto no rompe el Canvas", () => {
    expect(selectedWorkflowNodeId([card(openWorkflowFence("type: tool"))], yaml)).toBeUndefined();
    expect(selectedWorkflowNodeId([card(openWorkflowFence("roto"))], yaml)).toBeUndefined();
  });

  test("ignora elementos que no son nodos del Canvas", () => {
    expect(selectedWorkflowNodeId([{}], yaml)).toBeUndefined();
    expect(selectedWorkflowNodeId([{ getData: () => ({ id: "x" }) }], yaml)).toBeUndefined();
  });
});

function surfaceWith(nodes: Map<string, unknown>, picked: (node: unknown) => void): CanvasSurface {
  return {
    path: "Público/Lógica/GitHub/Flujo.workflow",
    view: undefined as never,
    canvas: { nodes, selectOnly: picked },
  } as unknown as CanvasSurface;
}

describe("selectWorkflowNode", () => {
  test("elige la tarjeta del nodo pedido", () => {
    const node = card(nodeText("consulta"));
    let picked: unknown;
    const surface = surfaceWith(new Map([["card-1", node]]), (value) => { picked = value; });
    expect(selectWorkflowNode(surface, "consulta", yaml)).toBe(true);
    expect(picked).toBe(node);
  });

  test("sin ese nodo no toca la selección", () => {
    let calls = 0;
    const surface = surfaceWith(new Map([["card-1", card(nodeText("a"))]]), () => { calls += 1; });
    expect(selectWorkflowNode(surface, "otro", yaml)).toBe(false);
    expect(calls).toBe(0);
  });
});
