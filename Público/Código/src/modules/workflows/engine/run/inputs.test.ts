import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { setLocaleOverride, withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { resolveInputs, usesOnlyDefaults } from "./inputs";
import { runKey } from "./run-key";
import { runWorkflow, type WorkflowNodeState } from "./run";
import { parseWorkflowNode } from "../../kismet/nodes/parse";

type Edge = { fromNode: string; toNode: string; label?: string };

const dias = ["inputs:", "  dias:", "    type: number", "    default: 30", "    min: 0"];

const repositories = [
  { full_name: "antiguo", pushed_at: "2025-01-01T00:00:00Z" },
  { full_name: "medio", pushed_at: "2026-10-01T00:00:00Z" },
  { full_name: "reciente", pushed_at: "2026-11-15T00:00:00Z" },
];

function card(id: string, lines: string[]) {
  return { id: `canvas-${id}`, type: "text", text: openWorkflowFence(`id: ${id}`, ...lines) };
}

function edge(from: string, to: string, label?: string): Edge {
  return { fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label };
}

function read(nodes: ReturnType<typeof card>[], edges: Edge[]) {
  return readWorkflowGraph({ nodes, edges }, Bun.YAML.parse);
}

function filtered() {
  return read([
    card("inicio", ["type: start", "workflow: demo.flujo", ...dias]),
    card("consulta", ["type: tool", "tool: EXAMPLE_LIST"]),
    card("recorrer", ["type: for", "path: rows"]),
    card("filtro", ["type: if", "path: pushed_at", "op: older-than-days", 'value: "{{input.dias}}"']),
    card("viejos", ["type: print"]),
    card("nuevos", ["type: print"]),
  ], [
    edge("inicio", "consulta"), edge("consulta", "recorrer"), edge("recorrer", "filtro"),
    edge("filtro", "viejos", "sí"), edge("filtro", "nuevos", "no"),
  ]);
}

async function run(graph: ReturnType<typeof filtered>, params?: Record<string, unknown>) {
  const states = new Map<string, WorkflowNodeState>();
  const calls: Record<string, unknown>[] = [];
  await runWorkflow(graph, "inicio", {
    now: () => Date.parse("2026-11-30T12:00:00Z"),
    update: (id, state) => { states.set(id, state); },
    execute: (_node, args) => {
      calls.push(args);
      return Promise.resolve({ rows: repositories });
    },
  }, params);
  return { states, calls };
}

function printed(states: Map<string, WorkflowNodeState>, id: string): unknown {
  const state = states.get(id);
  return state?.status === "done" ? state.result?.data : undefined;
}

function failure(promise: Promise<unknown>): Promise<unknown> {
  return promise.then(() => undefined, (error: unknown) => error);
}

describe("parámetros de workflow", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("sin parámetros se usa el valor predeterminado en la condición", async () => {
    const { states } = await run(filtered());
    expect(printed(states, "viejos")).toEqual([repositories[0], repositories[1]]);
    expect(printed(states, "nuevos")).toEqual([repositories[2]]);
  });

  test("un parámetro distinto cambia el resultado sin tocar el Canvas", async () => {
    const { states } = await run(filtered(), { dias: 90 });
    expect(printed(states, "viejos")).toEqual([repositories[0]]);
    expect(printed(states, "nuevos")).toEqual([repositories[1], repositories[2]]);
  });

  test("{{input.x}} sustituye el valor completo de un argumento", async () => {
    const graph = read([
      card("inicio", ["type: start", "inputs:", "  pagina:", "    type: number", "    default: 2"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST", "args:", '  page: "{{input.pagina}}"']),
      card("salida", ["type: print"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const states = new Map<string, WorkflowNodeState>();
    const calls: Record<string, unknown>[] = [];
    await runWorkflow(graph, "inicio", {
      update: (id, state) => { states.set(id, state); },
      execute: (_node, args) => { calls.push(args); return Promise.resolve({ rows: [] }); },
    });
    expect(calls).toEqual([{ page: 2 }]);
    expect(states.get("salida")?.status).toBe("done");
  });

  test("un nombre desconocido, un tipo incorrecto o un valor fuera de rango fallan antes de consultar", async () => {
    const graph = filtered();
    const calls: unknown[] = [];
    const runtime = {
      update: () => undefined,
      execute: (_node: unknown, args: Record<string, unknown>) => {
        calls.push(args);
        return Promise.resolve({ rows: repositories });
      },
    };
    const unknown = await failure(runWorkflow(graph, "inicio", runtime, { otra: 1 }));
    expect((unknown as Error).message).toContain("no declara el parámetro `otra`");
    const wrongType = await failure(runWorkflow(graph, "inicio", runtime, { dias: "60" }));
    expect((wrongType as Error).message).toContain("debe ser un número");
    const belowMin = await failure(runWorkflow(graph, "inicio", runtime, { dias: -1 }));
    expect((belowMin as Error).message).toContain("mayor o igual a 0");
    expect(calls).toEqual([]);
  });

  test("el esquema de inputs rechaza valores incoherentes", () => {
    const parse = (inputs: string[]) => () => parseWorkflowNode(
      Bun.YAML.parse(["type: start", "id: inicio", ...inputs].join("\n")),
    );
    expect(parse(["inputs: 3"])).toThrow("inputs debe ser un objeto");
    expect(parse(["inputs:", "  Dias:", "    type: text"])).toThrow("minúsculas, números o guiones bajos");
    expect(parse(["inputs:", "  dias: 3"])).toThrow("necesita un type");
    expect(parse(["inputs:", "  dias:", "    type: date"])).toThrow("type: text, number o boolean");
    expect(parse(["inputs:", "  dias:", "    type: number", '    default: "30"'])).toThrow("debe ser un número");
    expect(parse(["inputs:", "  estado:", "    type: text", "    options: [a, b]", "    default: c"]))
      .toThrow("una de sus opciones");
    expect(parse(["inputs:", "  dias:", "    type: number", "    min: 5", "    max: 2"])).toThrow("está invertido");
    expect(parse(["inputs:", "  dias:", "    type: number", "    rango: 2"])).toThrow("no admite rango");
  });

  test("los errores de parámetros siguen el idioma activo", () => {
    const parse = (inputs: string[]) => () => parseWorkflowNode(
      Bun.YAML.parse(["type: start", "id: inicio", ...inputs].join("\n")),
    );
    withLocale("en", () => {
      expect(parse(["inputs: 3"])).toThrow("inputs must be an object in inicio.");
      expect(parse(["inputs:", "  dias:", "    type: number", "    min: 5", "    max: 2"])).toThrow("is inverted");
      const start = parseWorkflowNode(Bun.YAML.parse(
        ["type: start", "id: inicio", "inputs:", "  dias:", "    type: number", "    min: 0"].join("\n"),
      ));
      if (start.type !== "event") throw new Error("Expected an event node.");
      expect(() => resolveInputs(start, { dias: "60" })).toThrow("Parameter `dias` must be a number.");
      expect(() => resolveInputs(start, { dias: -1 })).toThrow("greater than or equal to 0");
    });
  });

  test("las claves de ejecución separan paneles y los valores predeterminados publican", () => {
    const start = parseWorkflowNode(Bun.YAML.parse(["type: start", "id: inicio", ...dias].join("\n")));
    if (start.type !== "event") throw new Error("Se esperaba un nodo de evento.");
    expect(resolveInputs(start)).toEqual({ dias: 30 });
    expect(usesOnlyDefaults(start)).toBe(true);
    expect(usesOnlyDefaults(start, { dias: 30 })).toBe(true);
    expect(usesOnlyDefaults(start, { dias: 60 })).toBe(false);
    expect(runKey("a.canvas", "inicio", { b: 2, a: 1 })).toBe(runKey("a.canvas", "inicio", { a: 1, b: 2 }));
    expect(runKey("a.canvas", "inicio", {}, "A.md")).not.toBe(runKey("a.canvas", "inicio", {}, "B.md"));
    expect(runKey("a#b", "c")).not.toBe(runKey("a", "b#c"));
  });

  test("el Canvas de repositorios acepta un umbral distinto al predeterminado", async () => {
    const path = resolve(import.meta.dir, "../../fixtures/workflows/repositorios-sin-actividad.workflow");
    const graph = readWorkflowGraph(JSON.parse(readFileSync(path, "utf8")) as unknown, Bun.YAML.parse);
    const outputs = await runWorkflow(graph, "inicio", {
      now: () => Date.parse("2026-11-30T12:00:00Z"),
      update: () => undefined,
      execute: () => Promise.resolve({ repositories }),
    }, { dias: 90 });
    expect(outputs.get("repositorios")?.data).toEqual([repositories[0]]);
  });
});
