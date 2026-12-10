import { describe, expect, test } from "bun:test";
import { placeInCanvas, type NodePlacement } from "./placement";

const size = { width: 100, height: 50 };
const point: NodePlacement = { at: { x: 10, y: 20 } };

function canvasWith(nodes: unknown[]) {
  return { nodes };
}

describe("placeInCanvas", () => {
  test("sin avoidOverlap devuelve la posición pedida", () => {
    const data = canvasWith([{ x: 10, y: 20, width: 100, height: 50 }]);
    expect(placeInCanvas(point, size, data)).toEqual({ x: 10, y: 20 });
  });

  test("con datos inválidos devuelve la posición pedida", () => {
    const placement: NodePlacement = { at: { x: 1, y: 2 }, avoidOverlap: true };
    expect(placeInCanvas(placement, size, null)).toEqual({ x: 1, y: 2 });
    expect(placeInCanvas(placement, size, {})).toEqual({ x: 1, y: 2 });
    expect(placeInCanvas(placement, size, { nodes: "x" })).toEqual({ x: 1, y: 2 });
  });

  test("deja la posición si el hueco está libre", () => {
    const placement: NodePlacement = { at: { x: 500, y: 500 }, avoidOverlap: true };
    const data = canvasWith([{ x: 0, y: 0, width: 100, height: 50 }]);
    expect(placeInCanvas(placement, size, data)).toEqual({ x: 500, y: 500 });
  });

  test("busca otro hueco si la posición está ocupada", () => {
    const placement: NodePlacement = { at: { x: 0, y: 0 }, avoidOverlap: true };
    const data = canvasWith([{ x: 0, y: 0, width: 100, height: 50 }]);
    const result = placeInCanvas(placement, size, data);
    expect(result).not.toEqual({ x: 0, y: 0 });
    expect(result.x === 0 || result.y === 0).toBe(true);
  });

  test("ignora grupos y cajas incompletas al calcular huecos", () => {
    const placement: NodePlacement = { at: { x: 0, y: 0 }, avoidOverlap: true };
    const data = canvasWith([
      { type: "group", x: 0, y: 0, width: 1000, height: 1000 },
      { x: 0, y: 0, width: "100", height: 50 },
      { x: 0, y: 0, width: 100 },
    ]);
    expect(placeInCanvas(placement, size, data)).toEqual({ x: 0, y: 0 });
  });

  test("si todo está ocupado cae a la derecha de la caja más ancha", () => {
    const placement: NodePlacement = { at: { x: 0, y: 0 }, avoidOverlap: true };
    const data = canvasWith([{ x: -5000, y: -5000, width: 10000, height: 10000 }]);
    expect(placeInCanvas(placement, size, data)).toEqual({ x: 5000 + 24, y: 0 });
  });

  test("no muta la posición de entrada", () => {
    const at = { x: 0, y: 0 };
    const placement: NodePlacement = { at, avoidOverlap: true };
    placeInCanvas(placement, size, canvasWith([{ x: 0, y: 0, width: 100, height: 50 }]));
    expect(at).toEqual({ x: 0, y: 0 });
  });
});
