// @ts-nocheck — happy-dom vs lib.dom tipados en el mismo proyecto de tsc.
import { Window } from "happy-dom";
import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../core/i18n";
import { parseWorkflowNode } from "../../nodes/parse";
import { SectionMemory } from "../ui/state";
import { scalarText, scalarValue } from "./collections";
import type { PropertyContext } from "./context";
import { controlProperties } from "./control";
import { dataProperties } from "./data";
import { eventProperties } from "./event";
import { outputProperties } from "./output";
import { variableProperties } from "./variable";

const happy = new Window({ url: "https://vault.local/" });
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

function render(raw: Record<string, unknown>, paint: (parent: HTMLElement, context: PropertyContext) => void) {
  const parent: HTMLElement = happy.document.body.appendChild(happy.document.createElement("div"));
  const saved: Array<Record<string, unknown>> = [];
  const node = parseWorkflowNode(raw);
  const start = { id: "inicio", type: "event", event: "manual", vars: { total: { type: "number" } } } as const;
  const graph = { nodes: new Map([["inicio", start]]), outgoing: new Map(), data: [], variables: {} };
  const context: PropertyContext = {
    node, raw, draft: { graph }, path: "a.workflow", memory: new SectionMemory(), lockable: [],
    plugin: { app: { vault: { getAllFolders: () => [], getMarkdownFiles: () => [] } } },
    start,
    parseYaml: (source) => Bun.YAML.parse(source), stringifyYaml: (value) => JSON.stringify(value),
    commit: (patch) => { saved.push(patch); return Promise.resolve(); },
  };
  paint(parent, context);
  const sections = [...parent.querySelectorAll("[data-detail-section]")].map((section: HTMLElement) => section.dataset.detailSection);
  /** Filas de primer nivel de una sección, en orden (propiedades y bloques). */
  const rows = (section: string) => [...parent.querySelectorAll(
    `[data-detail-section="${section}"] > .ve-details-group-body > .ve-details-prop, [data-detail-section="${section}"] > .ve-details-group-body > .ve-details-block`,
  )].map((row: HTMLElement) => row.dataset.detailKey ?? row.dataset.detailBlock);
  const labels = (section: string) => [...parent.querySelectorAll(
    `[data-detail-section="${section}"] > .ve-details-group-body > .ve-details-prop`,
  )].map((row: HTMLElement) => row.dataset.detailLabel);
  return { parent, saved, sections, rows, labels };
}

describe("orden canónico de las propiedades (P254)", () => {
  test("Evento: Disparo (Subtipo, campos propios, Workflow) y Datos (Parámetros, Variables, Valor inicial)", () => withLocale("es", () => {
    const view = render(
      { id: "inicio", type: "event", event: "schedule", time: "09:00", days: ["mon"], inputs: { n: { type: "number" } } },
      (parent, context) => eventProperties(parent, context),
    );
    expect(view.sections).toEqual(["event:trigger", "event:data"]);
    expect(view.rows("event:trigger")).toEqual(["event", "time", "days", "workflow"]);
    expect(view.labels("event:trigger")[0]).toBe("Subtipo");
    expect(view.rows("event:data")).toEqual(["event:inputs", "event:vars", "value"]);
    // Cada parámetro es un subbloque Nombre | Tipo | Valor predeterminado | Opciones.
    const sub = [...view.parent.querySelectorAll('[data-detail-block="event:inputs"] .ve-details-array-field')]
      .map((row: HTMLElement) => row.dataset.detailLabel);
    expect(sub).toEqual(["Nombre", "Tipo", "Valor predeterminado", "Opciones"]);
    expect(view.parent.querySelector('[data-detail-block="event:inputs"] .ve-details-array-index').textContent).toBe("n");
  }));

  test("Evento custom: el Nombre va tras el Workflow", () => withLocale("es", () => {
    const view = render({ id: "inicio", type: "event", event: "custom", name: "x", workflow: "w" }, eventProperties);
    expect(view.rows("event:trigger")).toEqual(["event", "workflow", "name"]);
  }));

  test("Control: Ruta, Operador, Valor; Recorrido: Ruta", () => withLocale("es", () => {
    const condition = render({ id: "c", type: "if", path: "x", op: "eq", value: 1 }, controlProperties);
    expect(condition.rows("if:control")).toEqual(["path", "op", "value"]);
    expect(condition.labels("if:control")).toEqual(["Ruta", "Operador", "Valor"]);
    const loop = render({ id: "r", type: "for" }, controlProperties);
    expect(loop.sections).toEqual(["for:control"]);
    expect(loop.rows("for:control")).toEqual(["mode", "path"]);
    const each = render({ id: "r", type: "for", mode: "each" }, controlProperties);
    expect(each.rows("for:control")).toEqual(["mode", "path", "element"]);
    expect(each.labels("for:control")).toEqual(["Modo", "Ruta", "Tipo de elemento"]);
  }));

  test("Switch, Sequence, Delay, Try y Break en Details (P260)", async () => {
    const choice = withLocale("es", () => render({ id: "s", type: "switch", path: "estado", cases: ["a", 2] }, controlProperties));
    expect(choice.sections).toEqual(["switch:control"]);
    expect(choice.rows("switch:control")).toEqual(["path", "cases"]);
    const cases = choice.parent.querySelector('[data-detail-key="cases"] input') as HTMLInputElement;
    expect(cases.value).toBe("a, 2");
    cases.value = "abierto, 3, cerrado";
    cases.dispatchEvent(new happy.Event("change"));
    await tick();
    expect(choice.saved.at(-1)).toEqual({ cases: ["abierto", 3, "cerrado"] });

    const steps = withLocale("es", () => render({ id: "q", type: "sequence", count: 3 }, controlProperties));
    expect(steps.rows("sequence:control")).toEqual(["count"]);
    expect(steps.labels("sequence:control")).toEqual(["Salidas"]);
    const wait = withLocale("en", () => render({ id: "d", type: "delay", ms: 500 }, controlProperties));
    expect(wait.labels("delay:control")).toEqual(["Milliseconds"]);
    const guard = withLocale("es", () => render({ id: "t", type: "try" }, controlProperties));
    expect(guard.sections).toEqual(["try:control"]);
    expect(guard.parent.textContent).toContain("Intentar");
    const stop = withLocale("es", () => render({ id: "b", type: "break" }, controlProperties));
    expect(stop.parent.textContent).toContain("Sale del ForEach");
  });

  test("ForEach: volver a lote quita el tipo de elemento (P260)", async () => {
    const view = withLocale("es", () => render({ id: "r", type: "for", mode: "each", element: "String" }, controlProperties));
    const select = view.parent.querySelector('[data-detail-key="mode"] select') as HTMLSelectElement;
    select.value = "batch";
    select.dispatchEvent(new happy.Event("change"));
    await tick();
    expect(view.saved.at(-1)).toEqual({ mode: undefined, element: undefined });
  });

  test("Datos: Operación, ajustes y Valores de entrada por pin (P258)", async () => {
    const view = withLocale("es", () => render({ id: "d", type: "data", op: "compare", cmp: "gt", values: { b: 3 } }, dataProperties));
    expect(view.sections).toEqual(["data:data", "data:data-values"]);
    expect(view.rows("data:data")).toEqual(["op", "cmp"]);
    expect(view.labels("data:data-values")).toEqual(["A (Any)", "B (Any)"]);
    expect(view.parent.textContent).toContain("Comparar");
    const inputs = [...view.parent.querySelectorAll('[data-detail-section="data:data-values"] textarea')] as HTMLTextAreaElement[];
    inputs[0].value = "[1, 2]";
    inputs[0].dispatchEvent(new happy.Event("change"));
    inputs[1].value = "";
    inputs[1].dispatchEvent(new happy.Event("change"));
    await tick();
    expect(view.saved).toEqual([{ values: { b: 3, a: [1, 2] } }, { values: {} }]);
  });

  test("Datos: los campos se editan como texto y se guardan como mapa con tipo (P258)", async () => {
    const view = withLocale("es", () => render({ id: "d", type: "data", op: "break-object", fields: { titulo: "String" } }, dataProperties));
    expect(view.rows("data:data")).toEqual(["op", "fields"]);
    const input = view.parent.querySelector('[data-detail-key="fields"] input') as HTMLInputElement;
    expect(input.value).toBe("titulo: String");
    input.value = "titulo: String, n: Number, x";
    input.dispatchEvent(new happy.Event("change"));
    await tick();
    expect(view.saved.at(-1)).toEqual({ fields: { titulo: "String", n: "Number", x: "Any" } });
  });

  test("Variable: Asignación con Variable y Valor", () => withLocale("es", () => {
    const view = render({ id: "a", type: "set", name: "total", value: 1 }, variableProperties);
    expect(view.parent.querySelector(".ve-details-group-title").textContent).toBe("Asignación");
    expect(view.rows("set:variable")).toEqual(["name", "shared", "variable.type", "value"]);
  }));

  test("Variable: Leer variable con Variable y su tipo, sin Valor (P257)", () => withLocale("es", () => {
    const view = render({ id: "g", type: "get", name: "total" }, variableProperties);
    expect(view.rows("get:variable")).toEqual(["name", "shared", "variable.type"]);
    expect(view.parent.textContent).toContain("Number");
  }));

  test("Mostrar: Presentación (Formato, Elemento, Enlace) y Datos (Columnas, Orden)", () => withLocale("es", () => {
    const view = render(
      { id: "m", type: "print", format: "table", columns: [{ path: "a", label: "A" }], sort: { path: "a", direction: "desc", as: "number" } },
      outputProperties,
    );
    expect(view.sections).toEqual(["print:output", "print:data"]);
    expect(view.rows("print:output")).toEqual(["format", "item", "link"]);
    expect(view.rows("print:data")).toEqual(["print:columns", "print:sort"]);
    const sort = [...view.parent.querySelectorAll('[data-detail-block="print:sort"] .ve-details-prop')]
      .map((row: HTMLElement) => row.dataset.detailKey);
    expect(sort).toEqual(["sort.path", "sort.direction", "sort.as"]);
    const column = [...view.parent.querySelectorAll('[data-detail-block="print:columns"] .ve-details-array-field')]
      .map((row: HTMLElement) => row.dataset.detailLabel);
    expect(column).toEqual(["Ruta", "Título"]);
  }));

  test("Devolver: Publicación (Nombre) y Datos (Campos base como Clave | Valor); guarda el mapa", async () => {
    const view = withLocale("es", () => render({ id: "s", type: "return", name: "datos", base: { titulo: "file.name" } }, outputProperties));
    expect(view.sections).toEqual(["return:output", "return:data"]);
    expect(view.rows("return:output")).toEqual(["name"]);
    expect(view.rows("return:data")).toEqual(["return:base"]);
    const inputs = [...view.parent.querySelectorAll('[data-detail-block="return:base"] .ve-details-array-field input')]
      .map((input: HTMLInputElement) => input);
    expect(inputs.map((input) => input.value)).toEqual(["titulo", "file.name"]);
    const value = inputs[1];
    value.value = "file.path";
    value.dispatchEvent(new happy.KeyboardEvent("keydown", { key: "Enter", bubbles: true }) as unknown as Event);
    await tick();
    expect(view.saved).toEqual([{ base: { titulo: "file.path" } }]);
  });

  test("mapas: los textos que parecen otro tipo se citan y vuelven igual", () => {
    for (const value of ["hola", "{{input.x}}", "12", "true", 12, false, null, [1, "a"], { a: 1 }]) {
      expect(scalarValue(scalarText(value))).toEqual(value);
    }
    expect(scalarText("hola")).toBe("hola");
    expect(scalarText("12")).toBe('"12"');
  });
});
