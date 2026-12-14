import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { openWorkflowFence } from "../../../shared/fence";
import type { Renderer } from "../renderer/renderer";
import { connectData, connectFlow, disconnectData, disconnectFlow, inspect, type Draft } from "./document";
import { createScene } from "./scene";

const parse = Bun.YAML.parse;
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110, text: openWorkflowFence(JSON.stringify(config, null, 2)),
});

function base() {
  return inspect({ nodes: [
    card("e", { type: "event", event: "manual", id: "inicio", inputs: { minimo: { type: "number" } } }),
    card("t", { type: "tool", id: "consulta", tool: "X", args: {} }),
    card("i", { type: "if", id: "filtro", op: "gt", path: "n", value: "{{input.minimo}}" }),
    card("p", { type: "print", id: "fin", format: "auto" }),
    card("s", { type: "print", id: "suelto", format: "auto" }),
  ], edges: [
    { id: "f1", fromNode: "e", toNode: "t" },
    { id: "f2", fromNode: "t", toNode: "i" },
    { id: "f3", fromNode: "i", toNode: "p", label: "Sí" },
  ] }, parse);
}

function render(draft: Draft) {
  const sends: unknown[][] = [];
  const renderer = { send: (...args: unknown[]) => { sends.push(args); }, get: () => 0 } as unknown as Renderer;
  const scene = createScene(renderer);
  scene.sync(draft);
  return { scene, sends };
}

describe("cables de datos en el documento (P256)", () => {
  test("conecta un dato por la ruta de ejecución y lo vuelve a quitar", () => {
    const draft = base();
    const document = connectData(draft, { node: "inicio", key: "data-next" }, { node: "fin", key: "data-in" });
    expect(document.edges?.at(-1)).toMatchObject({ fromNode: "e", fromPin: "data-next", toNode: "p", toPin: "data-in" });
    const wired = inspect(document, parse);
    expect(wired.graph.data).toEqual([{ from: "inicio", fromPin: "data-next", to: "fin", toPin: "data-in" }]);
    const removed = disconnectData(wired, wired.graph.data[0]);
    expect(inspect(removed, parse).graph.data).toEqual([]);
    expect(inspect(removed, parse).graph.outgoing.get("filtro")).toHaveLength(1);
  });

  test("quitar el flujo entre dos nodos no borra su cable de datos", () => {
    const document = connectData(base(), { node: "consulta", key: "data-next" }, { node: "filtro", key: "data-in" });
    const draft = inspect(document, parse);
    const unlinked = inspect(disconnectFlow(draft, { from: "consulta", to: "filtro", port: "next" }), parse);
    expect(unlinked.graph.outgoing.get("consulta")).toBeUndefined();
    expect(unlinked.graph.data).toHaveLength(1);
  });

  test("rechaza datos sin ruta de ejecución y entradas ya cableadas", () => {
    withLocale("es", () => {
      const draft = base();
      expect(() => connectData(draft, { node: "consulta", key: "data-next" }, { node: "suelto", key: "data-in" }))
        .toThrow("Conecta antes la ruta de ejecución desde el evento.");
      const wired = inspect(connectData(draft, { node: "inicio", key: "data-next" }, { node: "fin", key: "data-in" }), parse);
      expect(() => connectData(wired, { node: "consulta", key: "data-next" }, { node: "fin", key: "data-in" }))
        .toThrow("La entrada data-in de fin ya tiene un cable de datos.");
      expect(() => connectData(wired, { node: "fin", key: "data-in" }, { node: "fin", key: "data-in" })).toThrow();
    });
  });
});

describe("pines y cables de datos en la escena (P256)", () => {
  test("cada nodo muestra sus pines de dato con tipo y los argumentos bajan a la fila 2", () => {
    const { scene } = render(base());
    const pins = [...scene.pins().values()];
    const of = (node: string) => pins.filter((pin) => pin.node === node).map((pin) => `${pin.key}@${pin.row}:${pin.kind}`);
    expect(of("inicio")).toEqual(["next@0:0", "data-next@1:3", "arg-minimo@2:2"]);
    expect(of("filtro")).toEqual(["in@0:0", "true@0:0", "false@2:0", "data-in@1:3", "data-true@1:3", "data-false@3:3", "condition@2:5", "threshold@3:2"]);
    expect(of("fin")).toEqual(["in@0:0", "data-in@1:3"]);
    expect(pins.find((pin) => pin.key === "threshold")?.spec).toEqual({ name: "Number" });
  });

  test("dibuja el cable explícito y mantiene el del parámetro del evento", () => {
    const document = connectData(base(), { node: "consulta", key: "data-next" }, { node: "fin", key: "data-in" });
    const { scene, sends } = render(inspect(document, parse));
    const data = scene.wires().find((wire) => wire.data);
    expect(data?.key).toBe("data:consulta:data-next:fin:data-in");
    expect([data?.source.key, data?.target.key]).toEqual(["data-next", "data-in"]);
    expect(scene.wires().some((wire) => wire.source.parameter === "minimo" && wire.target.key === "threshold")).toBe(true);
    expect(sends.filter(([command]) => command === "link")).toHaveLength(scene.wires().length);
  });

  test("un cable explícito al umbral sustituye al enlace con el parámetro", () => {
    const document = connectData(base(), { node: "consulta", key: "data-next" }, { node: "filtro", key: "threshold" });
    const { scene } = render(inspect(document, parse));
    expect(scene.wires().some((wire) => wire.source.parameter)).toBe(false);
    expect(scene.wires().filter((wire) => wire.data)).toHaveLength(1);
  });

  test("la lista implícita del flujo se oculta si hay un cable explícito a la entrada", () => {
    const listed = inspect({ nodes: [
      card("e", { type: "event", event: "manual", id: "inicio" }),
      card("f", { type: "for", id: "cada" }),
      card("p", { type: "print", id: "fin", format: "auto" }),
    ], edges: [{ id: "a", fromNode: "e", toNode: "f" }, { id: "b", fromNode: "f", toNode: "p" }] }, parse);
    expect(render(listed).scene.wires().filter((wire) => wire.list)).toHaveLength(1);
    const explicit = connectData(listed, { node: "inicio", key: "data-next" }, { node: "fin", key: "data-in" });
    const { scene } = render(inspect(explicit, parse));
    expect(scene.wires().filter((wire) => wire.list)).toHaveLength(0);
    expect(scene.wires().filter((wire) => wire.data)).toHaveLength(1);
  });

  test("el flujo sigue conectándose como antes", () => {
    const document = connectFlow(base(), "filtro", "false", "suelto");
    expect(inspect(document, parse).graph.outgoing.get("filtro")).toHaveLength(2);
  });
});
