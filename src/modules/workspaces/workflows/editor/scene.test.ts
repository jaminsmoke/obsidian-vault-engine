import { expect, test } from "bun:test";
import { connectFlow, inspect, type Draft } from "./document";
import type { Renderer } from "./native";
import { createScene } from "./scene";

const parse = Bun.YAML.parse;
const stringify = (config: Record<string, unknown>) => JSON.stringify(config, null, 2);
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110,
  text: ["```composio-workflow", stringify(config), "```"].join("\n"),
});

function surface(draft: Draft) {
  const sends: unknown[][] = [];
  const renderer = {
    send: (...args: unknown[]) => { sends.push(args); },
    get: () => 0,
  } as unknown as Renderer;
  const scene = createScene(renderer);
  scene.sync(draft);
  return { scene, sends };
}

test("la línea de lista conserva la conexión de ejecución que la origina", () => {
  const draft = inspect({ nodes: [
    card("e", { type: "start", id: "inicio" }),
    card("t", {
      type: "tool", id: "consulta", tool: "EXAMPLE_LIST",
      paginate: { path: "rows", pageSize: 10, maxPages: 2 },
    }),
    card("r", { type: "return", id: "salida", name: "datos" }),
  ], edges: [
    { id: "e-t", fromNode: "e", toNode: "t" },
    { id: "t-r", fromNode: "t", toNode: "r" },
  ] }, parse);
  const { scene, sends } = surface(draft);
  const list = scene.wires().find((wire) => wire.list);
  expect(list?.flow).toEqual({ from: "consulta", to: "salida", port: "next" });
  expect(sends.some((args) => args[0] === "node" && args[4] === "!" && args[5] === 0)).toBe(true);
  expect(sends.some((args) => args[0] === "node" && args[4] === "T" && args[5] === 1)).toBe(true);
  scene.nodeState("consulta", 2, "Completado");
  expect(sends.at(-1)).toEqual(["node_state", expect.any(Number), 2, "Completado"]);
  scene.reset();
  expect(sends.some((args) => args[0] === "node_state" && args[2] === 0 && args[3] === "")).toBe(true);
});

test("el vínculo numérico no se confunde con una conexión de ejecución", () => {
  const base = inspect({ nodes: [
    card("e", { type: "event", id: "inicio", event: "manual", inputs: { dias: { type: "number", default: 21 } } }),
    card("i", { type: "if", id: "condicion", op: "older-than-days", value: "{{input.dias}}", path: "pushed_at" }),
  ] }, parse);
  const draft = inspect(connectFlow(base, "inicio", "next", "condicion"), parse);
  const { scene } = surface(draft);
  const number = scene.wires().find((wire) => wire.source.parameter === "dias");
  expect(number?.flow).toBeUndefined();
  expect(number?.target.node).toBe("condicion");
});
