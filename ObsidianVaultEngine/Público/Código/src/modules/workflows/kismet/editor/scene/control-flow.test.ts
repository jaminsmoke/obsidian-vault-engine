import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { openWorkflowFence } from "../../../shared/fence";
import { nodeLibrary } from "../../nodes/library";
import type { Renderer } from "../renderer/renderer";
import { addNode, connectData, connectFlow, disconnectFlow, inspect, type Draft } from "./document";
import { createScene } from "./scene";

const parse = Bun.YAML.parse;
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110, text: openWorkflowFence(JSON.stringify(config, null, 2)),
});

function base(edges: Record<string, unknown>[] = []) {
  return inspect({ nodes: [
    card("e", { type: "event", event: "manual", id: "inicio" }),
    card("f", { type: "for", id: "recorrer", mode: "each" }),
    card("s", { type: "switch", id: "segun", cases: ["a", "b"] }),
    card("q", { type: "sequence", id: "pasos", count: 3 }),
    card("d", { type: "delay", id: "esperar", ms: 10 }),
    card("b", { type: "break", id: "salir" }),
    card("c", { type: "continue", id: "siguiente" }),
    card("t", { type: "try", id: "intentar" }),
    card("p", { type: "print", id: "fin", format: "auto" }),
  ], edges }, parse);
}

function render(draft: Draft) {
  const renderer = { send: () => undefined, get: () => 0 } as unknown as Renderer;
  const scene = createScene(renderer);
  scene.sync(draft);
  return scene;
}

describe("familia Control en el editor (P260)", () => {
  test("cada nodo dibuja sus salidas de flujo y sus pines de dato", () => {
    const pins = [...render(base()).pins().values()];
    const of = (node: string) => pins.filter((pin) => pin.node === node).map((pin) => `${pin.key}@${pin.row}`);
    expect(of("recorrer")).toEqual(["in@0", "body@0", "completed@3", "list@1", "item@1", "index@2"]);
    expect(of("segun")).toEqual(["in@0", "case-0@0", "case-1@1", "default@2", "data-in@1", "value@2"]);
    expect(of("pasos")).toEqual(["in@0", "then-0@0", "then-1@1", "then-2@2", "data-in@1"]);
    expect(of("esperar")).toEqual(["in@0", "next@0", "data-in@1", "ms@2", "data-next@1"]);
    expect(of("salir")).toEqual(["in@0"]);
    expect(of("siguiente")).toEqual(["in@0"]);
    expect(of("intentar")).toEqual(["in@0", "try@0", "catch@1", "completed@3", "data-in@1", "error@2"]);
  });

  test("conectar guarda la clave del puerto como etiqueta y desconectar quita solo esa arista", () => {
    let draft = base();
    draft = inspect(connectFlow(draft, "inicio", "next", "recorrer"), parse);
    draft = inspect(connectFlow(draft, "recorrer", "body", "intentar"), parse);
    draft = inspect(connectFlow(draft, "intentar", "try", "salir"), parse);
    draft = inspect(connectFlow(draft, "intentar", "catch", "siguiente"), parse);
    draft = inspect(connectFlow(draft, "recorrer", "completed", "pasos"), parse);
    draft = inspect(connectFlow(draft, "pasos", "then-1", "segun"), parse);
    draft = inspect(connectFlow(draft, "segun", "case-1", "esperar"), parse);
    draft = inspect(connectFlow(draft, "segun", "default", "fin"), parse);
    expect(draft.document.edges?.map((edge) => (edge as { label?: string }).label))
      .toEqual([undefined, "body", "try", "catch", "completed", "then-1", "case-1", "default"]);
    expect(draft.graph.outgoing.get("recorrer")).toEqual([
      { from: "recorrer", to: "intentar", port: "body" }, { from: "recorrer", to: "pasos", port: "completed" },
    ]);
    const unlinked = inspect(disconnectFlow(draft, { from: "segun", to: "fin", port: "default" }), parse);
    expect(unlinked.graph.outgoing.get("segun")).toEqual([{ from: "segun", to: "esperar", port: "case-1" }]);
    withLocale("es", () => {
      expect(() => connectFlow(draft, "recorrer", "next", "fin")).toThrow("Estos puertos de ejecución son incompatibles.");
      expect(() => connectFlow(draft, "salir", "next", "fin")).toThrow("son incompatibles");
      expect(() => connectFlow(draft, "pasos", "then-3", "fin")).toThrow("son incompatibles");
    });
  });

  test("Break unido fuera del cuerpo de un ForEach deja el documento inválido con un error claro", () => {
    const draft = base();
    const document = connectFlow(draft, "inicio", "next", "salir");
    withLocale("es", () => {
      expect(() => inspect(document, parse)).toThrow("salir solo puede ir dentro del cuerpo de un ForEach.");
    });
    withLocale("en", () => {
      expect(() => inspect(document, parse)).toThrow("salir can only go inside the body of a ForEach.");
    });
  });

  test("una etiqueta inválida en una salida múltiple explica los puertos válidos", () => {
    withLocale("es", () => {
      expect(() => base([{ id: "x", fromNode: "f", toNode: "p", label: "luego" }]))
        .toThrow("La conexión de recorrer necesita la etiqueta de su salida (body, completed).");
    });
  });

  test("Elemento e Índice del ForEach se cablean a nodos de su Cuerpo", () => {
    let draft = base();
    draft = inspect(connectFlow(draft, "inicio", "next", "recorrer"), parse);
    draft = inspect(connectFlow(draft, "recorrer", "body", "esperar"), parse);
    const wired = inspect(connectData(draft, { node: "recorrer", key: "index" }, { node: "esperar", key: "ms" }), parse);
    expect(wired.graph.data).toEqual([{ from: "recorrer", fromPin: "index", to: "esperar", toPin: "ms" }]);
  });

  test("la paleta crea cada nodo nuevo de Control y un ForEach explícito", () => {
    let draft = inspect({ nodes: [card("e", { type: "event", event: "manual", id: "inicio" })], edges: [] }, parse);
    for (const type of ["for", "switch", "sequence", "delay", "break", "continue", "try"] as const) {
      draft = inspect(addNode(draft, { definition: nodeLibrary[type] }, { x: 0, y: 0 }).document, parse);
    }
    const types = [...draft.graph.nodes.values()].map((node) => node.type);
    expect(types).toEqual(["event", "for", "switch", "sequence", "delay", "break", "continue", "try"]);
    expect([...draft.graph.nodes.values()][1]).toMatchObject({ mode: "each" });
  });
});
