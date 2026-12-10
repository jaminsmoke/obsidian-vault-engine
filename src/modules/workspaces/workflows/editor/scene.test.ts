import { expect, test } from "bun:test";
import { t, withLocale } from "../../../../core/i18n";
import { connectFlow, inspect, type Draft } from "./document";
import type { Renderer } from "./native";
import { createScene } from "./scene";

const parse = Bun.YAML.parse;
const stringify = (config: Record<string, unknown>) => JSON.stringify(config, null, 2);
const card = (fileId: string, config: Record<string, unknown>) => ({
  id: fileId, type: "text", x: 0, y: 0, width: 220, height: 110,
  text: ["```composio-workflow", stringify(config), "```"].join("\n"),
});

function surface(draft: Draft, findTool?: Parameters<typeof createScene>[1]) {
  const sends: unknown[][] = [];
  const renderer = {
    send: (...args: unknown[]) => { sends.push(args); },
    get: () => 0,
  } as unknown as Renderer;
  const scene = createScene(renderer, findTool);
  scene.sync(draft);
  return { scene, sends };
}

test("la línea de lista conserva la conexión de ejecución que la origina", () => {
  const draft = inspect({ nodes: [
    card("e", { type: "start", id: "inicio" }),
    card("t", {
      type: "tool", id: "consulta", label: "Repositorios", tool: "EXAMPLE_LIST",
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
  scene.nodeState("consulta", 2, "Completado");
  expect(sends.at(-1)).toEqual(["node_state", expect.any(Number), 2, "Completado"]);
  scene.reset();
  expect(sends.some((args) => args[0] === "node_state" && args[2] === 0 && args[3] === "")).toBe(true);
});

test("la cabecera conserva el tipo y el resumen cuando el nodo tiene título propio", () => {
  const draft = inspect({ nodes: [
    card("e", { type: "event", event: "manual", id: "inicio" }),
    card("p", { type: "event", event: "page-open", id: "pagina", label: "Actualizar" }),
    card("c", { type: "event", event: "custom", id: "senal", name: "repos.refresh", label: "Actualizar" }),
    card("s", { type: "start", id: "legado", label: "Actualizar" }),
    card("t", { type: "tool", id: "consulta", label: "Repositorios", tool: "EXAMPLE_LIST" }),
  ], edges: [] }, parse);
  const { sends } = surface(draft);
  const headers = sends.filter(([command]) => command === "node");
  expect(headers).toEqual([
    ["node", expect.any(Number), t("wf.event.manual"), "", `${t("wf.family.event")} · ${t("wf.event.manual")}`, "zap", 0, 0],
    ["node", expect.any(Number), "Actualizar", "", `${t("wf.family.event")} · ${t("wf.event.pageOpen")}`, "file-clock", 0, 0],
    ["node", expect.any(Number), "Actualizar", "", `${t("wf.family.event")} · ${t("wf.event.custom")} · repos.refresh`, "radio", 0, 0],
    ["node", expect.any(Number), "Actualizar", "", `${t("wf.family.event")} · ${t("wf.event.manual")} · ${t("wf.event.legacy")}`, "history", 0, 0],
    ["node", expect.any(Number), "Repositorios", "EXAMPLE_LIST", `${t("wf.family.call")} · ${t("wf.destination.tool.short")}`, "tool", 0, 0],
  ]);
});

test("cada asignación muestra el tipo declarado por su propio evento y oculta el valor literal", () => {
  const draft = inspect({ nodes: [
    card("e1", {
      type: "event", event: "manual", id: "numerico", value: "valor inicial",
      inputs: { dias: { type: "number", default: 21 } }, vars: { limite: { type: "number" } },
    }),
    card("e2", { type: "event", event: "manual", id: "texto", vars: { limite: { type: "text" } } }),
    card("f", { type: "for", id: "lista" }),
    card("s1", { type: "set", id: "asignar-numero", name: "limite", value: 30 }),
    card("s2", { type: "set", id: "asignar-texto", name: "limite", value: "sin actividad" }),
    card("s3", { type: "set", id: "sin-enlace", name: "limite", value: true }),
  ], edges: [
    { id: "e1-f", fromNode: "e1", toNode: "f" },
    { id: "f-s1", fromNode: "f", toNode: "s1" },
    { id: "e2-s2", fromNode: "e2", toNode: "s2" },
  ] }, parse);
  const { sends } = withLocale("es", () => surface(draft));
  const headers = sends.filter(([command]) => command === "node");
  expect(headers.filter((header) => header[5] === "set").map((header) => header[3]))
    .toEqual(["limite · Número", "limite · Texto", "limite"]);
  expect(headers[0]?.[3]).toBe("Entradas · dias");
});

test("la cabecera de una acción usa el catálogo y conserva la indicación de paginación", () => {
  const draft = inspect({ nodes: [card("t", {
    type: "tool", id: "consulta", label: "Repositorios", tool: "GITHUB_LIST_REPOS",
    account: "cuenta-local", paginate: { path: "rows", pageSize: 10, maxPages: 2 },
  })], edges: [] }, parse);
  const { sends } = withLocale("es", () => surface(draft, (slug) => ({
    slug, name: "List repositories", description: "", toolkit: { slug: "github", name: "GitHub" },
  })));
  expect(sends.find(([command]) => command === "node")?.slice(2, 6))
    .toEqual(["Repositorios", "GitHub · List repositories", "Llamada · Herramienta · Paginada", "tool"]);
});

test("una llamada deja visible la salida aunque el destino tenga un identificador largo", () => {
  const draft = inspect({ nodes: [
    card("a", {
      type: "call", id: "una", workflow: "github.repositorios-sin-actividad", output: "repositorios", label: "Consultar",
    }),
    card("b", { type: "call", id: "todas", workflow: "github.repositorios-sin-actividad" }),
  ], edges: [] }, parse);
  const { sends } = withLocale("es", () => surface(draft));
  expect(sends.filter(([command]) => command === "node").map((header) => header.slice(2, 5))).toEqual([
    ["Consultar", "github.repositorios-sin-actividad", "Llamada · Workflow · Salida repositorios"],
    ["Llamar workflow", "github.repositorios-sin-actividad", "Llamada · Workflow · Todas las salidas"],
  ]);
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
