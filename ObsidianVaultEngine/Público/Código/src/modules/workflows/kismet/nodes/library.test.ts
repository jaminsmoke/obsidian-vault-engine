import { expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { existingNodeIds, readWorkflowGraph } from "../document/graph";
import { createNodeText, nextNodeId, nodeFamilies, nodeLibrary } from "./library";
import { isPureNode } from "./node-pins";
import { isWorkflowReadTool } from "./families/call/read-tools";
import { dataOpList } from "./families/data/ops";
import { vaultOpList } from "./families/vault/ops";

test("el núcleo va antes que las integraciones y reparte los veinte tipos (P263)", () => {
  expect(Object.keys(nodeFamilies)).toEqual([
    "event", "variable", "vault", "data", "control", "output", "composio", "dataview", "templater",
    "http", "mcp",
  ]);
  expect(Object.fromEntries(Object.values(nodeLibrary).map((definition) => [definition.type, definition.family])))
    .toEqual({
      event: "event",
      tool: "composio",
      account: "composio",
      dataview: "dataview",
      templater: "templater",
      for: "control",
      set: "variable",
      get: "variable",
      data: "data",
      vault: "vault",
      if: "control",
      switch: "control",
      sequence: "control",
      delay: "control",
      break: "control",
      continue: "control",
      try: "control",
      call: "vault",
      print: "output",
      return: "output",
      notice: "output",
      provider: "output",
    });
});

test("cada opción del catálogo crea una tarjeta que el motor reconoce", () => {
  const nodes = Object.values(nodeLibrary).filter((definition) => !definition.hidden).map((definition, index) => {
    const tool = definition.type === "tool" ? { slug: "GITHUB_GET_PROFILE", name: "Leer: perfil" } : undefined;
    const workflow = definition.type === "call" ? "github.repositorios-sin-actividad" : undefined;
    return {
      id: `canvas-${index}`, type: "text",
      text: createNodeText(definition.type, definition.prefix, tool, workflow),
    };
  });
  const graph = readWorkflowGraph({ nodes, edges: [] }, Bun.YAML.parse);
  expect([...graph.nodes.values()].map((node) => node.type))
    .toEqual([
      "event", "tool", "account", "dataview", "templater", "for", "set", "get", "data", "vault", "if",
      "switch", "sequence", "delay", "break", "continue", "try", "call", "print", "return", "notice",
    ]);
  expect(graph.nodes.get("recorrer")).toMatchObject({ mode: "each" });
  expect(graph.nodes.get("segun")).toMatchObject({ cases: ["a", "b"] });
  expect(graph.nodes.get("secuencia")).toMatchObject({ count: 2 });
  expect(graph.nodes.get("esperar")).toMatchObject({ ms: 1000 });
  expect(graph.nodes.get("evento")).toMatchObject({ event: "manual" });
  expect(graph.nodes.get("herramienta")).toMatchObject({ label: "Leer: perfil", tool: "GITHUB_GET_PROFILE", args: {} });
  expect(graph.nodes.get("consulta")).toMatchObject({ query: "LIST" });
  expect(graph.nodes.get("plantilla")).toMatchObject({ template: "Plantillas/Nota.md" });
  expect(graph.nodes.get("variable")).toMatchObject({ name: "valor", value: null });
  expect(graph.nodes.get("condicion")).toMatchObject({ op: "exists" });
  expect(graph.nodes.get("llamar")).toMatchObject({ workflow: "github.repositorios-sin-actividad", with: {} });
  withLocale("es", () => {
    expect(() => createNodeText("call", "llamar")).toThrow("Elige un workflow");
  });
  withLocale("en", () => {
    expect(() => createNodeText("call", "llamar")).toThrow("Choose a workflow");
  });
  expect(createNodeText("event", "abrir", undefined, undefined, "page-open"))
    .toContain("event: page-open");
  const fileOpen = createNodeText("event", "al-abrir", undefined, undefined, "file-open");
  expect(fileOpen).toContain("event: file-open");
  expect(fileOpen).toContain('match: "Notas/**"');
});

test("cada operación de Datos crea una tarjeta pura que el motor reconoce (P258)", () => {
  const nodes = dataOpList.map((op, index) => ({
    id: `canvas-${index}`, type: "text", text: createNodeText("data", `dato-${index}`, undefined, undefined, "manual", op),
  }));
  const graph = readWorkflowGraph({ nodes, edges: [] }, Bun.YAML.parse);
  expect([...graph.nodes.values()].map((node) => node.type === "data" ? node.op : node.type)).toEqual(dataOpList);
  expect(createNodeText("data", "dato")).toContain("op: compare");
});

test("Dataview se declara puro y sigue encadenándose por flujo (P263)", () => {
  expect(nodeLibrary.dataview.pure).toEqual({ cacheable: true });
  expect(isPureNode({ type: "dataview", id: "consulta", query: "LIST" })).toBe(false);
  const graph = readWorkflowGraph({
    nodes: [
      { id: "c1", type: "text", text: createNodeText("event", "inicio") },
      { id: "c2", type: "text", text: createNodeText("dataview", "consulta") },
      { id: "c3", type: "text", text: createNodeText("tool", "herramienta", { slug: "GITHUB_GET_PROFILE", name: "Leer" }) },
      { id: "c4", type: "text", text: createNodeText("templater", "plantilla") },
      { id: "c5", type: "text", text: createNodeText("call", "llamar", undefined, "github.repos") },
    ],
    edges: [{ fromNode: "c1", toNode: "c2" }],
  }, Bun.YAML.parse);
  expect([...graph.nodes.values()].map((node) => node.type)).toEqual(["event", "dataview", "tool", "templater", "call"]);
  expect(graph.outgoing.get("inicio")?.[0]?.to).toBe("consulta");
});

test("cada operación de Vault crea una tarjeta pura que el motor reconoce (P261)", () => {
  const nodes = vaultOpList.map((op, index) => ({
    id: `canvas-${index}`, type: "text",
    text: createNodeText("vault", `boveda-${index}`, undefined, undefined, "manual", undefined, op),
  }));
  const graph = readWorkflowGraph({ nodes, edges: [] }, Bun.YAML.parse);
  expect([...graph.nodes.values()].map((node) => node.type === "vault" ? node.op : node.type)).toEqual(vaultOpList);
  const first = graph.nodes.get("boveda-0");
  expect(first && isPureNode(first)).toBe(true);
  expect(createNodeText("vault", "boveda")).toContain("op: get-project");
  expect(createNodeText("vault", "zona", undefined, undefined, "manual", undefined, "get-zone")).toContain("name: Público");
});

test("añadir nodos evita IDs existentes incluso cuando el Canvas tiene borradores", () => {
  const nodes = [
    { type: "text", text: createNodeText("event", "inicio") },
    { type: "text", text: "\n```ve-workflow\nid: \"inicio-2\"\ntype: start\n```" },
    { type: "text", text: "```ve-workflow\nid: [\n```" },
    { type: "text", text: "Nota con la palabra inicio-3" },
  ];
  const taken = existingNodeIds({ nodes }, Bun.YAML.parse);
  expect(nextNodeId("event", taken)).toBe("evento");
  expect(nextNodeId("print", taken)).toBe("resultado");
  expect(nextNodeId("call", taken)).toBe("llamar");
});

test("el selector de herramientas y el motor excluyen mutaciones y etiquetas ambiguas", () => {
  expect(isWorkflowReadTool({ tags: ["readOnlyHint"] })).toBe(true);
  expect(isWorkflowReadTool({ tags: ["readonly", "destructiveHint"] })).toBe(false);
  expect(isWorkflowReadTool({ tags: ["github"] })).toBe(false);
});
