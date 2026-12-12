import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../../../core/i18n";
import { formatPinType } from "../../pin-types";
import { parseDataFields, parseDataNode } from "./parse";

const parse = (data: Record<string, unknown>) => parseDataNode(data, "d", undefined);

describe("familia Datos: lectura del YAML (P258)", () => {
  test("campos en mapa, lista o texto; tipo Any por defecto", () => {
    const text = parseDataFields("titulo: String, n: Number, x", "d");
    expect(text.map((field) => [field.name, formatPinType(field.type)])).toEqual([["titulo", "String"], ["n", "Number"], ["x", "Any"]]);
    expect(parseDataFields(["a", "b"], "d").map((field) => field.name)).toEqual(["a", "b"]);
    expect(formatPinType(parseDataFields({ l: "Array<String>" }, "d")[0]?.type ?? { name: "Any" })).toBe("Array<String>");
  });

  test("errores claros: op, ajustes, obligatorios, campos y valores", () => withLocale("es", () => {
    expect(() => parse({ op: "teletransportar" })).toThrow("d");
    expect(() => parse({ op: "toString" })).toThrow();
    expect(() => parse({ op: "compare", cmp: "parecido" })).toThrow("cmp");
    expect(() => parse({ op: "get-field" })).toThrow("path");
    expect(() => parse({ op: "make-object", fields: "1malo" })).toThrow("1malo");
    expect(() => parse({ op: "make-object", fields: "a, a" })).toThrow("a");
    expect(() => parse({ op: "make-object", fields: "a: Planeta" })).toThrow("a");
    expect(() => parse({ op: "make-array", count: 40 })).toThrow("16");
    expect(() => parse({ op: "to-json", pretty: "sí" })).toThrow("pretty");
    expect(() => parse({ op: "not", values: { z: 1 } })).toThrow("z");
    expect(() => parse({ op: "not", values: 3 })).toThrow();
  }));

  test("guarda los ajustes de su operación e ignora los ajenos", () => {
    expect(parse({ op: "compare", cmp: "lte", path: "ignorado", values: { a: 1 } }))
      .toEqual({ id: "d", label: undefined, type: "data", op: "compare", cmp: "lte", values: { a: 1 } });
    expect(parse({ op: "get-field", path: "a.b", element: "Number" })).toMatchObject({ path: "a.b", element: { name: "Number" } });
  });
});
