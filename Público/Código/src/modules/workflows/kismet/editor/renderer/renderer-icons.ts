import { glyphAccents } from "../../nodes/library";

/**
 * Iconos de línea de la cabecera del nodo (P218), en una rejilla de 16×16
 * dibujada con Canvas 2D. Cada clave es el `glyph` de un tipo de nodo o de
 * un subtipo de Evento; el acento sale de su definición (P242).
 */
export type HeaderIconStyle = {
  accent: number;
  strokes: ReadonlyArray<ReadonlyArray<readonly [number, number]>>;
};

const FALLBACK_ACCENT = 0x98a4b5;

const STROKES: Record<string, ReadonlyArray<ReadonlyArray<readonly [number, number]>>> = {
  zap: [[[9, 1], [3, 9], [7, 9], [6, 15], [13, 7], [9, 7], [9, 1]]],
  "file-clock": [
    [[6, 13], [3, 13], [3, 2], [9, 2], [12, 5], [12, 6]],
    [[9, 2], [9, 5], [12, 5]],
    [[11, 7], [14, 8], [15, 11], [14, 14], [11, 15], [8, 14], [7, 11], [8, 8], [11, 7]],
    [[11, 9], [11, 11], [13, 11]],
  ],
  "file-input": [
    [[6, 5], [6, 2], [11, 2], [14, 5], [14, 14], [6, 14], [6, 11]],
    [[11, 2], [11, 5], [14, 5]],
    [[1, 8], [10, 8]],
    [[7, 5], [10, 8], [7, 11]],
  ],
  "file-pen": [
    [[7, 14], [3, 14], [3, 2], [9, 2], [12, 5], [12, 7]],
    [[9, 2], [9, 5], [12, 5]],
    [[8, 15], [8, 13], [13, 8], [15, 10], [10, 15], [8, 15]],
  ],
  timer: [
    [[8, 4], [11.5, 5.5], [13, 9], [11.5, 12.5], [8, 14], [4.5, 12.5], [3, 9], [4.5, 5.5], [8, 4]],
    [[6, 1], [10, 1]],
    [[8, 1], [8, 4]],
    [[8, 9], [10.5, 6.5]],
  ],
  "calendar-clock": [
    [[7, 14], [2, 14], [2, 3], [13, 3], [13, 6]],
    [[2, 6], [13, 6]],
    [[5, 1], [5, 4]],
    [[10, 1], [10, 4]],
    [[12, 8.5], [14.5, 9.5], [15.5, 12], [14.5, 14.5], [12, 15.5], [9.5, 14.5], [8.5, 12], [9.5, 9.5], [12, 8.5]],
    [[12, 10.5], [12, 12], [13.2, 12.8]],
  ],
  radio: [
    [[7, 8], [8, 7], [9, 8], [8, 9], [7, 8]],
    [[5, 5], [4, 8], [5, 11]],
    [[11, 5], [12, 8], [11, 11]],
    [[3, 3], [1, 6], [1, 10], [3, 13]],
    [[13, 3], [15, 6], [15, 10], [13, 13]],
  ],
  tool: [
    [[5, 2], [5, 6]],
    [[11, 2], [11, 6]],
    [[3, 6], [13, 6], [13, 8], [11, 11], [5, 11], [3, 8], [3, 6]],
    [[8, 11], [8, 15]],
  ],
  dataview: [
    [[3, 4], [5, 2], [11, 2], [13, 4], [11, 6], [5, 6], [3, 4], [3, 12], [5, 14], [11, 14], [13, 12], [13, 4]],
    [[3, 8], [5, 10], [11, 10], [13, 8]],
  ],
  templater: [
    [[4, 14], [4, 2], [10, 2], [13, 5], [13, 14], [4, 14]],
    [[10, 2], [10, 5], [13, 5]],
    [[6, 9], [11, 9]],
    [[8.5, 6.5], [8.5, 11.5]],
  ],
  if: [
    [[3, 8], [8, 8], [8, 3], [13, 3]],
    [[8, 8], [8, 13], [13, 13]],
    [[11, 1], [13, 3], [11, 5]],
    [[11, 11], [13, 13], [11, 15]],
  ],
  for: [
    [[12, 6], [10, 3], [5, 3], [3, 5], [3, 8]],
    [[9, 6], [12, 6], [12, 3]],
    [[4, 10], [6, 13], [11, 13], [13, 11], [13, 8]],
    [[7, 10], [4, 10], [4, 13]],
  ],
  set: [[[3, 5], [13, 5]], [[3, 11], [13, 11]]],
  get: [[[3, 3], [3, 13]], [[5, 8], [13, 8]], [[10, 5], [13, 8], [10, 11]]],
  // Familia Datos (P258): un icono por grupo; `data` es el genérico.
  data: [[[5, 3], [3, 3], [3, 13], [5, 13]], [[11, 3], [13, 3], [13, 13], [11, 13]], [[7, 6], [7, 10]], [[9, 6], [9, 10]]],
  "data-logic": [[[3, 6], [13, 6]], [[3, 10], [13, 10]], [[10, 3], [6, 13]]],
  "data-object": [
    [[6, 2], [4, 3], [4, 7], [2, 8], [4, 9], [4, 13], [6, 14]],
    [[10, 2], [12, 3], [12, 7], [14, 8], [12, 9], [12, 13], [10, 14]],
  ],
  "data-convert": [[[3, 5], [13, 5]], [[10, 2], [13, 5], [10, 8]], [[13, 11], [3, 11]], [[6, 8], [3, 11], [6, 14]]],
  "data-text": [[[3, 3], [13, 3]], [[8, 3], [8, 13]], [[6, 13], [10, 13]]],
  "data-array": [[[5, 2], [3, 2], [3, 14], [5, 14]], [[11, 2], [13, 2], [13, 14], [11, 14]], [[6, 5], [10, 5]], [[6, 8], [10, 8]], [[6, 11], [10, 11]]],
  "data-math": [[[8, 2], [8, 8]], [[5, 5], [11, 5]], [[5, 12], [11, 12]]],
  "data-date": [
    [[2, 3], [14, 3], [14, 14], [2, 14], [2, 3]],
    [[2, 6], [14, 6]],
    [[5, 1], [5, 4]],
    [[11, 1], [11, 4]],
    [[5, 9], [7, 9]], [[9, 9], [11, 9]], [[5, 11.5], [7, 11.5]],
  ],
  call: [
    [[3, 3], [3, 13], [13, 13], [13, 9]],
    [[7, 9], [13, 3]],
    [[8, 3], [13, 3], [13, 8]],
  ],
  print: [
    [[3, 3], [13, 3], [13, 11], [3, 11], [3, 3]],
    [[8, 11], [8, 14]],
    [[5, 14], [11, 14]],
    [[6, 6], [10, 6]],
    [[6, 8], [9, 8]],
  ],
  return: [
    [[8, 3], [3, 3], [3, 13], [8, 13]],
    [[6, 8], [14, 8]],
    [[11, 5], [14, 8], [11, 11]],
  ],
};

const FALLBACK_STROKES: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [[4, 4], [12, 4], [12, 12], [4, 12], [4, 4]],
];

/** Estilo de cabecera por clave de apariencia (icono de evento o tipo de nodo). */
export const headerStyles: Record<string, HeaderIconStyle> = Object.fromEntries(
  Object.entries(STROKES).map(([key, strokes]) => [
    key,
    { accent: glyphAccents[key] ?? FALLBACK_ACCENT, strokes },
  ]),
);

export function headerStyleFor(appearance: string): HeaderIconStyle {
  return headerStyles[appearance] ?? { accent: FALLBACK_ACCENT, strokes: FALLBACK_STROKES };
}

/** Dibuja el icono de línea centrado en (cx, cy), en unidades del mundo. */
export function drawHeaderIcon(
  ctx: CanvasRenderingContext2D,
  appearance: string,
  cx: number,
  cy: number,
  color: string,
): void {
  const { strokes } = headerStyleFor(appearance);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.45;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of strokes) {
    ctx.beginPath();
    stroke.forEach(([x, y], index) => {
      const px = cx + x - 8;
      const py = cy + y - 8;
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }
  ctx.restore();
}
