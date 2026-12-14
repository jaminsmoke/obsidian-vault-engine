import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../core/i18n";
import { WORKFLOW_FENCE_LANG } from "../../shared/fence";
import { readWorkflowGraph } from "../../kismet/document/graph";
import { MAX_DELAY_MS } from "../../kismet/nodes/families/control/parse";
import { MAX_WORKFLOW_STEPS, runWorkflow, type WorkflowNodeState, type WorkflowRuntime } from "./run";
import { isFatal, wait } from "./wait";

type Edge = { fromNode: string; toNode: string; label?: string };
type DataEdge = { from: string; fromPin: string; to: string; toPin: string };

function card(id: string, lines: string[]) {
  return { id: `canvas-${id}`, type: "text", text: ["```" + WORKFLOW_FENCE_LANG, `id: ${id}`, ...lines, "```"].join("\n") };
}

function edge(from: string, to: string, label?: string): Edge {
  return { fromNode: `canvas-${from}`, toNode: `canvas-${to}`, label };
}

function read(nodes: ReturnType<typeof card>[], edges: Edge[], data: DataEdge[] = []) {
  const wires = data.map((wire, index) => ({
    id: `d${index}`, fromNode: `canvas-${wire.from}`, fromPin: wire.fromPin, toNode: `canvas-${wire.to}`, toPin: wire.toPin,
  }));
  return readWorkflowGraph({ nodes, edges: [...edges, ...wires] }, Bun.YAML.parse);
}

async function failure(promise: Promise<unknown>): Promise<Error> {
  try {
    await promise;
  } catch (error) {
    return error as Error;
  }
  throw new Error("se esperaba un fallo");
}

/** Runtime que anota cada herramienta ejecutada como `tool:arg`. */
function runtime(extra: Partial<WorkflowRuntime> = {}) {
  const log: string[] = [];
  const states = new Map<string, WorkflowNodeState>();
  const value: WorkflowRuntime = {
    update: (id, state) => { states.set(id, state); },
    execute: async (node, args) => {
      await Promise.resolve();
      const shown = JSON.stringify(args.v ?? null);
      log.push(`${node.id}:${shown}`);
      if (args.v === "boom") throw new Error("explotó");
      return args.v;
    },
    ...extra,
  };
  return { log, states, runtime: value };
}

function tool(id: string, v = "{{item}}"): ReturnType<typeof card> {
  return card(id, ["type: tool", "tool: EXAMPLE", "args:", `  v: "${v}"`]);
}

// `wait` usa los temporizadores de `window` (popouts de Obsidian).
(globalThis as { window: typeof globalThis }).window = globalThis;

describe("familia Control en ejecución (P260)", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("ForEach recorre el Cuerpo por elemento con Elemento e Índice y después Completado", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [a, b, c]"]),
      card("recorrer", ["type: for", "mode: each"]),
      tool("cuerpo"),
      card("indice", ["type: tool", "tool: EXAMPLE", "args:", "  v: 0"]),
      card("fin", ["type: tool", "tool: EXAMPLE", "args:", "  v: fin"]),
      card("salida", ["type: return", "name: todo"]),
    ], [
      edge("inicio", "recorrer"), edge("recorrer", "cuerpo", "Cuerpo"), edge("cuerpo", "indice"),
      edge("recorrer", "salida", "Completado"),
    ], [
      { from: "recorrer", fromPin: "index", to: "indice", toPin: "data-in" },
    ]);
    const run = runtime();
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(['cuerpo:"a"', "indice:0", 'cuerpo:"b"', "indice:0", 'cuerpo:"c"', "indice:0"]);
    expect(results.get("todo")?.data).toEqual(["a", "b", "c"]);
    expect(run.states.get("fin")?.status).toBe("skipped");
  });

  test("los pines Elemento e Índice llegan por cable a cada pasada", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [x, y]"]),
      card("recorrer", ["type: for", "mode: each", "element: String"]),
      card("guardar", ["type: return", "name: ultimo"]),
      card("pos", ["type: return", "name: indice"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "guardar", "body"), edge("guardar", "pos")], [
      { from: "recorrer", fromPin: "item", to: "guardar", toPin: "data-in" },
      { from: "recorrer", fromPin: "index", to: "pos", toPin: "data-in" },
    ]);
    const results = await runWorkflow(graph, "inicio", runtime().runtime);
    expect(results.get("ultimo")?.data).toBe("y");
    expect(results.get("indice")?.data).toBe(1);
  });

  test("ForEach vacío no ejecuta el Cuerpo y sigue por Completado", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: []"]),
      card("recorrer", ["type: for", "mode: each"]),
      tool("cuerpo"),
      card("salida", ["type: return", "name: lista"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "cuerpo", "body"), edge("recorrer", "salida", "completed")]);
    const run = runtime();
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual([]);
    expect(results.get("lista")?.data).toEqual([]);
    expect(run.states.get("recorrer")).toMatchObject({ status: "done", count: 0 });
  });

  test("ForEach toma la lista del pin Lista o de la ruta", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: {repos: [1, 2]}"]),
      card("recorrer", ["type: for", "mode: each", "path: repos"]),
      tool("cuerpo"),
    ], [edge("inicio", "recorrer"), edge("recorrer", "cuerpo", "body")]);
    const run = runtime();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(["cuerpo:1", "cuerpo:2"]);

    const wired = read([
      card("inicio", ["type: start", "value: nada"]),
      card("lista", ["type: data", "op: parse-json", "values: { text: '[7, 8, 9]' }"]),
      card("recorrer", ["type: for", "mode: each"]),
      tool("cuerpo"),
    ], [edge("inicio", "recorrer"), edge("recorrer", "cuerpo", "body")], [
      { from: "lista", fromPin: "value", to: "recorrer", toPin: "list" },
    ]);
    const second = runtime();
    await runWorkflow(wired, "inicio", second.runtime);
    expect(second.log).toEqual(["cuerpo:7", "cuerpo:8", "cuerpo:9"]);
  });

  test("Break sale del bucle y Continue salta al siguiente elemento", async () => {
    const nodes = (kind: "break" | "continue") => read([
      card("inicio", ["type: start", "value: [1, 2, 3, 4]"]),
      card("recorrer", ["type: for", "mode: each"]),
      card("es-dos", ["type: if", "op: eq", "value: 2"]),
      card("salto", [`type: ${kind}`]),
      tool("cuerpo"),
      card("salida", ["type: return", "name: fin"]),
    ], [
      edge("inicio", "recorrer"), edge("recorrer", "es-dos", "Cuerpo"),
      edge("es-dos", "salto", "Sí"), edge("es-dos", "cuerpo", "No"),
      edge("recorrer", "salida", "Completado"),
    ]);
    const broken = runtime();
    const results = await runWorkflow(nodes("break"), "inicio", broken.runtime);
    expect(broken.log).toEqual(["cuerpo:1"]);
    expect(results.get("fin")?.data).toEqual([1, 2, 3, 4]);
    const skipped = runtime();
    await runWorkflow(nodes("continue"), "inicio", skipped.runtime);
    expect(skipped.log).toEqual(["cuerpo:1", "cuerpo:3", "cuerpo:4"]);
  });

  test("bucles anidados: Break solo corta el ForEach interior", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [[1, 2, 3], [4, 5]]"]),
      card("filas", ["type: for", "mode: each"]),
      card("celdas", ["type: for", "mode: each"]),
      card("tope", ["type: if", "op: gte", "value: 2"]),
      card("salir", ["type: break"]),
      tool("celda"),
      card("fila", ["type: tool", "tool: EXAMPLE", "args:", "  v: fila"]),
    ], [
      edge("inicio", "filas"), edge("filas", "celdas", "body"), edge("celdas", "tope", "body"),
      edge("tope", "salir", "Sí"), edge("tope", "celda", "No"), edge("celdas", "fila", "completed"),
    ]);
    const run = runtime();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(["celda:1", 'fila:"fila"', 'fila:"fila"']);
  });

  test("Break fuera de un ForEach se rechaza al leer y al ejecutar", async () => {
    expect(() => read([
      card("inicio", ["type: start"]),
      card("salir", ["type: break"]),
    ], [edge("inicio", "salir")])).toThrow("salir solo puede ir dentro del cuerpo de un ForEach.");
    expect(() => read([
      card("inicio", ["type: start", "value: [1]"]),
      card("recorrer", ["type: for", "mode: each"]),
      card("seguir", ["type: continue"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "seguir", "completed")])).toThrow("seguir solo puede ir dentro");
    // Suelto (sin flujo) no se ejecuta: el editor lo admite.
    expect(() => read([card("inicio", ["type: start"]), card("salir", ["type: break"])], [])).not.toThrow();
    // Bajo un `for` de lote tampoco hay bucle explícito.
    expect(() => read([
      card("inicio", ["type: start", "value: [1]"]),
      card("lote", ["type: for"]),
      card("salir", ["type: break"]),
    ], [edge("inicio", "lote"), edge("lote", "salir")])).toThrow("solo puede ir dentro");
  });

  test("el for de lote conserva el comportamiento de siempre", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [{id: 4}, {id: 9}]"]),
      card("recorrer", ["type: for"]),
      tool("detalle", "{{item.id}}"),
      card("salida", ["type: return", "name: ids"]),
    ], [edge("inicio", "recorrer"), edge("recorrer", "detalle"), edge("detalle", "salida")]);
    const run = runtime();
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(["detalle:4", "detalle:9"]);
    expect(results.get("ids")?.data).toEqual([4, 9]);
  });

  test("if decide con el pin Condición (Boolean); sin cable, como siempre", async () => {
    const build = (negated: string) => read([
      card("inicio", ["type: start", "value: dato"]),
      card("flag", ["type: data", "op: not", `values: { a: ${negated} }`]),
      card("cond", ["type: if", "op: exists"]),
      card("si", ["type: return", "name: si"]),
      card("no", ["type: return", "name: no"]),
    ], [edge("inicio", "cond"), edge("cond", "si", "Sí"), edge("cond", "no", "No")], [
      { from: "flag", fromPin: "result", to: "cond", toPin: "condition" },
    ]);
    const yes = await runWorkflow(build("false"), "inicio", runtime().runtime);
    expect([...yes.keys()]).toEqual(["si"]);
    expect(yes.get("si")?.data).toBe("dato");
    const no = await runWorkflow(build("true"), "inicio", runtime().runtime);
    expect([...no.keys()]).toEqual(["no"]);
    // Sin cable, el if de siempre (exists sobre el dato).
    const plain = read([
      card("inicio", ["type: start", "value: dato"]),
      card("cond", ["type: if", "op: exists"]),
      card("si", ["type: return", "name: si"]),
    ], [edge("inicio", "cond"), edge("cond", "si", "Sí")]);
    expect([...(await runWorkflow(plain, "inicio", runtime().runtime)).keys()]).toEqual(["si"]);
  });

  test("Switch va al caso que coincide (texto o número) y a Otro si no", async () => {
    const build = (start: string) => read([
      card("inicio", ["type: start", `value: {estado: ${start}}`]),
      card("segun", ["type: switch", "path: estado", "cases: [abierto, 2]"]),
      card("a", ["type: return", "name: a"]),
      card("b", ["type: return", "name: b"]),
      card("otro", ["type: return", "name: otro"]),
    ], [
      edge("inicio", "segun"), edge("segun", "a", "case-0"), edge("segun", "b", "2"), edge("segun", "otro", "Otro"),
    ]);
    expect([...(await runWorkflow(build("abierto"), "inicio", runtime().runtime)).keys()]).toEqual(["a"]);
    expect([...(await runWorkflow(build('"2"'), "inicio", runtime().runtime)).keys()]).toEqual(["b"]);
    expect([...(await runWorkflow(build("cerrado"), "inicio", runtime().runtime)).keys()]).toEqual(["otro"]);
    expect([...(await runWorkflow(build("null"), "inicio", runtime().runtime)).keys()]).toEqual(["otro"]);
    const error = await failure(runWorkflow(build("{x: 1}"), "inicio", runtime().runtime));
    expect(error.message).toBe("El valor de segun debe ser texto o número.");
  });

  test("Switch con el pin Valor y Switch sobre un lote reparte por caso", async () => {
    const wired = read([
      card("inicio", ["type: start", "value: dato"]),
      card("clave", ["type: data", "op: to-number", "values: { value: '7' }"]),
      card("segun", ["type: switch", "cases: [5, 7]"]),
      card("siete", ["type: return", "name: siete"]),
    ], [edge("inicio", "segun"), edge("segun", "siete", "case-1")], [
      { from: "clave", fromPin: "result", to: "segun", toPin: "value" },
    ]);
    expect((await runWorkflow(wired, "inicio", runtime().runtime)).get("siete")?.data).toBe("dato");
    const batch = read([
      card("inicio", ["type: start", "value: [{t: a}, {t: b}, {t: a}, {t: z}]"]),
      card("lote", ["type: for"]),
      card("segun", ["type: switch", "path: t", "cases: [a, b]"]),
      card("a", ["type: return", "name: a"]),
      card("otro", ["type: return", "name: otro"]),
    ], [edge("inicio", "lote"), edge("lote", "segun"), edge("segun", "a", "a"), edge("segun", "otro", "default")]);
    const results = await runWorkflow(batch, "inicio", runtime().runtime);
    expect(results.get("a")?.data).toEqual([{ t: "a" }, { t: "a" }]);
    expect(results.get("otro")?.data).toEqual([{ t: "z" }]);
  });

  test("Sequence ejecuta sus salidas en orden, aunque las aristas estén desordenadas", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: x"]),
      card("pasos", ["type: sequence", "count: 3"]),
      tool("uno", "1"), tool("dos", "2"), tool("tres", "3"),
    ], [
      edge("inicio", "pasos"), edge("pasos", "tres", "then-2"), edge("pasos", "uno", "then-0"), edge("pasos", "dos", "then-1"),
    ]);
    const run = runtime();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(['uno:"1"', 'dos:"2"', 'tres:"3"']);
  });

  test("Delay espera los ms indicados, valida el tope y se cancela al detener", async () => {
    const build = (ms: string) => read([
      card("inicio", ["type: start", "value: x"]),
      card("esperar", ["type: delay", ...ms ? [`ms: ${ms}`] : []]),
      card("fin", ["type: return", "name: fin"]),
    ], [edge("inicio", "esperar"), edge("esperar", "fin")]);
    const waited: number[] = [];
    const fake = runtime({ wait: async (ms) => { waited.push(ms); await Promise.resolve(); } });
    expect((await runWorkflow(build("250"), "inicio", fake.runtime)).get("fin")?.data).toBe("x");
    await runWorkflow(build(""), "inicio", fake.runtime);
    expect(waited).toEqual([250, 1000]);
    expect(() => build(String(MAX_DELAY_MS + 1))).toThrow(`entre 0 y ${MAX_DELAY_MS}`);
    expect(() => build("-5")).toThrow("número entero de milisegundos");

    const controller = new AbortController();
    const pending = runWorkflow(build("60000"), "inicio", runtime({ signal: controller.signal }).runtime);
    controller.abort();
    const error = await failure(pending);
    expect(error.message).toBe("Ejecución detenida.");
    expect(isFatal(error)).toBe(true);
  });

  test("Delay con el pin de milisegundos y la espera real cancelable", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: x"]),
      card("ms", ["type: data", "op: to-number", "values: { value: '120000' }"]),
      card("esperar", ["type: delay"]),
    ], [edge("inicio", "esperar")], [{ from: "ms", fromPin: "result", to: "esperar", toPin: "ms" }]);
    const error = await failure(runWorkflow(graph, "inicio", runtime({ wait: async () => { await Promise.resolve(); } }).runtime));
    expect(error.message).toContain("entre 0 y 60000");

    const started = Date.now();
    await wait(5);
    expect(Date.now() - started).toBeGreaterThanOrEqual(4);
    const controller = new AbortController();
    const pending = wait(60_000, controller.signal);
    controller.abort();
    expect((await failure(pending)).message).toBe("Ejecución detenida.");
    expect((await failure(wait(10, controller.signal))).message).toBe("Ejecución detenida.");
  });

  test("Try / Catch: sin error va por Intentar y Completado", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: ok"]),
      card("intentar", ["type: try"]),
      tool("riesgo"), tool("plan-b", "b"),
      card("fin", ["type: return", "name: fin"]),
    ], [
      edge("inicio", "intentar"), edge("intentar", "riesgo", "Intentar"), edge("intentar", "plan-b", "Error"),
      edge("intentar", "fin", "Completado"),
    ]);
    const run = runtime();
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(['riesgo:"ok"']);
    expect(results.get("fin")?.data).toBe("ok");
  });

  test("Try / Catch: un fallo sigue por Error con el Mensaje y después Completado", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: boom"]),
      card("intentar", ["type: try"]),
      tool("riesgo"),
      card("mensaje", ["type: return", "name: mensaje"]),
      card("fin", ["type: return", "name: fin"]),
    ], [
      edge("inicio", "intentar"), edge("intentar", "riesgo", "try"), edge("intentar", "mensaje", "catch"),
      edge("intentar", "fin", "completed"),
    ], [{ from: "intentar", fromPin: "error", to: "mensaje", toPin: "data-in" }]);
    const run = runtime();
    const results = await runWorkflow(graph, "inicio", run.runtime);
    expect(results.get("mensaje")?.data).toBe("riesgo: explotó");
    expect(results.get("fin")?.data).toBe("boom");
    expect(run.states.get("riesgo")?.status).toBe("error");
  });

  test("Try dentro de un ForEach captura por elemento y el bucle sigue", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [a, boom, c]"]),
      card("recorrer", ["type: for", "mode: each"]),
      card("intentar", ["type: try"]),
      tool("riesgo"),
      card("aviso", ["type: tool", "tool: EXAMPLE", "args:", "  v: aviso"]),
    ], [
      edge("inicio", "recorrer"), edge("recorrer", "intentar", "body"),
      edge("intentar", "riesgo", "try"), edge("intentar", "aviso", "catch"),
    ]);
    const run = runtime();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(['riesgo:"a"', 'riesgo:"boom"', 'aviso:"aviso"', 'riesgo:"c"']);
  });

  test("Break dentro de un Try atraviesa la captura y corta el bucle", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [1, 2]"]),
      card("recorrer", ["type: for", "mode: each"]),
      card("intentar", ["type: try"]),
      tool("cuerpo"),
      card("salir", ["type: break"]),
      tool("aviso", "aviso"),
    ], [
      edge("inicio", "recorrer"), edge("recorrer", "intentar", "body"),
      edge("intentar", "cuerpo", "try"), edge("cuerpo", "salir"), edge("intentar", "aviso", "catch"),
    ]);
    const run = runtime();
    await runWorkflow(graph, "inicio", run.runtime);
    expect(run.log).toEqual(["cuerpo:1"]);
  });

  test("los límites de ejecución siguen mandando dentro de bucles y no los captura Try", async () => {
    const graph = read([
      card("inicio", ["type: start", "value: [1, 2, 3, 4]"]),
      card("recorrer", ["type: for", "mode: each"]),
      card("intentar", ["type: try"]),
      tool("cuerpo"),
      tool("aviso", "aviso"),
    ], [
      edge("inicio", "recorrer"), edge("recorrer", "intentar", "body"),
      edge("intentar", "cuerpo", "try"), edge("intentar", "aviso", "catch"),
    ]);
    const run = runtime({ budget: { used: 0, max: 2 } });
    const error = await failure(runWorkflow(graph, "inicio", run.runtime));
    expect(error.message).toContain("2");
    expect(isFatal(error)).toBe(true);
    expect(run.log).toEqual(["cuerpo:1", "cuerpo:2"]);
  });

  test("bucles anidados enormes chocan con el límite de pasos", async () => {
    const rows = JSON.stringify(Array.from({ length: 120 }, () => Array.from({ length: 100 }, (_, index) => index)));
    const graph = read([
      card("inicio", ["type: start", `value: ${rows}`]),
      card("filas", ["type: for", "mode: each"]),
      card("celdas", ["type: for", "mode: each"]),
      card("nada", ["type: sequence"]),
    ], [edge("inicio", "filas"), edge("filas", "celdas", "body"), edge("celdas", "nada", "body")]);
    const error = await failure(runWorkflow(graph, "inicio", runtime().runtime));
    expect(error.message).toBe(`La ejecución superó el límite de ${MAX_WORKFLOW_STEPS} pasos (bucles demasiado grandes).`);
    expect(isFatal(error)).toBe(true);
  });

  test("una señal ya abortada detiene la ejecución antes del primer paso", async () => {
    const graph = read([card("inicio", ["type: start"])], []);
    const controller = new AbortController();
    controller.abort();
    const error = await failure(runWorkflow(graph, "inicio", runtime({ signal: controller.signal }).runtime));
    expect(error.message).toBe("Ejecución detenida.");
  });
});
