import { expect, test } from "bun:test";
import { openWorkflowFence } from "../../../shared/fence";
import type { Renderer } from "../renderer/renderer";
import { connectData, inspect } from "./document";
import { createScene } from "./scene";

const parse = Bun.YAML.parse;
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110, text: openWorkflowFence(JSON.stringify(config)),
});

test("Get no tiene flujo y su salida y la entrada de Set llevan el tipo de la variable (P257)", () => {
  const draft = inspect({ variables: { zona: { type: "Zone" } }, nodes: [
    card("e", { type: "event", event: "manual", id: "inicio", vars: { limite: { type: "number" } } }),
    card("g", { type: "get", id: "leer", name: "zona" }),
    card("s", { type: "set", id: "guardar", name: "limite", value: 1 }),
  ], edges: [{ id: "f", fromNode: "e", toNode: "s" }] }, parse);
  const renderer = { send: () => undefined, get: () => 0 } as unknown as Renderer;
  const scene = createScene(renderer);
  scene.sync(draft);
  const pins = [...scene.pins().values()];
  const of = (node: string) => pins.filter((pin) => pin.node === node).map((pin) => `${pin.direction}:${pin.key}@${pin.row}`);
  expect(of("leer")).toEqual(["output:value@0"]);
  expect(pins.find((pin) => pin.node === "leer")?.spec).toEqual({ name: "Zone" });
  expect(of("guardar")).toEqual(["input:in@0", "output:next@0", "input:data-in@1", "input:value@2", "output:data-next@1"]);
  expect(pins.find((pin) => pin.node === "guardar" && pin.key === "value")?.spec).toEqual({ name: "Number" });

  // Un nodo puro se cablea sin ruta de ejecución.
  const wired = inspect(connectData(draft, { node: "leer", key: "value" }, { node: "guardar", key: "data-in" }), parse);
  expect(wired.graph.data).toEqual([{ from: "leer", fromPin: "value", to: "guardar", toPin: "data-in" }]);
});
