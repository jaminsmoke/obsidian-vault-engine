import { describe, expect, test } from "bun:test";
import {
  createCamera,
  distanceToLink,
  fitCamera,
  framePinVisits,
  hitNodeIn,
  indexPinsByNode,
  nodeBodyHeight,
  NODE_WIDTH,
  PIN_LABEL_GAP,
  PIN_MIN_MARGIN,
  pinCenter,
  pinGlyphExtent,
  screenToWorld,
  shortenLabel,
  worldToScreen,
  zoomAt,
} from "./renderer-geometry";

describe("renderer-geometry (P218)", () => {
  test("screenToWorld y worldToScreen son inversos", () => {
    const camera = { offsetX: 120, offsetY: -40, zoom: 1.7 };
    const world = { x: 333, y: -88 };
    const screen = worldToScreen(camera, world);
    expect(screenToWorld(camera, screen)).toEqual(world);
  });

  test("zoomAt mantiene fijo el punto del mundo bajo el cursor", () => {
    const camera = createCamera();
    const at = { x: 400, y: 250 };
    const before = screenToWorld(camera, at);
    const zoomed = zoomAt(camera, at, 2);
    expect(zoomed.zoom).toBe(2);
    expect(screenToWorld(zoomed, at)).toEqual(before);
    expect(worldToScreen(zoomed, before)).toEqual(at);
  });

  test("fitCamera centra el conjunto con margen y limita el zoom", () => {
    const camera = fitCamera(
      [
        { x: 0, y: 0, width: 250, height: 100 },
        { x: 500, y: 200, width: 250, height: 100 },
      ],
      { width: 800, height: 600 },
    );
    const center = worldToScreen(camera, { x: 375, y: 150 });
    expect(center.x).toBeCloseTo(400, 6);
    expect(center.y).toBeCloseTo(300, 6);
    const single = fitCamera([{ x: 0, y: 0, width: 250, height: 80 }], { width: 800, height: 600 });
    expect(single.zoom).toBeLessThanOrEqual(1.5);
  });

  test("el alto del nodo crece con la fila mayor de sus pines", () => {
    expect(nodeBodyHeight([])).toBe(48 + 6 + 24);
    expect(nodeBodyHeight([{ row: 0 }, { row: 3 }])).toBe(48 + 6 + 24 * 4);
  });

  test("pinCenter sitúa entradas a la izquierda y salidas a la derecha", () => {
    const origin = { x: 100, y: 200 };
    expect(pinCenter(origin, { input: true, row: 0 })).toEqual({ x: 116, y: 266 });
    expect(pinCenter(origin, { input: false, row: 2 })).toEqual({ x: 334, y: 314 });
  });

  test("todo pin (entrada/salida, flujo/datos) queda dentro del nodo con margen ≥ 8 (P245)", () => {
    const origin = { x: 100, y: 200 };
    for (const kind of [0, 1, 2]) {
      for (const input of [true, false]) {
        const center = pinCenter(origin, { input, row: 1 });
        const extent = pinGlyphExtent(kind);
        expect(center.x - extent.left - origin.x).toBeGreaterThanOrEqual(PIN_MIN_MARGIN);
        expect(origin.x + NODE_WIDTH - (center.x + extent.right)).toBeGreaterThanOrEqual(PIN_MIN_MARGIN);
      }
    }
    expect(PIN_MIN_MARGIN).toBeGreaterThanOrEqual(8);
  });

  test("las etiquetas de entrada y salida de una fila no se pisan (P245)", () => {
    const origin = { x: 0, y: 0 };
    const labelWidth = 85; // 14 caracteres + «...» a 12 px
    const inputEnd = pinCenter(origin, { input: true, row: 0 }).x + PIN_LABEL_GAP + labelWidth;
    const outputStart = pinCenter(origin, { input: false, row: 0 }).x - PIN_LABEL_GAP - labelWidth;
    expect(inputEnd).toBeLessThanOrEqual(outputStart);
    expect(PIN_LABEL_GAP).toBeGreaterThan(pinGlyphExtent(0).right);
  });

  test("distanceToLink es pequeña sobre la curva y grande lejos", () => {
    const a = { x: 250, y: 100 };
    const b = { x: 500, y: 100 };
    expect(distanceToLink(a, b, { x: 375, y: 100 })).toBeLessThan(2);
    expect(distanceToLink(a, b, { x: 375, y: 220 })).toBeGreaterThan(60);
  });

  test("shortenLabel recorta a 14 caracteres con tres puntos", () => {
    expect(shortenLabel("corto")).toBe("corto");
    expect(shortenLabel("una etiqueta bastante larga")).toBe("una etiqueta b...");
  });

  test("hitNodeIn elige el nodo de encima y no depende del número de pines (P225)", () => {
    const nodes = [
      { id: 1, x: 0, y: 0, width: 250, height: 120 },
      { id: 2, x: 40, y: 20, width: 250, height: 120 },
    ];
    expect(hitNodeIn(nodes, { x: 50, y: 30 })?.id).toBe(2);
    expect(hitNodeIn(nodes, { x: 10, y: 10 })?.id).toBe(1);
    expect(hitNodeIn(nodes, { x: 900, y: 900 })).toBeUndefined();
    const pins = [
      { id: 10, nodeId: 1 },
      { id: 11, nodeId: 1 },
      { id: 20, nodeId: 2 },
    ];
    const index = indexPinsByNode(pins);
    expect(index.get(1)?.map((pin) => pin.id)).toEqual([10, 11]);
    expect(index.get(2)).toHaveLength(1);
  });

  test("500 nodos: el frame baja de N²·P visitas a una pasada por los pines (P225)", () => {
    const nodes = 500;
    const pinsPerNode = 8;
    const before = framePinVisits(nodes, pinsPerNode, false);
    const after = framePinVisits(nodes, pinsPerNode, true);
    // Antes: 500 hit-tests × 500 nodos × 4000 pines = 1e9. Después: 4000.
    expect(before).toBe(500 * 500 * 4000);
    expect(after).toBe(4000);
    expect(before / after).toBe(250_000);

    const rects = Array.from({ length: nodes }, (_, index) => ({
      id: index + 1,
      x: (index % 25) * 260,
      y: Math.floor(index / 25) * 180,
      width: 250,
      height: 160,
    }));
    const started = performance.now();
    for (let query = 0; query < 1000; query += 1) {
      hitNodeIn(rects, { x: 20 + (query % 25) * 260, y: 30 });
    }
    expect(performance.now() - started).toBeLessThan(80);
  });
});
