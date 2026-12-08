import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { readWorkflowGraph } from "../src/workflows/canvas/graph";
import { runWorkflow, type WorkflowNodeState } from "../src/workflows/engine/run";

type Edge = { fromNode: string; toNode: string; label?: string };

function card(id: string, lines: string[]) {
  return { id: `canvas-${id}`, type: "text", text: ["```composio-workflow", `id: ${id}`, ...lines, "```"].join("\r\n") };
}

function edge(from: string, to: string, label?: string): Edge {
  return { fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label };
}

function read(nodes: ReturnType<typeof card>[], edges: Edge[]) {
  return readWorkflowGraph({ nodes, edges }, Bun.YAML.parse);
}

function recorded() {
  const states = new Map<string, WorkflowNodeState>();
  return {
    update: (id: string, state: WorkflowNodeState) => { states.set(id, state); },
    get: (id: string) => states.get(id),
    payload: (id: string): unknown => {
      const state = states.get(id);
      return state?.status === "done" ? state.result?.data : undefined;
    },
  };
}

describe("workflows del Canvas nativo", () => {
  test("el Canvas de la bóveda ejecuta el listado paginado y devuelve las dos ramas ordenadas", async () => {
    const path = resolve(import.meta.dir, "../ComposioPluginVault/Workflows/GitHub/Repositorios sin actividad/Flujo.canvas");
    const graph = readWorkflowGraph(JSON.parse(readFileSync(path, "utf8")) as unknown, Bun.YAML.parse);
    const state = recorded();
    const cutoff = "2026-10-31T12:00:00Z";
    const exact = { full_name: "exacto", pushed_at: cutoff };
    const oldest = { full_name: "antiguo", pushed_at: "2025-01-01T00:00:00Z" };
    const recent = { full_name: "reciente", pushed_at: "2026-11-15T00:00:00Z" };
    const missing = { full_name: "sin fecha", pushed_at: null };
    const filler = Array.from({ length: 97 }, (_, index) => ({ ...recent, id: index }));
    const calls: unknown[] = [];
    const outputs = await runWorkflow(graph, "inicio", {
      now: () => Date.parse("2026-11-30T12:00:00Z"),
      update: state.update,
      execute: async (node, args) => {
        expect(node.tool).toBe("GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER");
        calls.push(args);
        await Promise.resolve();
        return { repositories: args.page === 1 ? [exact, recent, missing, ...filler] : [oldest] };
      },
    });
    expect(calls).toEqual([{ page: 1, per_page: 100 }, { page: 2, per_page: 100 }]);
    expect(state.payload("antiguos")).toEqual([oldest, exact]);
    expect(outputs.get("repositorios")?.data).toEqual([exact, oldest]);
    expect(state.payload("otros")).toEqual([recent, missing, ...filler]);
  });

  test("for ejecuta una herramienta posterior por elemento y conserva el tipo del argumento", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [{id: 4}, {id: 9}]"]),
      card("recorrer", ["type: for"]),
      card("detalle", ["type: tool", "tool: EXAMPLE_GET", "args:", '  id: "{{item.id}}"']),
      card("resultado", ["type: print"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "detalle"), edge("detalle", "resultado")]);
    const state = recorded();
    await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: (_node, args) => Promise.resolve({ code: args.id }),
    });
    expect(state.payload("resultado")).toEqual([{ code: 4 }, { code: 9 }]);
  });

  test("cambiar una flecha dirige el valor escalar al otro print", async () => {
    const nodes = [
      card("inicio", ["type: start", "value: listo"]),
      card("condicion", ["type: if", "op: eq", "value: listo"]),
      card("primero", ["type: print"]),
      card("segundo", ["type: print"]),
    ];
    for (const [yes, no] of [["primero", "segundo"], ["segundo", "primero"]]) {
      const graph = read(nodes, [edge("inicio", "condicion"), edge("condicion", yes, "sí"), edge("condicion", no, "no")]);
      const state = recorded();
      await runWorkflow(graph, "inicio", { update: state.update, execute: () => Promise.reject(new Error("sin herramienta")) });
      expect(state.payload(yes)).toBe("listo");
      expect(state.get(no)?.status).toBe("skipped");
    }
  });

  test("una página llena en el límite falla en el nodo de consulta y no imprime resultados parciales", async () => {
    const graph = read([
      card("inicio", ["type: start"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST", "paginate:", "  path: rows", "  pageSize: 1", "  maxPages: 1"]),
      card("salida", ["type: print"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const state = recorded();
    const failure = await runWorkflow(graph, "inicio", {
      update: state.update, execute: () => Promise.resolve({ rows: [1] }),
    }).then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error de paginación.");
    expect(failure.message).toContain("máximo de páginas");
    expect(state.get("consulta")?.status).toBe("error");
    expect(state.get("salida")).toBeUndefined();
  });

  test("valida las etiquetas de salida y rechaza ciclos antes de ejecutar", () => {
    expect(() => read([
      card("condicion", ["type: if", "op: exists"]),
      card("salida", ["type: print"]),
    ], [edge("condicion", "salida")])).toThrow("«sí» o «no»");
    expect(() => read([
      card("uno", ["type: for"]), card("dos", ["type: for"]),
    ], [edge("uno", "dos"), edge("dos", "uno")])).toThrow("Hay un ciclo");
  });
});
