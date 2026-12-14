import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { dataPins } from "../../node-pins";
import { parseWorkflowNode } from "../../parse";
import { inferOutputType, outputMismatch, toolOutputFields } from "./composio-pins";

const parse = (data: Record<string, unknown>) => parseWorkflowNode({ type: "tool", id: "leer", tool: "GMAIL_GET", ...data });

describe("salida declarada de una acción (P268)", () => {
  test("guarda el tipo escrito en el nodo", () => {
    expect(parse({ output: "Array<String>" })).toMatchObject({ output: "Array<String>" });
    expect(parse({})).toMatchObject({ output: undefined });
  });

  test("rechaza un tipo que no existe", () => {
    withLocale("es", () => {
      expect(() => parse({ output: "Loro" })).toThrow("Salida no válida en leer");
      expect(() => parse({ output: "Array<Loro>" })).toThrow("Salida no válida en leer");
    });
  });

  test("el tipo escrito manda sobre el contrato y sobre paginate", () => {
    const node = parseWorkflowNode({
      type: "tool", id: "leer", tool: "GMAIL_GET", output: "String",
    });
    const contract = { type: "array", items: { type: "object" } };
    const result = dataPins(node, { toolOutputSchema: contract }).find((pin) => pin.key === "result");
    expect(result?.type).toEqual({ name: "String" });
  });

  test("los campos del contrato salen como pines de salida", () => {
    const node = parseWorkflowNode({ type: "tool", id: "leer", tool: "GMAIL_GET" });
    const contract = {
      type: "object",
      required: ["title"],
      properties: { owner: { type: "integer" }, title: { type: "string" }, labels: { type: "array", items: { type: "string" } } },
    };
    const pins = dataPins(node, { toolOutputSchema: contract }).filter((pin) => pin.key.startsWith("result."));
    expect(pins.map((pin) => `${pin.key}:${pin.type.name}${pin.type.element ? `<${pin.type.element}>` : ""}`))
      .toEqual(["result.title:String", "result.owner:Number", "result.labels:Array<String>"]);
  });

  test("el sobre de Composio no repite los pines del nodo", () => {
    const contract = {
      type: "object",
      properties: { data: { type: "object" }, successful: { type: "boolean" }, error: { type: "string" } },
    };
    expect(toolOutputFields(contract, false).map((field) => field.key)).toEqual(["error"]);
  });

  test("sin campos: lista, objeto suelto o tipo escrito", () => {
    const fields = { type: "object", properties: { title: { type: "string" } } };
    const declared = parseWorkflowNode({ type: "tool", id: "leer", tool: "GMAIL_GET", output: "String" });
    const paged = parseWorkflowNode({
      type: "tool", id: "leer", tool: "GMAIL_GET", paginate: { path: "items" },
    });
    const list = { type: "array", items: { type: "object" } };
    const keys = (schema: unknown, node = parseWorkflowNode({ type: "tool", id: "leer", tool: "GMAIL_GET" })) =>
      dataPins(node, { toolOutputSchema: schema as never }).map((pin) => pin.key);
    expect(keys(fields, declared)).not.toContain("result.title");
    expect(keys(fields, paged)).not.toContain("result.title");
    expect(keys(list)).not.toContain("result.title");
  });

  test("avisa cuando la respuesta no encaja con el tipo", () => {
    expect(outputMismatch({ name: "String" }, "hola")).toBe(false);
    expect(outputMismatch({ name: "String" }, 3)).toBe(true);
    expect(outputMismatch({ name: "Number" }, 3)).toBe(false);
    expect(outputMismatch({ name: "Number" }, Number.NaN)).toBe(true);
    expect(outputMismatch({ name: "Array", element: "String" }, ["a"])).toBe(false);
    expect(outputMismatch({ name: "Array", element: "String" }, ["a", 2])).toBe(true);
    expect(outputMismatch({ name: "Array" }, [1, 2])).toBe(false);
    expect(outputMismatch({ name: "Object" }, "hola")).toBe(false);
    expect(outputMismatch({ name: "String" }, null)).toBe(false);
  });

  test("la lista de campos se corta en ocho", () => {
    const properties = Object.fromEntries(Array.from({ length: 12 }, (_, index) => [`c${index}`, { type: "string" }]));
    expect(toolOutputFields({ type: "object", properties }, false)).toHaveLength(8);
  });

  test("deduce el tipo de una respuesta real", () => {
    expect(inferOutputType("hola")).toBe("String");
    expect(inferOutputType(3)).toBe("Number");
    expect(inferOutputType(true)).toBe("Boolean");
    expect(inferOutputType({ title: "a" })).toBe("Object");
    expect(inferOutputType([1, 2])).toBe("Array<Number>");
    expect(inferOutputType(["a"])).toBe("Array<String>");
    expect(inferOutputType([{ a: 1 }])).toBe("Array");
    expect(inferOutputType([])).toBe("Array");
    expect(inferOutputType(undefined)).toBeUndefined();
    expect(inferOutputType(null)).toBeUndefined();
  });

  test("el tipo deducido es válido para el nodo", () => {
    const inferred = inferOutputType(["a", "b"]);
    expect(parse({ output: inferred })).toMatchObject({ output: "Array<String>" });
  });

  test("sin tipo escrito el contrato decide; sin contrato, Object", () => {
    const node = parseWorkflowNode({ type: "tool", id: "leer", tool: "GMAIL_GET" });
    expect(dataPins(node, { toolOutputSchema: { type: "array", items: { type: "string" } } })
      .find((pin) => pin.key === "result")?.type).toEqual({ name: "Array", element: "String" });
    expect(dataPins(node).find((pin) => pin.key === "result")?.type).toEqual({ name: "Object" });
  });
});
