/**
 * Geometría pura del renderer TypeScript del editor (P218): cámara, layout
 * de nodos y hit-testing, sin DOM. Nodo de 250 de ancho, filas de 24 y
 * banda de cabecera de 48; pines a 16 del borde interior.
 */

export type Point = { x: number; y: number };
export type Rect = { x: number; y: number; width: number; height: number };
export type Camera = { offsetX: number; offsetY: number; zoom: number };

export const NODE_WIDTH = 250;
export const HEADER_HEIGHT = 48;
export const BODY_TOP_PAD = 6;
export const ROW_HEIGHT = 24;
/** Distancia del centro del pin al borde interior del nodo (P245). */
export const PIN_INSET = 16;
/** Hueco entre el centro del pin y su etiqueta. */
export const PIN_LABEL_GAP = 13;
/** Margen mínimo entre cualquier glifo de pin y el borde del nodo. */
export const PIN_MIN_MARGIN = 8;
export const MIN_ZOOM = 0.15;
export const MAX_ZOOM = 3;

export function createCamera(): Camera {
  return { offsetX: 0, offsetY: 0, zoom: 1 };
}

/** screen = (world + offset) * zoom */
export function worldToScreen(camera: Camera, point: Point): Point {
  return {
    x: (point.x + camera.offsetX) * camera.zoom,
    y: (point.y + camera.offsetY) * camera.zoom,
  };
}

export function screenToWorld(camera: Camera, point: Point): Point {
  return {
    x: point.x / camera.zoom - camera.offsetX,
    y: point.y / camera.zoom - camera.offsetY,
  };
}

export function zoomAt(camera: Camera, screenPoint: Point, factor: number): Camera {
  const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, camera.zoom * factor));
  const anchor = screenToWorld(camera, screenPoint);
  return {
    zoom,
    offsetX: screenPoint.x / zoom - anchor.x,
    offsetY: screenPoint.y / zoom - anchor.y,
  };
}

/** Cámara que encuadra los rects dados con un margen, centrando el conjunto. */
export function fitCamera(rects: readonly Rect[], viewport: { width: number; height: number }, padding = 48): Camera {
  if (rects.length === 0 || viewport.width <= 0 || viewport.height <= 0) return createCamera();
  const left = Math.min(...rects.map((r) => r.x));
  const top = Math.min(...rects.map((r) => r.y));
  const right = Math.max(...rects.map((r) => r.x + r.width));
  const bottom = Math.max(...rects.map((r) => r.y + r.height));
  const width = Math.max(1, right - left);
  const height = Math.max(1, bottom - top);
  const zoom = Math.min(
    1.5,
    Math.max(MIN_ZOOM, Math.min(viewport.width / (width + padding * 2), viewport.height / (height + padding * 2))),
  );
  return {
    zoom,
    offsetX: viewport.width / (2 * zoom) - (left + width / 2),
    offsetY: viewport.height / (2 * zoom) - (top + height / 2),
  };
}

/** Centra un punto del mundo en la pantalla sin cambiar el zoom. */
export function centerOn(camera: Camera, worldPoint: Point, viewport: { width: number; height: number }): Camera {
  return {
    zoom: camera.zoom,
    offsetX: viewport.width / (2 * camera.zoom) - worldPoint.x,
    offsetY: viewport.height / (2 * camera.zoom) - worldPoint.y,
  };
}

export type HitRect = { id: number; x: number; y: number; width: number; height: number };

/**
 * Nodo bajo el punto. El último de la lista está encima (orden de pintado).
 * O(N) pruebas de rectángulo; no recorre pines (P225).
 */
export function hitNodeIn(nodes: readonly HitRect[], world: Point): HitRect | undefined {
  for (let index = nodes.length - 1; index >= 0; index -= 1) {
    const node = nodes[index];
    if (!node) continue;
    if (
      world.x >= node.x &&
      world.x <= node.x + node.width &&
      world.y >= node.y &&
      world.y <= node.y + node.height
    ) {
      return node;
    }
  }
  return undefined;
}

export function indexPinsByNode<T extends { nodeId: number }>(pins: Iterable<T>): Map<number, T[]> {
  const index = new Map<number, T[]>();
  for (const pin of pins) {
    const list = index.get(pin.nodeId);
    if (list) list.push(pin);
    else index.set(pin.nodeId, [pin]);
  }
  return index;
}

/**
 * Visitas a pines de un frame con el ratón encima.
 * Antes: cada nodo llamaba a hit-test, y cada hit-test filtraba todos los pines.
 * Después: un solo hit-test y cada nodo lee solo sus pines indexados.
 */
export function framePinVisits(nodeCount: number, pinsPerNode: number, indexed: boolean): number {
  const pins = nodeCount * pinsPerNode;
  if (nodeCount <= 0) return 0;
  return indexed ? pins : nodeCount * nodeCount * pins;
}

export function nodeBodyHeight(pins: readonly { row: number }[]): number {
  const rows = pins.reduce((max, pin) => Math.max(max, pin.row + 1), 1);
  return HEADER_HEIGHT + BODY_TOP_PAD + ROW_HEIGHT * rows;
}

/**
 * Extensión horizontal del glifo respecto a su centro: `0` flujo (chevron),
 * resto datos (círculo de radio 5). Incluye el medio trazo.
 */
export function pinGlyphExtent(kind: number): { left: number; right: number } {
  return kind === 0 ? { left: 7, right: 8 } : { left: 6, right: 6 };
}

/**
 * Centro del pin, fuente única para dibujo, hit-test y extremos de cable.
 * Entradas y salidas quedan dentro del cuerpo, a `PIN_INSET` del borde (P245).
 */
export function pinCenter(nodePosition: Point, pin: { input: boolean; row: number }): Point {
  return {
    x: nodePosition.x + (pin.input ? PIN_INSET : NODE_WIDTH - PIN_INSET),
    y: nodePosition.y + HEADER_HEIGHT + BODY_TOP_PAD + pin.row * ROW_HEIGHT + ROW_HEIGHT / 2,
  };
}

/** Puntos de control del bezier horizontal estilo node-editor. */
export function linkControls(a: Point, b: Point): [Point, Point] {
  const dx = Math.max(50, Math.abs(b.x - a.x) * 0.5);
  return [
    { x: a.x + dx, y: a.y },
    { x: b.x - dx, y: b.y },
  ];
}

export function bezierPoint(a: Point, c1: Point, c2: Point, b: Point, t: number): Point {
  const u = 1 - t;
  const w0 = u * u * u;
  const w1 = 3 * u * u * t;
  const w2 = 3 * u * t * t;
  const w3 = t * t * t;
  return {
    x: w0 * a.x + w1 * c1.x + w2 * c2.x + w3 * b.x,
    y: w0 * a.y + w1 * c1.y + w2 * c2.y + w3 * b.y,
  };
}

export function distanceToLink(a: Point, b: Point, point: Point): number {
  const [c1, c2] = linkControls(a, b);
  let best = Number.POSITIVE_INFINITY;
  for (let i = 0; i <= 24; i++) {
    const p = bezierPoint(a, c1, c2, b, i / 24);
    best = Math.min(best, Math.hypot(p.x - point.x, p.y - point.y));
  }
  return best;
}

/** Recorta por caracteres: `…` final con tres puntos. */
export function shortenLabel(text: string, maxChars = 14): string {
  const chars = [...text];
  if (chars.length <= maxChars) return text;
  return chars.slice(0, maxChars).join("") + "...";
}
