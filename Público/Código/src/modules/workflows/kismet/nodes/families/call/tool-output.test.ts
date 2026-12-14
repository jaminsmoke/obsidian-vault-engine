import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { dataPins } from "../../node-pins";
import { parseWorkflowNode } from "../../parse";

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

  test("sin tipo escrito el contrato decide; sin contrato, Object", () => {
    const node = parseWorkflowNode({ type: "tool", id: "leer", tool: "GMAIL_GET" });
    expect(dataPins(node, { toolOutputSchema: { type: "array", items: { type: "string" } } })
      .find((pin) => pin.key === "result")?.type).toEqual({ name: "Array", element: "String" });
    expect(dataPins(node).find((pin) => pin.key === "result")?.type).toEqual({ name: "Object" });
  });
});
