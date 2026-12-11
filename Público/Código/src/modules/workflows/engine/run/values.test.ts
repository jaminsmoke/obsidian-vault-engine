import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import type { IfNode, PrintNode } from "../../kismet/nodes/types";
import { bindings, interpolateInputs, matches, printData } from "./values";

const ifNode = (op: IfNode["op"], path = "value", value?: unknown): IfNode => ({
  id: "if",
  type: "if",
  op,
  path,
  value,
});

const printNode = (sort?: PrintNode["sort"]): PrintNode => ({
  id: "print",
  type: "print",
  format: "auto",
  columns: [],
  sort,
});

describe("bindings", () => {
  test("devuelve los escalares sin tocarlos", () => {
    expect(bindings(42, {})).toBe(42);
    expect(bindings(true, {})).toBe(true);
    expect(bindings(null, {})).toBeNull();
  });

  test("deja igual un texto sin plantilla", () => {
    expect(bindings("hola {{ item.x }}", { x: 1 })).toBe("hola {{ item.x }}");
  });

  test("resuelve {{item.ruta}} con el valor anidado", () => {
    expect(bindings("{{ item.user.name }}", { user: { name: "Ana" } })).toBe("Ana");
  });

  test("{{item}} devuelve el elemento completo", () => {
    const item = { id: "a" };
    expect(bindings("{{item}}", item)).toBe(item);
  });

  test("falla si el elemento no contiene la ruta", () => {
    withLocale("es", () => {
      expect(() => bindings("{{ item.missing }}", { id: "a" })).toThrow(
        "El elemento no contiene missing.",
      );
    });
  });

  test("resuelve {{input.nombre}} con los parámetros", () => {
    expect(bindings("{{ input.dias }}", {}, { dias: 7 })).toBe(7);
  });

  test("falla si el parámetro no está declarado", () => {
    withLocale("es", () => {
      expect(() => bindings("{{ input.dias }}", {}, {})).toThrow(
        "El parámetro dias no está declarado",
      );
    });
  });

  test("recorre arrays y objetos anidados", () => {
    const template = { items: ["{{ item.a }}", { b: "{{ item.b }}" }] };
    expect(bindings(template, { a: 1, b: "dos" })).toEqual({
      items: [1, { b: "dos" }],
    });
  });

  test("frena una estructura demasiado profunda", () => {
    let template: unknown = "{{ item.a }}";
    for (let index = 0; index < 22; index += 1) template = [template];
    withLocale("es", () => {
      expect(() => bindings(template, { a: 1 })).toThrow(
        "demasiados niveles",
      );
    });
  });
});

describe("interpolateInputs", () => {
  test("sustituye parámetros dentro de un texto", () => {
    expect(
      interpolateInputs('LIST FROM "{{input.carpeta}}" LIMIT {{input.limite}}', {
        carpeta: "Notas",
        limite: 10,
      }),
    ).toBe('LIST FROM "Notas" LIMIT 10');
  });

  test("convierte booleanos y respeta espacios internos", () => {
    expect(interpolateInputs("WHERE archived = {{ input.archivado }}", { archivado: false }))
      .toBe("WHERE archived = false");
  });

  test("sustituye todas las apariciones", () => {
    expect(interpolateInputs("{{input.x}}/{{input.x}}", { x: "a" })).toBe("a/a");
  });

  test("deja intactos los textos sin marcadores y los {{item.*}}", () => {
    expect(interpolateInputs('LIST FROM "Notas"', {})).toBe('LIST FROM "Notas"');
    expect(interpolateInputs("{{item.name}}", {})).toBe("{{item.name}}");
  });

  test("falla si el parámetro no está declarado", () => {
    withLocale("es", () => {
      expect(() => interpolateInputs("{{input.carpeta}}", {})).toThrow(
        "El parámetro carpeta no está declarado en el nodo de inicio.",
      );
    });
  });
});

describe("matches", () => {
  test("exists distingue undefined y null de cualquier otro valor", () => {
    expect(matches(ifNode("exists"), {}, 0)).toBe(false);
    expect(matches(ifNode("exists"), { value: null }, 0)).toBe(false);
    expect(matches(ifNode("exists"), { value: "" }, 0)).toBe(true);
  });

  test("eq y neq comparan de forma estricta", () => {
    expect(matches(ifNode("eq", "value", 2), { value: 2 }, 0)).toBe(true);
    expect(matches(ifNode("eq", "value", "2"), { value: 2 }, 0)).toBe(false);
    expect(matches(ifNode("neq", "value", 2), { value: 3 }, 0)).toBe(true);
  });

  test("compara números y textos con los operadores de orden", () => {
    expect(matches(ifNode("gt", "value", 2), { value: 3 }, 0)).toBe(true);
    expect(matches(ifNode("gte", "value", 3), { value: 3 }, 0)).toBe(true);
    expect(matches(ifNode("lt", "value", 3), { value: "b" }, 0)).toBe(false);
    expect(matches(ifNode("lte", "value", "b"), { value: "a" }, 0)).toBe(true);
  });

  test("no compara tipos incompatibles", () => {
    expect(matches(ifNode("gt", "value", 2), { value: "3" }, 0)).toBe(false);
    expect(matches(ifNode("lt", "value", "b"), { value: 1 }, 0)).toBe(false);
  });

  test("older-than-days usa el umbral y el instante actual", () => {
    const now = Date.parse("2026-12-08T12:00:00Z");
    const node = ifNode("older-than-days", "fecha", 5);
    expect(matches(node, { fecha: "2026-11-28T12:00:00Z" }, now)).toBe(true);
    expect(matches(node, { fecha: "2026-12-05T12:00:00Z" }, now)).toBe(false);
  });

  test("older-than-days rechaza fechas y umbrales inválidos", () => {
    const now = Date.parse("2026-12-08T12:00:00Z");
    expect(matches(ifNode("older-than-days", "fecha", 5), { fecha: "ayer" }, now)).toBe(false);
    expect(matches(ifNode("older-than-days", "fecha", 5), { fecha: 1 }, now)).toBe(false);
    expect(matches(ifNode("older-than-days", "fecha", "5"), { fecha: "2026-01-01" }, now)).toBe(false);
  });

  test("el valor puede venir de un parámetro", () => {
    expect(matches(ifNode("gte", "value", "{{ input.minimo }}"), { value: 5 }, 0, { minimo: 3 })).toBe(true);
  });
});

describe("printData", () => {
  test("sin sort o sin lista devuelve los datos tal cual", () => {
    expect(printData(printNode(), [3, 1])).toEqual([3, 1]);
    expect(printData(printNode({ path: "value", direction: "asc", as: "number" }), "texto")).toBe("texto");
  });

  test("ordena números de forma ascendente y descendente", () => {
    const rows = [{ v: 3 }, { v: 1 }, { v: 2 }];
    const values = (sorted: unknown) =>
      (sorted as { v: number }[]).map((row) => row.v);
    expect(values(printData(printNode({ path: "v", direction: "asc", as: "number" }), rows))).toEqual([
      1, 2, 3,
    ]);
    expect(values(printData(printNode({ path: "v", direction: "desc", as: "number" }), rows))).toEqual([
      3, 2, 1,
    ]);
  });

  test("ordena textos y fechas", () => {
    const texts = [{ v: "b" }, { v: "a" }];
    const textValues = (sorted: unknown) =>
      (sorted as { v: string }[]).map((row) => row.v);
    expect(
      textValues(printData(printNode({ path: "v", direction: "asc", as: "text" }), texts)),
    ).toEqual(["a", "b"]);

    const dates = [{ v: "2026-12-09" }, { v: "2026-01-01" }];
    expect(
      textValues(printData(printNode({ path: "v", direction: "asc", as: "date" }), dates)),
    ).toEqual(["2026-01-01", "2026-12-09"]);
  });

  test("las claves ausentes quedan al final en ambos sentidos", () => {
    const rows = [{ v: 2 }, {}, { v: 1 }];
    expect(
      printData(printNode({ path: "v", direction: "asc", as: "number" }), rows),
    ).toEqual([{ v: 1 }, { v: 2 }, {}]);
    expect(
      printData(printNode({ path: "v", direction: "desc", as: "number" }), rows),
    ).toEqual([{ v: 2 }, { v: 1 }, {}]);
  });
});
