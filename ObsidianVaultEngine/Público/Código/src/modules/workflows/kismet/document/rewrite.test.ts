import { describe, expect, test } from "bun:test";
import { withLocale } from "../../../../core/i18n";
import { openWorkflowFence, WORKFLOW_FENCE_LANG } from "../../shared/fence";
import { readWorkflowGraph } from "./graph";
import { canvasText, patchCanvas, patchCardText, rewriteCardInJson, type Yaml } from "./rewrite";
import { workflowSource } from "./graph";
import { ifValueFromText, parseIfSettings } from "../nodes/families/control/parse";
import { parseWorkflowNode } from "../nodes/parse";

const yaml: Yaml = {
  parse: (source) => Bun.YAML.parse(source),
  stringify: (value) => Bun.YAML.stringify(value),
};

const cardText = [
  "Nota de la tarjeta",
  "",
  openWorkflowFence(
    "id: contar",
    "type: if",
    "label: Archivados",
    "path: archived",
    "op: eq",
    "value: true",
  ),
  "",
  "Pie de la tarjeta",
].join("\n");

function source(text: string): string {
  return text.split("```" + WORKFLOW_FENCE_LANG + "\n")[1]?.split("\n```")[0] ?? "";
}

describe("ajustes del nodo if", () => {
  test("convierte lo escrito al tipo que entiende el motor", () => {
    expect(ifValueFromText("eq", "true")).toBe(true);
    expect(ifValueFromText("eq", "false")).toBe(false);
    expect(ifValueFromText("older-than-days", " 30 ")).toBe(30);
    expect(ifValueFromText("eq", "1.5")).toBe(1.5);
    expect(ifValueFromText("eq", "abierto")).toBe("abierto");
    expect(ifValueFromText("eq", "{{item.estado}}")).toBe("{{item.estado}}");
    expect(ifValueFromText("exists", "lo que sea")).toBeUndefined();
    expect(ifValueFromText("eq", "   ")).toBeUndefined();
  });

  test("comparte la validación con el Canvas", () => {
    withLocale("es", () => {
      expect(() => parseIfSettings({ op: "like", value: "x" }, "contar")).toThrow("Operador de if inválido en contar.");
      expect(() => parseIfSettings({ op: "eq" }, "contar")).toThrow("Falta value en contar.");
      expect(() => parseIfSettings({ op: "older-than-days", value: -1 }, "contar")).toThrow(
        "El umbral de días en contar debe ser un número mayor o igual a cero.",
      );
    });
    withLocale("en", () => {
      expect(() => parseIfSettings({ op: "like", value: "x" }, "contar")).toThrow("Invalid if operator in contar.");
      expect(() => parseIfSettings({ op: "eq" }, "contar")).toThrow("Missing value in contar.");
    });
    expect(parseIfSettings({ op: "older-than-days", value: "{{input.dias}}" }, "contar")).toMatchObject({
      op: "older-than-days", value: "{{input.dias}}",
    });
    expect(parseIfSettings({ op: "exists", path: "archived" }, "contar")).toEqual({ op: "exists", path: "archived", value: undefined });
  });
});

describe("guardar la tarjeta", () => {
  test("conserva el archivo si un borrador se creó antes del último cambio en la tarjeta", () => {
    const original = JSON.stringify({ nodes: [{ id: "b", type: "text", text: cardText }], edges: [] });
    const baseline = workflowSource(cardText);
    const saved = rewriteCardInJson(original, "contar", { label: "Recientes" }, yaml, baseline);
    expect(() => rewriteCardInJson(saved, "contar", { label: "Archivados" }, yaml, baseline)).toThrow();
    expect(saved).toContain("Recientes");
  });

  test("reescribe el bloque y conserva el resto de la tarjeta", () => {
    const next = patchCardText(cardText, "contar", { path: "pushed_at", op: "older-than-days", value: 60 }, yaml);
    const node = parseWorkflowNode(yaml.parse(source(next)));
    expect(node).toMatchObject({ id: "contar", label: "Archivados", type: "if", path: "pushed_at", op: "older-than-days", value: 60 });
    expect(next.startsWith("Nota de la tarjeta")).toBe(true);
    expect(next.endsWith("Pie de la tarjeta")).toBe(true);
    expect(next.match(new RegExp("```" + WORKFLOW_FENCE_LANG, "g"))).toHaveLength(1);
  });

  test("un valor indefinido borra la clave", () => {
    const next = patchCardText(cardText, "contar", { path: undefined, op: "exists", value: undefined }, yaml);
    const config = yaml.parse(source(next)) as Record<string, unknown>;
    expect(config).not.toHaveProperty("value");
    expect(config).not.toHaveProperty("path");
    expect(parseWorkflowNode(config)).toMatchObject({ op: "exists" });
  });

  test("una plantilla sobrevive a la ida y vuelta", () => {
    const next = patchCardText(cardText, "contar", { op: "eq", value: "{{input.estado}}" }, yaml);
    expect(parseWorkflowNode(yaml.parse(source(next)))).toMatchObject({ op: "eq", value: "{{input.estado}}" });
  });

  test("no toca las demás tarjetas ni las flechas", () => {
    const canvas = {
      nodes: [
        { id: "a", type: "text", text: openWorkflowFence("id: inicio", "type: start"), x: 0, y: 0 },
        { id: "b", type: "text", text: cardText, x: 200, y: 0 },
        { id: "c", type: "text", text: openWorkflowFence("id: salida", "type: return", "name: datos"), x: 400, y: 0 },
        { id: "d", type: "text", text: "Tarjeta normal", x: 0, y: 200 },
      ],
      edges: [{ id: "e", fromNode: "a", toNode: "b" }, { id: "f", fromNode: "b", toNode: "c", label: "sí" }],
    };
    const next = patchCanvas(canvas, "contar", { op: "older-than-days", value: 30 }, yaml) as typeof canvas;
    expect(next.nodes[0]).toBe(canvas.nodes[0]);
    expect(next.nodes[3]).toBe(canvas.nodes[3]);
    expect(next.edges).toBe(canvas.edges);
    const saved: unknown = JSON.parse(canvasText(canvas, "contar", { op: "older-than-days", value: 30 }, yaml));
    const graph = readWorkflowGraph(saved, Bun.YAML.parse);
    expect(graph.nodes.get("contar")).toMatchObject({ op: "older-than-days", value: 30 });
    expect(graph.outgoing.get("inicio")).toEqual([{ from: "inicio", to: "contar", port: "next" }]);
    expect(graph.outgoing.get("contar")).toEqual([{ from: "contar", to: "salida", port: "true" }]);
  });

  test("avisa si el nodo no está en el Canvas", () => {
    withLocale("es", () => {
      expect(() => patchCanvas({ nodes: [] }, "contar", { op: "exists" }, yaml)).toThrow("No se encontró el nodo contar en el workflow.");
      expect(() => patchCardText("sin bloque", "contar", {}, yaml)).toThrow("La tarjeta no contiene un nodo de workflow.");
      expect(() => patchCardText(cardText, "otro", {}, yaml)).toThrow("La tarjeta no pertenece al nodo seleccionado.");
    });
  });

  test("conserva el formato del resto del Canvas", () => {
    const json = JSON.stringify({
      nodes: [
        { id: "a", type: "text", text: openWorkflowFence("id: inicio", "type: start"), x: 0, y: 0 },
        { id: "b", type: "text", text: cardText, x: 200, y: 0 },
      ],
      edges: [{ id: "e", fromNode: "a", toNode: "b" }],
    });
    const next = rewriteCardInJson(json, "contar", { op: "older-than-days", value: 60 }, yaml);
    expect(next.split("\n")).toHaveLength(1);
    expect(next).toContain('{"id":"a","type":"text"');
    expect(next).toContain('"edges":[{"id":"e","fromNode":"a","toNode":"b"}]');
    const saved: unknown = JSON.parse(next);
    const graph = readWorkflowGraph(saved, Bun.YAML.parse);
    expect(graph.nodes.get("contar")).toMatchObject({ op: "older-than-days", value: 60 });
  });
});
