import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../core/i18n";
import { dataviewRows, runDataviewQuery } from "./dataview";

const consent = { integrations: { dataview: true } };

function appWith(api: unknown) {
  return {
    plugins: {
      plugins: { dataview: { api } },
      enabledPlugins: new Set(["dataview"]),
      manifests: {},
    },
  };
}

function link(path: string, display?: string) {
  return { path, display, embed: false, type: "file" };
}

function dateTime(iso: string) {
  return { isLuxonDateTime: true, toISO: () => iso };
}

async function rejection(promise: Promise<unknown>): Promise<Error> {
  const error = await promise.then(() => undefined, (reason: unknown) => reason);
  if (!(error instanceof Error)) throw new Error("Se esperaba un error.");
  return error;
}

describe("dataviewRows", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("convierte una tabla en filas con las cabeceras como claves", () => {
    const rows = dataviewRows({
      type: "table",
      headers: ["File", "due", "tags"],
      values: [
        [link("Notas/a.md", "A"), dateTime("2026-12-01T10:00:00.000Z"), ["x", "y"]],
        [link("Notas/b.md"), null, []],
      ],
    }, 10);
    expect(rows).toEqual([
      { File: "Notas/a.md", due: "2026-12-01T10:00:00.000Z", tags: ["x", "y"] },
      { File: "Notas/b.md", due: null, tags: [] },
    ]);
  });

  test("convierte una lista en filas con clave value", () => {
    expect(dataviewRows({ type: "list", values: [link("a.md"), "texto", 3] }, 10))
      .toEqual([{ value: "a.md" }, { value: "texto" }, { value: 3 }]);
  });

  test("respeta el límite de filas", () => {
    const values = [1, 2, 3, 4].map((value) => [value]);
    expect(dataviewRows({ type: "table", headers: ["n"], values }, 2))
      .toEqual([{ n: 1 }, { n: 2 }]);
    expect(dataviewRows({ type: "list", values: [1, 2, 3] }, 1)).toEqual([{ value: 1 }]);
  });

  test("normaliza objetos anidados, DataArray y referencias circulares", () => {
    const nested: Record<string, unknown> = { name: "nota" };
    nested.self = nested;
    const rows = dataviewRows({
      type: "table",
      headers: ["meta", "links"],
      values: [[nested, { values: [link("x.md")], array: () => [] }]],
    }, 10);
    expect(rows).toEqual([
      { meta: { name: "nota", self: "[…]" }, links: ["x.md"] },
    ]);
  });

  test("una tabla sin cabeceras conserva el índice de fila", () => {
    expect(dataviewRows({ type: "table", headers: [], values: [["x"]] }, 10))
      .toEqual([{ row: 0 }]);
  });

  test("convierte TASK en filas planas y aplana grupos", () => {
    const due = dateTime("2026-12-10T00:00:00.000Z");
    const rows = dataviewRows({
      type: "task",
      values: [
        {
          task: true, text: "Comprar", completed: false, path: "Notas/a.md",
          line: 3, tags: ["#casa"], due, link: link("Notas/a.md"),
        },
        {
          key: "Notas/b.md",
          rows: [
            {
              task: true, text: "Llamar", completed: true, path: "Notas/b.md",
              line: 8, tags: [], link: link("Notas/b.md"),
            },
            {
              key: "grupo",
              rows: [{
                task: true, text: "Enviar", completed: false, path: "Notas/c.md",
                line: 1, tags: ["#x"],
              }],
            },
          ],
        },
      ],
    }, 10);
    expect(rows).toEqual([
      {
        text: "Comprar", completed: false, path: "Notas/a.md", line: 3,
        tags: ["#casa"], due: "2026-12-10T00:00:00.000Z", link: "Notas/a.md",
      },
      {
        text: "Llamar", completed: true, path: "Notas/b.md", line: 8,
        tags: [], due: null, link: "Notas/b.md",
      },
      {
        text: "Enviar", completed: false, path: "Notas/c.md", line: 1,
        tags: ["#x"], due: null, link: null,
      },
    ]);
  });

  test("TASK aplica el límite después de aplanar", () => {
    const task = (text: string) => ({ task: true, text, completed: false, path: "a.md", line: 1 });
    const rows = dataviewRows({
      type: "task",
      values: [{ key: "grupo", rows: [task("uno"), task("dos")] }],
    }, 1);
    expect(rows).toEqual([{
      text: "uno", completed: false, path: "a.md", line: 1,
      tags: null, due: null, link: null,
    }]);
    expect(dataviewRows({ type: "task" }, 10)).toEqual([]);
  });

  test("rechaza resultados vacíos y tipos no soportados", () => {
    expect(() => dataviewRows(null, 10)).toThrow(
      "Dataview devolvió un resultado que no se puede leer.",
    );
    expect(() => dataviewRows({ type: "calendar", values: [] }, 10)).toThrow(
      "El nodo dataview solo admite LIST, TABLE y TASK (resultado: calendar).",
    );
    expect(dataviewRows({ type: "list" }, 10)).toEqual([]);
  });
});

describe("runDataviewQuery", () => {
  beforeEach(() => { setLocaleOverride("es"); });
  afterEach(() => { setLocaleOverride(null); });

  test("ejecuta la consulta con opt-in y convierte el resultado", async () => {
    const calls: { query: string; origin?: string }[] = [];
    const api = {
      tryQuery: async (query: string, origin?: string) => {
        calls.push({ query, origin });
        return { type: "table", headers: ["File"], values: [[link("a.md")]] };
      },
    };
    const rows = await runDataviewQuery(appWith(api), consent, " TABLE FROM \"\" ", {
      limit: 5, origin: "Workflows/probar.workflow",
    });
    expect(calls).toEqual([{ query: "TABLE FROM \"\"", origin: "Workflows/probar.workflow" }]);
    expect(rows).toEqual([{ File: "a.md" }]);
  });

  test("usa query() cuando el plugin no expone tryQuery y desenvuelve Result", async () => {
    const api = {
      query: async () => ({
        successful: true,
        value: { type: "list", values: [link("a.md")] },
      }),
    };
    expect(await runDataviewQuery(appWith(api), consent, "LIST", { limit: 5 }))
      .toEqual([{ value: "a.md" }]);
  });

  test("conserva el this de la API al ejecutar la consulta", async () => {
    const api = {
      prefix: "ok",
      tryQuery: async function (this: { prefix: string }) {
        return { type: "list", values: [this.prefix] };
      },
    };
    expect(await runDataviewQuery(appWith(api), consent, "LIST", { limit: 5 }))
      .toEqual([{ value: "ok" }]);
  });

  test("normaliza un wikilink como origen", async () => {
    const api = {
      tryQuery: async (_query: string, origin?: string) => ({
        type: "list",
        values: [origin],
      }),
    };
    expect(await runDataviewQuery(appWith(api), consent, "LIST", {
      limit: 5, origin: "[[Notas/Hoy#Tareas|Hoy]]",
    })).toEqual([{ value: "Notas/Hoy" }]);
    expect(await runDataviewQuery(appWith(api), consent, "LIST", {
      limit: 5, origin: " Notas/Ayer.md ",
    })).toEqual([{ value: "Notas/Ayer.md" }]);
  });

  test("sin consentimiento no toca la API", async () => {
    let called = false;
    const api = { tryQuery: async () => { called = true; } };
    const error = await rejection(runDataviewQuery(appWith(api), { integrations: {} }, "LIST"));
    expect(error.message).toContain("Dataview no está autorizado. Actívalo en Ajustes → Integraciones.");
    expect(called).toBe(false);
  });

  test("sin el plugin habilitado da un error local", async () => {
    const error = await rejection(
      runDataviewQuery({ plugins: { plugins: {} } }, consent, "LIST"),
    );
    expect(error.message).toContain("Dataview no está instalado o habilitado.");
  });

  test("envuelve el error de la consulta con el detalle del nodo", async () => {
    const api = { tryQuery: async () => { throw new Error("bad FROM"); } };
    const error = await rejection(runDataviewQuery(appWith(api), consent, "LIST FROM"));
    expect(error.message).toContain("Dataview no pudo ejecutar la consulta: bad FROM");
  });

  test("propaga el error de un Result fallido", async () => {
    const api = { query: async () => ({ successful: false, error: "sin índice" }) };
    const error = await rejection(
      runDataviewQuery(appWith(api), consent, "LIST", { limit: 5 }),
    );
    expect(error.message).toContain("sin índice");
  });

  test("una consulta vacía se rechaza antes de llamar a Dataview", async () => {
    const error = await rejection(
      runDataviewQuery(appWith({ tryQuery: async () => ({}) }), consent, "   "),
    );
    expect(error.message).toContain("La consulta de Dataview está vacía.");
  });
});
