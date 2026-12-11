import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { openWorkflowFence } from "../../shared/fence";
import { existingNodeIds, readWorkflowGraph, workflowSource } from "./graph";

const card = (id: string, config: unknown) => ({
  id,
  type: "text",
  text: openWorkflowFence(JSON.stringify(config)),
});

const parse = (source: string): unknown => JSON.parse(source);

describe("workflowSource", () => {
  test("extrae el bloque de una tarjeta", () => {
    const text = `antes\n${openWorkflowFence('{ "id": "a" }')}\ndespués`;
    expect(workflowSource(text)).toBe('{ "id": "a" }\n');
  });

  test("devuelve undefined sin bloque", () => {
    expect(workflowSource("texto normal")).toBeUndefined();
  });

  test("rechaza más de un bloque en la misma tarjeta", () => {
    const block = openWorkflowFence('{ "id": "a" }');
    withLocale("es", () => {
      expect(() => workflowSource(`${block}\n${block}`)).toThrow(
        "Cada tarjeta admite un solo nodo de workflow.",
      );
    });
  });
});

describe("existingNodeIds", () => {
  test("recoge los ids de las tarjetas válidas", () => {
    const data = {
      nodes: [
        card("c1", { id: "inicio", type: "start" }),
        card("c2", { id: "fin", type: "return", name: "x" }),
      ],
    };
    expect([...existingNodeIds(data, parse)]).toEqual(["inicio", "fin"]);
  });

  test("ignora tarjetas que no son de workflow o que no parsean", () => {
    const data = {
      nodes: [
        { id: "c0", type: "text", text: "sin bloque" },
        { id: "c1", type: "file", text: "x" },
        card("c2", { id: "  inicio  ", type: "start" }),
        { id: "c3", type: "text", text: openWorkflowFence("{ roto") },
      ],
    };
    expect([...existingNodeIds(data, parse)]).toEqual(["inicio"]);
  });

  test("sin nodos o con datos inválidos devuelve un conjunto vacío", () => {
    expect(existingNodeIds(null, parse).size).toBe(0);
    expect(existingNodeIds({ nodes: "x" }, parse).size).toBe(0);
  });
});

describe("readWorkflowGraph", () => {
  test("lee nodos y aristas", () => {
    const canvas = {
      nodes: [
        card("c1", { id: "inicio", type: "start" }),
        card("c2", { id: "fin", type: "return", name: "repos" }),
      ],
      edges: [{ fromNode: "c1", toNode: "c2" }],
    };
    const graph = readWorkflowGraph(canvas, parse);
    expect([...graph.nodes.keys()]).toEqual(["inicio", "fin"]);
    expect(graph.outgoing.get("inicio")).toEqual([
      { from: "inicio", to: "fin", port: "next" },
    ]);
  });

  test("exige un Canvas con nodos", () => {
    withLocale("es", () => {
      expect(() => readWorkflowGraph(null, parse)).toThrow("El workflow no contiene tarjetas.");
      expect(() => readWorkflowGraph({ nodes: "x" }, parse)).toThrow(
        "El workflow no contiene tarjetas.",
      );
    });
  });

  test("ignora tarjetas que no son de workflow", () => {
    const canvas = {
      nodes: [
        { id: "c0", type: "file", text: "x" },
        { id: "c1", type: "text", text: "sin bloque" },
        card("c2", { id: "inicio", type: "start" }),
      ],
    };
    expect([...readWorkflowGraph(canvas, parse).nodes.keys()]).toEqual(["inicio"]);
  });

  test("rechaza ids de nodo o de tarjeta duplicados", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "inicio", type: "start" }),
              card("c2", { id: "inicio", type: "start" }),
            ],
          },
          parse,
        ),
      ).toThrow("Nodo duplicado: inicio.");
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "inicio", type: "start" }),
              card("c1", { id: "otro", type: "start" }),
            ],
          },
          parse,
        ),
      ).toThrow("Nodo duplicado: otro.");
    });
  });

  test("rechaza dos salidas con el mismo nombre", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "a", type: "return", name: "repos" }),
              card("c2", { id: "b", type: "return", name: "repos" }),
            ],
          },
          parse,
        ),
      ).toThrow("La salida repos está definida más de una vez.");
    });
  });

  test("respeta el tope de 64 nodos", () => {
    const nodes = Array.from({ length: 65 }, (_, index) =>
      card(`c${index}`, { id: `n${index}`, type: "for" }),
    );
    withLocale("es", () => {
      expect(() => readWorkflowGraph({ nodes }, parse)).toThrow(
        "Este workflow admite hasta 64 nodos.",
      );
    });
  });

  test("una arista con un extremo desconocido falla", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [card("c1", { id: "inicio", type: "start" })],
            edges: [{ fromNode: "c1", toNode: "fantasma" }],
          },
          parse,
        ),
      ).toThrow("Una flecha del workflow apunta a una tarjeta sin nodo.");
    });
  });

  test("ignora aristas con los dos extremos desconocidos", () => {
    const graph = readWorkflowGraph(
      {
        nodes: [card("c1", { id: "inicio", type: "start" })],
        edges: [{ fromNode: "x", toNode: "y" }],
      },
      parse,
    );
    expect(graph.outgoing.size).toBe(0);
  });

  test("rechaza conexiones desde print o hacia start", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "p", type: "print" }),
              card("c2", { id: "fin", type: "return", name: "x" }),
            ],
            edges: [{ fromNode: "c1", toNode: "c2" }],
          },
          parse,
        ),
      ).toThrow("Conexión inválida de p a fin.");
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "a", type: "for" }),
              card("c2", { id: "inicio", type: "start" }),
            ],
            edges: [{ fromNode: "c1", toNode: "c2" }],
          },
          parse,
        ),
      ).toThrow("Conexión inválida de a a inicio.");
    });
  });

  test("un nodo solo admite una entrada", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "a", type: "for" }),
              card("c2", { id: "b", type: "for" }),
              card("c3", { id: "fin", type: "return", name: "x" }),
            ],
            edges: [
              { fromNode: "c1", toNode: "c3" },
              { fromNode: "c2", toNode: "c3" },
            ],
          },
          parse,
        ),
      ).toThrow("El nodo fin ya tiene una entrada.");
    });
  });

  test("traduce las etiquetas de las aristas de un if", () => {
    const graph = readWorkflowGraph(
      {
        nodes: [
          card("c1", { id: "i", type: "if", op: "exists", path: "x" }),
          card("c2", { id: "a", type: "for" }),
          card("c3", { id: "b", type: "for" }),
        ],
        edges: [
          { fromNode: "c1", toNode: "c2", label: "Sí" },
          { fromNode: "c1", toNode: "c3", label: " false " },
        ],
      },
      parse,
    );
    expect(graph.outgoing.get("i")).toEqual([
      { from: "i", to: "a", port: "true" },
      { from: "i", to: "b", port: "false" },
    ]);
  });

  test("una arista de if sin etiqueta válida falla", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "i", type: "if", op: "exists", path: "x" }),
              card("c2", { id: "a", type: "for" }),
            ],
            edges: [{ fromNode: "c1", toNode: "c2", label: "quizá" }],
          },
          parse,
        ),
      ).toThrow("Pon «sí» o «no» en cada flecha que sale de i.");
    });
  });

  test("detecta un ciclo", () => {
    withLocale("es", () => {
      expect(() =>
        readWorkflowGraph(
          {
            nodes: [
              card("c1", { id: "a", type: "for" }),
              card("c2", { id: "b", type: "for" }),
            ],
            edges: [
              { fromNode: "c1", toNode: "c2" },
              { fromNode: "c2", toNode: "c1" },
            ],
          },
          parse,
        ),
      ).toThrow("Hay un ciclo que pasa por");
    });
  });
});
