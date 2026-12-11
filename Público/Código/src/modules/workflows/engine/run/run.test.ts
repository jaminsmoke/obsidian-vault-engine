import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { setLocaleOverride, withLocale } from "../../../../core/i18n";
import { WORKFLOW_FENCE_LANG } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { enterCall, type CallFrame } from "./calls";
import {
  runWorkflow, type RequestBudget, type WorkflowNodeState, type WorkflowResult,
} from "./run";
import type { ToolNode } from "../../kismet/nodes/types";
import { createNoteFromTemplate } from "../../../../integrations/obsidian/templater";
import { setIntegrationConsent, TEMPLATER_PLUGIN_ID } from "../../../../integrations/obsidian/plugins";

type Edge = { fromNode: string; toNode: string; label?: string };

function card(id: string, lines: string[]) {
  return {
    id: `canvas-${id}`,
    type: "text",
    text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\r\n"),
  };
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
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("el Canvas de la bóveda ejecuta el listado paginado y devuelve las dos ramas ordenadas", async () => {
    const path = resolve(import.meta.dir, "../../__fixtures__/workflows/repositorios-sin-actividad.workflow");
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
      const visits: string[] = [];
      await runWorkflow(graph, "inicio", {
        update: (id, value) => {
          state.update(id, value);
          if (value.status === "running") visits.push(id);
        },
        transition: ({ from, port, to }) => { visits.push(`${from}:${port}:${to}`); },
        execute: () => Promise.reject(new Error("sin herramienta")),
      });
      expect(state.payload(yes)).toBe("listo");
      expect(state.get(no)?.status).toBe("skipped");
      expect(visits).toEqual(["inicio", "inicio:next:condicion", "condicion", `condicion:true:${yes}`, yes]);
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

  test("dataview entrega filas normalizadas y respeta el límite del nodo", async () => {
    const graph = read([
      card("inicio", ["type: start"]),
      card("consulta", ["type: dataview", "query: LIST FROM \"\"", "limit: 2"]),
      card("salida", ["type: print"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const state = recorded();
    const calls: [string, number][] = [];
    await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      dataview: (query, limit) => {
        calls.push([query, limit]);
        return Promise.resolve([{ File: "a.md" }, { File: "b.md" }]);
      },
    });
    expect(calls).toEqual([["LIST FROM \"\"", 2]]);
    expect(state.get("consulta")).toMatchObject({ status: "done", count: 2 });
    expect(state.payload("salida")).toEqual([{ File: "a.md" }, { File: "b.md" }]);
  });

  test("dataview interpola parámetros y pasa el origen del nodo", async () => {
    const graph = read([
      card("inicio", [
        "type: start",
        "inputs:",
        "  carpeta: { type: text, default: Notas }",
        "  limite: { type: number, default: 2 }",
      ]),
      card("consulta", [
        "type: dataview",
        "limit: 2",
        "query: |-",
        '  LIST FROM "{{input.carpeta}}"',
        "  LIMIT {{input.limite}}",
        'origin: "{{input.carpeta}}/index.md"',
      ]),
      card("salida", ["type: print"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const state = recorded();
    const calls: [string, number, string | undefined][] = [];
    await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      dataview: (query, limit, origin) => {
        calls.push([query, limit, origin]);
        return Promise.resolve([{ File: "a.md" }]);
      },
    });
    expect(calls).toHaveLength(1);
    expect(calls[0][0]).toContain('LIST FROM "Notas"');
    expect(calls[0][0]).toContain("LIMIT 2");
    expect(calls[0][1]).toBe(2);
    expect(calls[0][2]).toBe("Notas/index.md");
    expect(state.payload("salida")).toEqual([{ File: "a.md" }]);
  });

  test("dataview falla antes de consultar si falta un parámetro", async () => {    const graph = read([
      card("inicio", ["type: start"]),
      card("consulta", ["type: dataview", 'query: LIST FROM "{{input.carpeta}}"']),
    ], [edge("inicio", "consulta")]);
    const state = recorded();
    let called = false;
    const failure = await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      dataview: () => {
        called = true;
        return Promise.resolve([]);
      },
    }).then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error de parámetro.");
    expect(failure.message).toContain("El parámetro carpeta no está declarado");
    expect(called).toBe(false);
    expect(state.get("consulta")?.status).toBe("error");
  });

  test("templater crea una nota por elemento y devuelve las rutas", async () => {
    const graph = read([
      card("inicio", [
        "type: start",
        'value: [{titulo: "Alfa"}, {titulo: "Beta"}]',
        "inputs:",
        "  dias: { type: number, default: 7 }",
      ]),
      card("crear", [
        "type: templater",
        'template: "Plantillas/Nota.md"',
        'name: "{{item.titulo}}"',
      ]),
      card("salida", ["type: return", "name: notas"]),
    ], [edge("inicio", "crear"), edge("crear", "salida")]);
    const state = recorded();
    const calls: { template: string; item: unknown; inputs: unknown }[] = [];
    const outputs = await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      templater: (node, item, inputs) => {
        calls.push({ template: node.template, item, inputs });
        return Promise.resolve(`Notas/${(item as { titulo: string }).titulo}.md`);
      },
    });
    expect(calls).toHaveLength(2);
    expect(calls[0]).toEqual({
      template: "Plantillas/Nota.md",
      item: { titulo: "Alfa" },
      inputs: { dias: 7 },
    });
    expect(state.get("crear")).toMatchObject({ status: "done", count: 2 });
    expect(outputs.get("notas")?.data).toEqual(["Notas/Alfa.md", "Notas/Beta.md"]);
  });

  test("el consentimiento de Ajustes habilita el nodo Templater y su revocación lo bloquea", async () => {
    const graph = read([
      card("inicio", ["type: start", 'value: {titulo: "Alfa"}']),
      card("crear", ["type: templater", 'template: "Plantillas/Nota.md"']),
      card("salida", ["type: return", "name: nota"]),
    ], [edge("inicio", "crear"), edge("crear", "salida")]);
    const settings = { integrations: {} as Record<string, boolean> };
    const app = {
      plugins: { plugins: { [TEMPLATER_PLUGIN_ID]: { templater: {
        create_new_note_from_template: async () => ({ path: "Notas/Alfa.md" }),
      } } } },
      vault: { getFileByPath: (path: string) => ({ path }), read: async () => "Plantilla" },
    };
    const run = () => runWorkflow(graph, "inicio", {
      update: () => {},
      execute: () => Promise.reject(new Error("sin herramienta")),
      templater: (node, item, vars) => createNoteFromTemplate(app, settings, {
        template: node.template, item, vars,
      }),
    });
    const denied = await run().then(() => undefined, (error: unknown) => error);
    expect(denied).toBeInstanceOf(Error);
    expect((denied as Error).message).toContain("Templater no está autorizado");
    setIntegrationConsent(settings, TEMPLATER_PLUGIN_ID, true);
    expect((await run()).get("nota")?.data).toBe("Notas/Alfa.md");
    setIntegrationConsent(settings, TEMPLATER_PLUGIN_ID, false);
    const revoked = await run().then(() => undefined, (error: unknown) => error);
    expect(revoked).toBeInstanceOf(Error);
    expect((revoked as Error).message).toContain("Templater no está autorizado");
  });

  test("templater con un objeto crea una sola nota", async () => {
    const graph = read([
      card("inicio", ["type: start", 'value: {titulo: "Alfa"}']),
      card("crear", ["type: templater", 'template: "Plantillas/Nota.md"']),
      card("salida", ["type: return", "name: nota"]),
    ], [edge("inicio", "crear"), edge("crear", "salida")]);
    const state = recorded();
    const outputs = await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      templater: () => Promise.resolve("Notas/Alfa.md"),
    });
    expect(state.get("crear")).toMatchObject({ status: "done", count: 1 });
    expect(outputs.get("nota")?.data).toBe("Notas/Alfa.md");
  });

  test("un fallo de dataview se queda en su nodo y no imprime resultados", async () => {
    const graph = read([
      card("inicio", ["type: start"]),
      card("consulta", ["type: dataview", "query: LIST"]),
      card("salida", ["type: print"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const state = recorded();
    const failure = await runWorkflow(graph, "inicio", {
      update: state.update,
      execute: () => Promise.reject(new Error("sin herramienta")),
      dataview: () => Promise.reject(new Error("Dataview no está instalado o habilitado.")),
    }).then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error de Dataview.");
    expect(failure.message).toBe("Dataview no está instalado o habilitado.");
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
    withLocale("en", () => {
      expect(() => read([
        card("condicion", ["type: if", "op: exists"]),
        card("salida", ["type: print"]),
      ], [edge("condicion", "salida")])).toThrow("“yes” or “no”");
      expect(() => read([
        card("uno", ["type: for"]), card("dos", ["type: for"]),
      ], [edge("uno", "dos"), edge("dos", "uno")])).toThrow("There is a cycle through");
    });
  });
});

describe("llamadas entre Canvas", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  type Child = { graph: ReturnType<typeof read>; start: string };
  type Scenario = {
    workflows: Record<string, Child>;
    execute: (node: ToolNode, args: Record<string, unknown>) => Promise<unknown>;
  };

  function runner({ workflows, execute }: Scenario) {
    const run = (
      name: string, params: Record<string, unknown> | undefined,
      stack: CallFrame[], budget: RequestBudget, prefix: string,
    ): Promise<Map<string, WorkflowResult>> => runWorkflow(workflows[name].graph, workflows[name].start, {
      update: () => {},
      budget,
      execute,
      call: async (workflow, args) => ({
        results: await run(
          workflow, args, enterCall(stack, { key: workflow, name: workflow }), budget, `${prefix}${workflow}/`,
        ),
      }),
    }, params);
    return run;
  }

  test("una llamada pasa sus parámetros y entrega la salida elegida", async () => {
    const child = read([
      card("inicio", ["type: start", "workflow: b.dias", "inputs:", "  dias: { type: number, default: 30 }"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST", "args:", '  dias: "{{input.dias}}"']),
      card("salida", ["type: return", "name: repositorios"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const parent = read([
      card("inicio", ["type: start", "workflow: a.repos"]),
      card("contar", ["type: call", "workflow: b.dias", "output: repositorios", "with:", "  dias: 60"]),
      card("salida", ["type: return", "name: final"]),
    ], [edge("inicio", "contar"), edge("contar", "salida")]);
    const calls: unknown[] = [];
    const run = runner({
      workflows: { "a.repos": { graph: parent, start: "inicio" }, "b.dias": { graph: child, start: "inicio" } },
      execute: (_node, args) => { calls.push(args); return Promise.resolve({ rows: [1, 2] }); },
    });
    const results = await run("a.repos", undefined, [{ key: "a.repos", name: "a.repos" }], { used: 0, max: 50 }, "");
    expect(calls).toEqual([{ dias: 60 }]);
    expect(results.get("final")?.data).toEqual({ rows: [1, 2] });
  });

  test("después de un for, la llamada se repite por elemento", async () => {
    const child = read([
      card("inicio", ["type: start", "workflow: b.uno", "inputs:", "  id: { type: text }"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_GET", "args:", '  id: "{{input.id}}"']),
      card("salida", ["type: return", "name: detalle"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const parent = read([
      card("inicio", ["type: start", 'value: [{id: "4"}, {id: "9"}]']),
      card("recorrer", ["type: for"]),
      card("llamar", ["type: call", "workflow: b.uno", "output: detalle", "with:", '  id: "{{item.id}}"']),
      card("salida", ["type: return", "name: final"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "llamar"), edge("llamar", "salida")]);
    const calls: unknown[] = [];
    const run = runner({
      workflows: { "a.lista": { graph: parent, start: "inicio" }, "b.uno": { graph: child, start: "inicio" } },
      execute: (_node, args) => { calls.push(args); return Promise.resolve({ code: args.id }); },
    });
    const results = await run("a.lista", undefined, [{ key: "a.lista", name: "a.lista" }], { used: 0, max: 50 }, "");
    expect(calls).toEqual([{ id: "4" }, { id: "9" }]);
    expect(results.get("final")?.data).toEqual([{ code: "4" }, { code: "9" }]);
  });

  test("el límite de consultas se comparte con los workflows llamados", async () => {
    const child = read([
      card("inicio", ["type: start", "workflow: b.presupuesto"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST"]),
      card("salida", ["type: return", "name: datos"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const parent = read([
      card("inicio", ["type: start", "workflow: a.presupuesto"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST"]),
      card("llamar", ["type: call", "workflow: b.presupuesto", "output: datos"]),
      card("salida", ["type: return", "name: final"]),
    ], [edge("inicio", "consulta"), edge("consulta", "llamar"), edge("llamar", "salida")]);
    let executions = 0;
    const run = runner({
      workflows: {
        "a.presupuesto": { graph: parent, start: "inicio" }, "b.presupuesto": { graph: child, start: "inicio" },
      },
      execute: () => { executions++; return Promise.resolve({ rows: [] }); },
    });
    const failure = await run("a.presupuesto", undefined, [{ key: "a.presupuesto", name: "a.presupuesto" }], { used: 0, max: 1 }, "")
      .then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error de presupuesto compartido.");
    expect(failure.message).toContain("máximo de 1 consultas");
    expect(executions).toBe(1);
  });

  test("una llamada circular se rechaza antes de la primera consulta", async () => {
    const a = read([
      card("inicio", ["type: start", "workflow: a.ciclo"]),
      card("llamar", ["type: call", "workflow: b.ciclo", "output: datos"]),
    ], [edge("inicio", "llamar")]);
    const b = read([
      card("inicio", ["type: start", "workflow: b.ciclo"]),
      card("volver", ["type: call", "workflow: a.ciclo", "output: datos"]),
    ], [edge("inicio", "volver")]);
    let executions = 0;
    const run = runner({
      workflows: { "a.ciclo": { graph: a, start: "inicio" }, "b.ciclo": { graph: b, start: "inicio" } },
      execute: () => { executions++; return Promise.resolve({ rows: [] }); },
    });
    const failure = await run("a.ciclo", undefined, [{ key: "a.ciclo", name: "a.ciclo" }], { used: 0, max: 50 }, "")
      .then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error de ciclo.");
    expect(failure.message).toContain("Llamada circular: a.ciclo → b.ciclo → a.ciclo");
    expect(executions).toBe(0);
  });

  test("la profundidad de llamadas tiene un límite", () => {
    const stack = [{ key: "a", name: "a" }, { key: "b", name: "b" }, { key: "c", name: "c" }];
    expect(() => enterCall(stack, { key: "d", name: "d" }))
      .toThrow("hasta 3 workflows encadenados: a → b → c → d");
    withLocale("en", () => {
      expect(() => enterCall(stack, { key: "d", name: "d" }))
        .toThrow("up to 3 chained workflows: a → b → c → d");
    });
  });

  test("el fallo de un subworkflow nombra el nodo donde ocurrió", async () => {
    const child = read([
      card("inicio", ["type: start", "workflow: b.fallo"]),
      card("consulta", ["type: tool", "tool: EXAMPLE_LIST"]),
      card("salida", ["type: return", "name: datos"]),
    ], [edge("inicio", "consulta"), edge("consulta", "salida")]);
    const parent = read([
      card("inicio", ["type: start", "workflow: a.fallo"]),
      card("contar", ["type: call", "label: contar", "workflow: b.fallo", "output: datos"]),
    ], [edge("inicio", "contar")]);
    const run = runner({
      workflows: { "a.fallo": { graph: parent, start: "inicio" }, "b.fallo": { graph: child, start: "inicio" } },
      execute: () => Promise.reject(new Error("sin permiso")),
    });
    const failure = await run("a.fallo", undefined, [{ key: "a.fallo", name: "a.fallo" }], { used: 0, max: 50 }, "")
      .then(() => undefined, (error: unknown) => error);
    if (!(failure instanceof Error)) throw new Error("Se esperaba un error anidado.");
    expect(failure.message).toBe("contar › consulta: sin permiso");
  });

  test("el Canvas de ejemplo llama con 60 días y deja los archivados", async () => {
    const root = resolve(import.meta.dir, "../../__fixtures__/workflows");
    const load = (path: string) =>
      readWorkflowGraph(JSON.parse(readFileSync(resolve(root, path), "utf8")) as unknown, Bun.YAML.parse);
    const example = load("repositorios-archivados.workflow");
    const called = load("repositorios-sin-actividad.workflow");
    const archived = {
      full_name: "viejo/archivado", archived: true, pushed_at: "2025-01-01T00:00:00Z", html_url: "https://github.com/v",
    };
    const active = {
      full_name: "nuevo/activo", archived: false, pushed_at: "2025-02-01T00:00:00Z", html_url: "https://github.com/n",
    };
    const calls: unknown[] = [];
    const state = recorded();
    const run = (
      graph: ReturnType<typeof read>, start: string, params: Record<string, unknown> | undefined,
      stack: CallFrame[], budget: RequestBudget,
    ): Promise<Map<string, WorkflowResult>> => runWorkflow(graph, start, {
      update: (id, value) => { if (graph === example) state.update(id, value); },
      budget,
      execute: (_node, args) => { calls.push(args); return Promise.resolve({ repositories: [archived, active] }); },
      call: (workflow, inputs) => {
        expect(workflow).toBe("github.repositorios-sin-actividad");
        return run(called, "inicio", inputs, enterCall(stack, { key: workflow, name: workflow }), budget)
          .then((results) => ({ results }));
      },
    }, params);
    await run(example, "inicio", undefined, [{ key: "ejemplo", name: "ejemplo" }], { used: 0, max: 50 });
    expect(calls).toEqual([{ page: 1, per_page: 100 }]);
    expect(state.payload("resultado")).toEqual([archived]);
  });
});
