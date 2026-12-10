/**
 * Fuente única de color (P117).
 * - `canvas`: índice nativo del Canvas de Obsidian (1–6), por familia.
 * - `accent`: RGB del acento del editor integrado (header.cpp), por tipo.
 * Mantener `header.cpp` alineado; el test `node-palette.test.ts` lo comprueba.
 */
export type PaletteFamily = "event" | "call" | "control" | "variable" | "output";
export type PaletteKind =
  | "event"
  | "tool"
  | "dataview"
  | "templater"
  | "for"
  | "set"
  | "if"
  | "call"
  | "print"
  | "return";

export type FamilySwatch = {
  canvas: "1" | "2" | "3" | "4" | "5" | "6";
  /** Tono base de la familia (mismo RGB que el tipo representativo). */
  accent: number;
};

export type TypeSwatch = {
  family: PaletteFamily;
  accent: number;
};

export const familyPalette: Record<PaletteFamily, FamilySwatch> = {
  event: { canvas: "6", accent: 0xc03a47 },
  call: { canvas: "5", accent: 0x4ab3d2 },
  control: { canvas: "3", accent: 0xeeb15f },
  variable: { canvas: "2", accent: 0xd18cab },
  output: { canvas: "4", accent: 0x86c26f },
};

export const typePalette: Record<PaletteKind, TypeSwatch> = {
  event: { family: "event", accent: 0xc03a47 },
  tool: { family: "call", accent: 0x4ab3d2 },
  dataview: { family: "call", accent: 0x8497e8 },
  templater: { family: "call", accent: 0xbe8ee1 },
  if: { family: "control", accent: 0xeeb15f },
  for: { family: "control", accent: 0xd8905d },
  set: { family: "variable", accent: 0xd18cab },
  call: { family: "call", accent: 0x719fcd },
  print: { family: "output", accent: 0x86c26f },
  return: { family: "output", accent: 0x56bda8 },
};

/** Clave de icono en header.cpp → tipo (o alias de evento). */
export const headerAccentKeys: Record<string, number> = {
  zap: typePalette.event.accent,
  "file-clock": typePalette.event.accent,
  radio: typePalette.event.accent,
  history: typePalette.event.accent,
  tool: typePalette.tool.accent,
  dataview: typePalette.dataview.accent,
  templater: typePalette.templater.accent,
  if: typePalette.if.accent,
  for: typePalette.for.accent,
  set: typePalette.set.accent,
  call: typePalette.call.accent,
  print: typePalette.print.accent,
  return: typePalette.return.accent,
};

export function canvasColorForFamily(family: PaletteFamily): FamilySwatch["canvas"] {
  return familyPalette[family].canvas;
}

export function accentForType(type: PaletteKind): number {
  return typePalette[type].accent;
}

export function accentHex(accent: number): string {
  return `#${accent.toString(16).padStart(6, "0")}`;
}
