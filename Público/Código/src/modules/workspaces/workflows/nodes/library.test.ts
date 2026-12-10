import { expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { existingNodeIds, readWorkflowGraph } from "../document/graph";
import { placeInCanvas } from "../canvas/placement";
import { createNodeText, nextNodeId, nodeFamilies, nodeLibrary } from "./library";
import { isWorkflowReadTool } from "./read-tools";

test("las cinco familias reparten los diez tipos", () => {
  expect(Object.keys(nodeFamilies)).toEqual(["event", "call", "control", "variable", "output"]);
  expect(Object.fromEntries(Object.values(nodeLibrary).map((definition) => [definition.type, definition.family])))
    .toEqual({
      event: "event",
      tool: "call",
      dataview: "call",
      templater: "call",
      for: "control",
      set: "variable",
      if: "control",
      call: "call",
      print: "output",
      return: "output",
    });
});

test("cada opción del catálogo crea una tarjeta que el motor reconoce", () => {
  const nodes = Object.values(nodeLibrary).map((definition, index) => {
    const tool = definition.type === "tool" ? { slug: "GITHUB_GET_PROFILE", name: "Leer: perfil" } : undefined;
    const workflow = definition.type === "call" ? "github.repositorios-sin-actividad" : undefined;
    return {
      id: `canvas-${index}`, type: "text",
      text: createNodeText(definition.type, definition.prefix, tool, workflow),
    };
  });
  const graph = readWorkflowGraph({ nodes, edges: [] }, Bun.YAML.parse);
  expect([...graph.nodes.values()].map((node) => node.type))
    .toEqual(["event", "tool", "dataview", "templater", "for", "set", "if", "call", "print", "return"]);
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

test("inserta en el clic exacto y busca espacio cuando se usa la paleta", () => {
  const at = { x: 10, y: 20 };
  const size = { width: 280, height: 190 };
  const data = { nodes: [{ type: "text", ...at, ...size }] };
  expect(placeInCanvas({ at }, size, data)).toEqual(at);
  expect(placeInCanvas({ at, avoidOverlap: true }, size, data)).toEqual({ x: 314, y: 20 });
});
