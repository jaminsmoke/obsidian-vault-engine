import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { parseWorkflowDocument, serializeWorkflowDocument, WORKFLOW_DATA_FORMAT_VERSION, WORKFLOW_FORMAT_VERSION, withWorkflowVariables } from "./format";
import { readWorkflowGraph } from "./graph";
import {
  declaredVariables, legacyVariableType, parseWorkflowVariables, VARIABLE_NAME, variableDefaultText, variableNameProblem,
  variableRows, variablesFromRows, variablesRecord, variableTypes,
} from "./variables";
import { rewriteVariablesInJson } from "./variables-write";

const card = (id: string, config: unknown) => ({ id, type: "text", text: openWorkflowFence(JSON.stringify(config)) });
const parse = (source: string): unknown => JSON.parse(source);
const start = card("c-e", { id: "inicio", type: "event", event: "manual", vars: { contador: { type: "number", default: 1 } } });

describe("variables del workflow (P257)", () => {
  test("lee tipos, listas tipadas y valores iniciales", () => {
    const variables = parseWorkflowVariables({
      total: { type: "Number", default: 0 }, carpeta: { type: "Folder" }, notas: { type: "Array<File>", default: ["a.md"] },
    });
    expect(variables).toEqual({
      total: { type: { name: "Number" }, default: 0 },
      carpeta: { type: { name: "Folder" } },
      notas: { type: { name: "Array", element: "File" }, default: ["a.md"] },
    });
    expect(variablesRecord(variables)).toEqual({
      total: { type: "Number", default: 0 }, carpeta: { type: "Folder" }, notas: { type: "Array<File>", default: ["a.md"] },
    });
    expect(parseWorkflowVariables(undefined)).toEqual({});
  });

  test("rechaza nombres, tipos y valores iniciales inválidos", () => {
    withLocale("es", () => {
      expect(() => parseWorkflowVariables([])).toThrow("Las variables del workflow deben ser un objeto.");
      expect(() => parseWorkflowVariables({ Mal: { type: "String" } })).toThrow("El nombre de variable Mal");
      expect(() => parseWorkflowVariables({ x: { type: "Any" } })).toThrow("La variable x necesita un tipo válido distinto de Any.");
      expect(() => parseWorkflowVariables({ x: "Number" })).toThrow("tipo válido");
      expect(() => parseWorkflowVariables({ x: { type: "Zone", default: "a/b" } }))
        .toThrow("El valor predeterminado de x debe ser de tipo Zone.");
    });
    expect(VARIABLE_NAME.test("total_2")).toBe(true);
    expect(variableNameProblem("x".repeat(65))).toBeDefined();
    expect(variableNameProblem("ok")).toBeUndefined();
  });

  test("las vars del evento siguen declarando variables y mandan si coinciden", () => {
    const graph = readWorkflowGraph({
      nodes: [start], variables: { contador: { type: "String" }, nombre: { type: "String", default: "a" } },
    }, parse);
    const declared = declaredVariables(graph);
    expect(declared.nombre).toEqual({ type: { name: "String" }, default: "a" });
    expect(declared.contador).toEqual({ type: { name: "Number" }, default: 1, legacy: { type: "number", default: 1 } });
    expect(variableTypes(declared)).toEqual({ nombre: { name: "String" }, contador: { name: "Number" } });
    expect(legacyVariableType({ type: "boolean" })).toEqual({ name: "Boolean" });
    expect(legacyVariableType({ type: "text" })).toEqual({ name: "String" });
  });

  test("filas del panel ↔ variables, con validación", () => {
    const rows = variableRows(parseWorkflowVariables({ n: { type: "Number", default: 2 }, s: { type: "String", default: "hola" } }));
    expect(rows).toEqual([{ name: "n", type: "Number", fallback: "2" }, { name: "s", type: "String", fallback: "hola" }]);
    expect(variablesFromRows([
      { name: " n ", type: "Number", fallback: "2.5" },
      { name: "b", type: "Boolean", fallback: "false" },
      { name: "l", type: "Array<Number>", fallback: "[1,2]" },
      { name: "o", type: "Object", fallback: "{\"a\":1}" },
      { name: "z", type: "Zone", fallback: "Público" },
      { name: "f", type: "File", fallback: "" },
    ])).toEqual({
      n: { type: "Number", default: 2.5 }, b: { type: "Boolean", default: false }, l: { type: "Array<Number>", default: [1, 2] },
      o: { type: "Object", default: { a: 1 } }, z: { type: "Zone", default: "Público" }, f: { type: "File" },
    });
    withLocale("es", () => {
      expect(() => variablesFromRows([{ name: "a", type: "Number", fallback: "x" }])).toThrow("debe ser de tipo Number");
      expect(() => variablesFromRows([{ name: "a", type: "Number", fallback: " " }])).toThrow("debe ser de tipo Number");
      expect(() => variablesFromRows([{ name: "a", type: "Boolean", fallback: "sí" }])).toThrow("debe ser de tipo Boolean");
      expect(() => variablesFromRows([{ name: "a", type: "Object", fallback: "{" }])).toThrow("debe ser de tipo Object");
      expect(() => variablesFromRows([{ name: "a", type: "String", fallback: "" }, { name: "a", type: "Number", fallback: "" }]))
        .toThrow("La variable a está repetida.");
      expect(() => variablesFromRows([{ name: "contador", type: "String", fallback: "" }], ["contador"])).toThrow("repetida");
      expect(() => variablesFromRows([{ name: "a", type: "Any", fallback: "" }])).toThrow("distinto de Any");
    });
    expect(variableDefaultText(undefined)).toBe("");
    expect(variableDefaultText([1])).toBe("[1]");
  });

  test("se guardan en el .workflow, suben la versión y se quitan si quedan vacías", () => {
    const base = { nodes: [start], edges: [] };
    const saved = parseWorkflowDocument(serializeWorkflowDocument(withWorkflowVariables(base, { total: { type: "Number", default: 0 } })));
    expect(saved.variables).toEqual({ total: { type: "Number", default: 0 } });
    expect(saved.composioWorkflowVersion).toBe(WORKFLOW_DATA_FORMAT_VERSION);
    expect(readWorkflowGraph(saved, parse).variables).toEqual({ total: { type: { name: "Number" }, default: 0 } });
    const cleared = withWorkflowVariables(saved, {});
    expect("variables" in cleared).toBe(false);
    expect(parseWorkflowDocument(serializeWorkflowDocument(base)).composioWorkflowVersion).toBe(WORKFLOW_FORMAT_VERSION);
  });

  test("reescribe el archivo con el editor cerrado y valida el resultado", () => {
    const source = serializeWorkflowDocument({ nodes: [start], edges: [], metadata: { keep: true } });
    const next = parseWorkflowDocument(rewriteVariablesInJson(source, { total: { type: "Number" } }, parse));
    expect(next.variables).toEqual({ total: { type: "Number" } });
    expect(next.metadata).toEqual({ keep: true });
    withLocale("es", () => {
      expect(() => rewriteVariablesInJson(source, { total: { type: "Nada" } }, parse)).toThrow("tipo válido");
    });
  });
});
