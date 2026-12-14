import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../core/i18n";
import { WORKFLOW_FENCE_LANG } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { runWorkflow } from "./run";

const card = (id: string, lines: string[]) => ({
  id: `canvas-${id}`, type: "text", text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n"),
});

describe("pines de campo de una acción (P268)", () => {
  test("`result.<campo>` lleva el campo al nodo de destino", async () => {
    const graph = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("accion", ["type: tool", "tool: GITHUB_GET", "args: {}"]),
        card("fin", ["type: return", "name: titulo"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-accion" },
        { fromNode: "canvas-accion", toNode: "canvas-fin" },
        { fromNode: "canvas-accion", fromPin: "result.title", toNode: "canvas-fin", toPin: "data-in" },
      ],
    }, Bun.YAML.parse);
    const results = await runWorkflow(graph, "inicio", {
      execute: () => Promise.resolve({ title: "Hola", owner: 3 }),
      update: () => undefined,
      toolOutputSchema: () => ({
        type: "object",
        properties: { title: { type: "string" }, owner: { type: "integer" } },
      }),
    });
    expect(results.get("titulo")?.data).toBe("Hola");
  });

  test("una respuesta que no encaja deja un aviso y sigue", async () => {
    setLocaleOverride("es");
    const graph = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("accion", ["type: tool", "tool: GITHUB_GET", "args: {}", "output: String"]),
        card("fin", ["type: return", "name: salida"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-accion" },
        { fromNode: "canvas-accion", toNode: "canvas-fin" },
      ],
    }, Bun.YAML.parse);
    const states = new Map<string, { status: string; warning?: string }>();
    const results = await runWorkflow(graph, "inicio", {
      execute: () => Promise.resolve({ title: "Hola" }),
      update: (id, state) => { states.set(id, state); },
    });
    expect(states.get("accion")).toMatchObject({
      status: "done", warning: "La salida de accion no es String; se guarda tal cual.",
    });
    expect(results.get("salida")?.data).toEqual({ title: "Hola" });
    setLocaleOverride(null);
  });

  test("sin contrato el pin de campo no existe y la ejecución no rompe", async () => {
    const graph = readWorkflowGraph({
      nodes: [
        card("inicio", ["type: event", "event: manual"]),
        card("accion", ["type: tool", "tool: GITHUB_GET", "args: {}"]),
        card("fin", ["type: return", "name: todo"]),
      ],
      edges: [
        { fromNode: "canvas-inicio", toNode: "canvas-accion" },
        { fromNode: "canvas-accion", toNode: "canvas-fin" },
      ],
    }, Bun.YAML.parse);
    const results = await runWorkflow(graph, "inicio", {
      execute: () => Promise.resolve({ title: "Hola" }),
      update: () => undefined,
    });
    expect(results.get("todo")?.data).toEqual({ title: "Hola" });
  });
});
