import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { parseDataviewSettings } from "./families/call/parse";
import { ifOperators, ifValueFromText, parseIfSettings } from "./families/control/parse";
import { parseWorkflowNode } from "./parse";

describe("parseIfSettings", () => {
  test("exige un objeto", () => {
    withLocale("es", () => {
      expect(() => parseIfSettings("x", "nodo")).toThrow(
        "Se esperaba un objeto en nodo.",
      );
    });
  });

  test("exige un operador conocido", () => {
    withLocale("es", () => {
      expect(() => parseIfSettings({ op: "between" }, "nodo")).toThrow(
        "Operador de if inválido en nodo.",
      );
    });
  });

  test("older-than-days exige un umbral no negativo", () => {
    withLocale("es", () => {
      expect(() =>
        parseIfSettings({ op: "older-than-days", value: "5" }, "nodo"),
      ).toThrow("El umbral de días en nodo debe ser un número mayor o igual a cero.");
      expect(() =>
        parseIfSettings({ op: "older-than-days", value: -1 }, "nodo"),
      ).toThrow("El umbral de días en nodo debe ser un número mayor o igual a cero.");
    });
  });

  test("older-than-days acepta una referencia a un parámetro", () => {
    expect(
      parseIfSettings({ op: "older-than-days", value: "{{ input.dias }}" }, "nodo"),
    ).toEqual({ path: undefined, op: "older-than-days", value: "{{ input.dias }}" });
  });

  test("existe sin valor no necesita value", () => {
    expect(parseIfSettings({ op: "exists" }, "nodo")).toEqual({
      path: undefined,
      op: "exists",
      value: undefined,
    });
  });

  test("el resto de operadores exigen valor", () => {
    withLocale("es", () => {
      expect(() => parseIfSettings({ op: "eq" }, "nodo")).toThrow(
        "Falta value en nodo.",
      );
    });
  });
});

describe("ifValueFromText", () => {
  test("exists no guarda valor", () => {
    expect(ifValueFromText("exists", "algo")).toBeUndefined();
  });

  test("vacío devuelve undefined", () => {
    expect(ifValueFromText("eq", "   ")).toBeUndefined();
  });

  test("convierte booleanos y números", () => {
    expect(ifValueFromText("eq", "true")).toBe(true);
    expect(ifValueFromText("eq", "false")).toBe(false);
    expect(ifValueFromText("eq", "42")).toBe(42);
    expect(ifValueFromText("eq", "-3.5")).toBe(-3.5);
  });

  test("deja el texto tal cual", () => {
    expect(ifValueFromText("eq", " hola ")).toBe("hola");
    expect(ifValueFromText("eq", "1abc")).toBe("1abc");
  });
});

describe("parseDataviewSettings", () => {
  test("aplica defaults y normaliza el origen", () => {
    expect(parseDataviewSettings({ query: "LIST" }, "d")).toEqual({
      query: "LIST",
      origin: undefined,
      limit: 100,
    });
    expect(parseDataviewSettings({ query: "LIST", limit: 5, origin: " Notas/Hoy.md " }, "d"))
      .toEqual({ query: "LIST", origin: "Notas/Hoy.md", limit: 5 });
  });

  test("exige consulta y un límite válido", () => {
    withLocale("es", () => {
      expect(() => parseDataviewSettings({ query: "  " }, "d")).toThrow(
        "Falta la consulta de Dataview en d.",
      );
      expect(() => parseDataviewSettings({ query: "LIST", limit: 0 }, "d")).toThrow(
        "limit debe ser un entero entre 1 y 2000.",
      );
    });
  });
});

describe("parseWorkflowNode", () => {
  test("exige un objeto y un id válido", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowNode(null)).toThrow("Se esperaba un nodo en YAML.");
      expect(() => parseWorkflowNode({ type: "start" })).toThrow(
        "Cada nodo necesita un id de letras, números, guiones o guiones bajos.",
      );
      expect(() => parseWorkflowNode({ id: "-x", type: "start" })).toThrow(
        "Cada nodo necesita un id de letras, números, guiones o guiones bajos.",
      );
    });
  });

  test("parsea el nodo de inicio con workflow y parámetros", () => {
    expect(
      parseWorkflowNode({
        id: "inicio",
        label: "Inicio",
        type: "start",
        workflow: "github.repos",
        inputs: { dias: { type: "number", default: 30 } },
      }),
    ).toEqual({
      id: "inicio",
      label: "Inicio",
      type: "event",
      event: "manual",
      legacyStart: true,
      value: undefined,
      workflow: "github.repos",
      inputs: { dias: { type: "number", default: 30, min: undefined, max: undefined } },
    });
  });

  test("parsea un evento manual, page-open, file-open y custom; rechaza otros", () => {
    expect(parseWorkflowNode({ id: "e", type: "event", event: "manual" })).toMatchObject({
      type: "event",
      event: "manual",
      legacyStart: false,
    });
    expect(parseWorkflowNode({ id: "e", type: "event", event: "page-open" })).toMatchObject({
      type: "event",
      event: "page-open",
    });
    expect(parseWorkflowNode({
      id: "e", type: "event", event: "file-open", match: "Notas/**",
    })).toMatchObject({ type: "event", event: "file-open", match: "Notas/**" });
    expect(parseWorkflowNode({
      id: "e", type: "event", event: "custom", name: "revision-semanal",
    })).toMatchObject({ type: "event", event: "custom", name: "revision-semanal" });
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "e", type: "event" })).toThrow(
        "Falta event en e.",
      );
      expect(() => parseWorkflowNode({ id: "e", type: "event", event: "custom" }))
        .toThrow("El evento e necesita un nombre (name) válido.");
      expect(() => parseWorkflowNode({ id: "e", type: "event", event: "file-open" }))
        .toThrow("El evento file-open e necesita un match");
      expect(() => parseWorkflowNode({ id: "e", type: "event", event: "cron" }))
        .toThrow("El evento «cron» no está soportado en e.");
    });
  });

  test("parsea file-modify con debounce por defecto y en segundos o con unidad (P244)", () => {
    expect(parseWorkflowNode({ id: "e", type: "event", event: "file-modify", match: "#diario" }))
      .toMatchObject({ event: "file-modify", match: "#diario", debounce: 3000 });
    expect(parseWorkflowNode({ id: "e", type: "event", event: "file-modify", match: "#d", debounce: 10 }))
      .toMatchObject({ debounce: 10000 });
    expect(parseWorkflowNode({ id: "e", type: "event", event: "file-modify", match: "#d", debounce: "1500ms" }))
      .toMatchObject({ debounce: 1500 });
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "e", type: "event", event: "file-modify" })).toThrow("match");
      expect(() => parseWorkflowNode({ id: "e", type: "event", event: "file-modify", match: "#d", debounce: "0s" }))
        .toThrow("debounce");
    });
  });

  test("parsea interval con every en minutos y mínimo de 1 minuto (P244)", () => {
    expect(parseWorkflowNode({ id: "e", type: "event", event: "interval", every: 15 }))
      .toMatchObject({ event: "interval", every: 15 * 60_000 });
    expect(parseWorkflowNode({ id: "e", type: "event", event: "interval", every: "2h" }))
      .toMatchObject({ every: 2 * 3_600_000 });
    expect(() => parseWorkflowNode({ id: "e", type: "event", event: "interval" })).toThrow();
    expect(() => parseWorkflowNode({ id: "e", type: "event", event: "interval", every: "30s" })).toThrow();
  });

  test("parsea schedule con hora HH:MM y días opcionales (P244)", () => {
    expect(parseWorkflowNode({ id: "e", type: "event", event: "schedule", time: "9:05" }))
      .toMatchObject({ event: "schedule", time: "09:05" });
    expect(parseWorkflowNode({ id: "e", type: "event", event: "schedule", time: "18:30", days: ["mon", "fri"] }))
      .toMatchObject({ time: "18:30", days: ["mon", "fri"] });
    expect(() => parseWorkflowNode({ id: "e", type: "event", event: "schedule" })).toThrow();
    expect(() => parseWorkflowNode({ id: "e", type: "event", event: "schedule", time: "25:00" })).toThrow();
    expect(() => parseWorkflowNode({ id: "e", type: "event", event: "schedule", time: "09:00", days: ["lunes"] }))
      .toThrow();
  });

  test("parsea variables del evento y el nodo set", () => {
    expect(parseWorkflowNode({
      id: "e", type: "event", event: "manual",
      vars: { total: { type: "number", default: 3 } },
    })).toMatchObject({
      vars: { total: { type: "number", default: 3, min: undefined, max: undefined } },
    });
    expect(parseWorkflowNode({ id: "v", type: "set", name: "total", value: "{{input.x}}" }))
      .toEqual({ id: "v", label: undefined, type: "set", name: "total", value: "{{input.x}}" });
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "v", type: "set", name: "-x", value: 1 }))
        .toThrow("El nodo v necesita un nombre de variable válido.");
      expect(() => parseWorkflowNode({ id: "g", type: "get", name: "Mal" }))
        .toThrow("El nodo g necesita un nombre de variable válido.");
    });
    // P257: `set` sin `value` es válido si llega por cable (lo comprueba el grafo).
    expect(parseWorkflowNode({ id: "v", type: "set", name: "total" }))
      .toEqual({ id: "v", label: undefined, type: "set", name: "total" });
    expect(parseWorkflowNode({ id: "g", type: "get", name: "total", label: "Total" }))
      .toEqual({ id: "g", label: "Total", type: "get", name: "total" });
  });

  test("parsea el nodo de salida", () => {
    expect(
      parseWorkflowNode({ id: "fin", type: "return", name: "repos" }),
    ).toMatchObject({ type: "return", name: "repos" });
  });

  test("la llamada exige workflow y valida la salida", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "c", type: "call" })).toThrow(
        "Falta el identificador del workflow en c.",
      );
      expect(() =>
        parseWorkflowNode({ id: "c", type: "call", workflow: "a.b", with: "x" }),
      ).toThrow("with debe ser un objeto en c.");
      expect(() =>
        parseWorkflowNode({ id: "c", type: "call", workflow: "a.b", output: "X" }),
      ).toThrow("La salida elegida en c no es un nombre válido.");
    });
    expect(
      parseWorkflowNode({ id: "c", type: "call", workflow: "a.b", output: "repos" }),
    ).toEqual({
      id: "c",
      label: undefined,
      type: "call",
      workflow: "a.b",
      with: undefined,
      output: "repos",
    });
  });

  test("la tool exige slug y objetos de argumentos", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "t", type: "tool", tool: "gmail" })).toThrow(
        "Falta una herramienta válida en t.",
      );
      expect(() =>
        parseWorkflowNode({ id: "t", type: "tool", tool: "GMAIL_GET", args: "x" }),
      ).toThrow("args debe ser un objeto en t.");
      expect(() =>
        parseWorkflowNode({ id: "t", type: "tool", tool: "GMAIL_GET", paginate: "x" }),
      ).toThrow("paginate debe ser un objeto en t.");
      expect(() =>
        parseWorkflowNode({ id: "t", type: "tool", tool: "GMAIL_GET", paginate: {} }),
      ).toThrow("Falta paginate.path en t.");
    });
  });

  test("la tool aplica los topes de paginación y sus defaults", () => {
    expect(
      parseWorkflowNode({ id: "t", type: "tool", tool: "GMAIL_GET" }),
    ).toMatchObject({ type: "tool", tool: "GMAIL_GET", args: {}, paginate: undefined });
    expect(
      parseWorkflowNode({
        id: "t",
        type: "tool",
        tool: "GMAIL_GET",
        paginate: { path: "nextPageToken" },
      }),
    ).toMatchObject({
      paginate: { path: "nextPageToken", pageSize: 100, maxPages: 20 },
    });
    withLocale("es", () => {
      expect(() =>
        parseWorkflowNode({
          id: "t",
          type: "tool",
          tool: "GMAIL_GET",
          paginate: { path: "x", pageSize: 0 },
        }),
      ).toThrow("pageSize debe ser un entero entre 1 y 100.");
    });
  });

  test("parsea el nodo for", () => {
    expect(parseWorkflowNode({ id: "f", type: "for", path: "items" })).toEqual({
      id: "f",
      label: undefined,
      type: "for",
      path: "items",
    });
  });

  test("parsea dataview con consulta y límite", () => {
    expect(
      parseWorkflowNode({ id: "d", type: "dataview", query: "LIST FROM #libro", limit: 10 }),
    ).toEqual({
      id: "d",
      label: undefined,
      type: "dataview",
      query: "LIST FROM #libro",
      origin: undefined,
      limit: 10,
    });
    expect(parseWorkflowNode({ id: "d", type: "dataview", query: "LIST" }))
      .toMatchObject({ limit: 100 });
  });

  test("parsea el origen opcional de dataview", () => {
    expect(
      parseWorkflowNode({
        id: "d", type: "dataview", query: "LIST", origin: " Notas/Hoy.md ",
      }),
    ).toMatchObject({ origin: "Notas/Hoy.md" });
  });

  test("parsea templater con plantilla y opciones", () => {
    expect(
      parseWorkflowNode({
        id: "t", type: "templater", template: "Plantillas/Reunión.md",
        folder: "Reuniones", name: "{{item.titulo}}", open: true,
      }),
    ).toEqual({
      id: "t",
      label: undefined,
      type: "templater",
      template: "Plantillas/Reunión.md",
      folder: "Reuniones",
      name: "{{item.titulo}}",
      open: true,
    });
  });

  test("templater exige template y open booleano", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "t", type: "templater" })).toThrow(
        "Falta template en t.",
      );
      expect(() =>
        parseWorkflowNode({ id: "t", type: "templater", template: "x", open: "sí" }),
      ).toThrow("open debe ser true o false en t.");
    });
  });

  test("dataview exige consulta y un límite válido", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "d", type: "dataview" })).toThrow(
        "Falta la consulta de Dataview en d.",
      );
      expect(() =>
        parseWorkflowNode({ id: "d", type: "dataview", query: "LIST", limit: 0 }),
      ).toThrow("limit debe ser un entero entre 1 y 2000.");
    });
  });

  test("parsea el nodo if", () => {
    expect(
      parseWorkflowNode({ id: "i", type: "if", path: "x", op: "eq", value: 1 }),
    ).toEqual({ id: "i", label: undefined, type: "if", path: "x", op: "eq", value: 1 });
  });

  test("parsea print con columnas y sort", () => {
    expect(
      parseWorkflowNode({
        id: "p",
        type: "print",
        columns: [{ path: "name", label: "Nombre", format: "text", link: true }],
        sort: { path: "name", direction: "desc", as: "text" },
      }),
    ).toEqual({
      id: "p",
      label: undefined,
      type: "print",
      format: "auto",
      columns: [{ path: "name", label: "Nombre", format: "text", link: true }],
      item: undefined,
      link: undefined,
      sort: { path: "name", direction: "desc", as: "text" },
    });
  });

  test("print rechaza formato, columnas y sort inválidos", () => {
    withLocale("es", () => {
      expect(() =>
        parseWorkflowNode({ id: "p", type: "print", format: "pdf" }),
      ).toThrow("Formato de resultado inválido en p.");
      expect(() =>
        parseWorkflowNode({ id: "p", type: "print", columns: "x" }),
      ).toThrow("columns debe ser una lista en p.");
      expect(() =>
        parseWorkflowNode({ id: "p", type: "print", columns: [{ path: 2 }] }),
      ).toThrow("Cada columna de p necesita un path.");
      expect(() =>
        parseWorkflowNode({ id: "p", type: "print", sort: {} }),
      ).toThrow("Falta sort.path en p.");
      expect(() =>
        parseWorkflowNode({ id: "p", type: "print", sort: { path: "x", direction: "up" } }),
      ).toThrow("Orden inválido en p.");
    });
  });

  test("rechaza tipos de nodo desconocidos", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowNode({ id: "x", type: "loop" })).toThrow(
        "Tipo de nodo desconocido en x.",
      );
    });
  });

  test("los operadores declarados están completos", () => {
    expect([...ifOperators]).toEqual([
      "eq",
      "neq",
      "gt",
      "gte",
      "lt",
      "lte",
      "exists",
      "older-than-days",
    ]);
  });
});
