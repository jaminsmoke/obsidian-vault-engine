/**
 * Fuente única de color de los nodos (P117, P242).
 * - `canvas`: índice de color del formato Canvas (1 rojo, 2 naranja,
 *   3 amarillo, 4 verde, 5 cian, 6 morado) que se guarda en cada tarjeta.
 * - `accent`: RGB del acento, por familia y por tipo.
 * Las familias (`families/*`), la cabecera del editor (`renderer-icons.ts`)
 * y la tarjeta de panel (`--workflow-color`) leen de aquí; no hay colores
 * de familia en CSS.
 */
export type PaletteFamily = "event" | "variable" | "vault" | "data" | "control" | "output" | "composio" | "dataview" | "templater"
  | "http"
  | "mcp";
export type PaletteKind =
  | "event"
  | "tool"
  | "account"
  | "dataview"
  | "templater"
  | "for"
  | "switch"
  | "sequence"
  | "delay"
  | "break"
  | "continue"
  | "try"
  | "set"
  | "get"
  | "data"
  | "vault"
  | "if"
  | "call"
  | "provider"
  | "print"
  | "return"
  | "notice";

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
  event: { canvas: "1", accent: 0xc03a47 },
  variable: { canvas: "6", accent: 0xd18cab },
  vault: { canvas: "4", accent: 0x3f8f6b },
  data: { canvas: "3", accent: 0xc9c04e },
  control: { canvas: "2", accent: 0xeeb15f },
  output: { canvas: "4", accent: 0x86c26f },
  composio: { canvas: "5", accent: 0x4ab3d2 },
  dataview: { canvas: "5", accent: 0x8497e8 },
  templater: { canvas: "6", accent: 0xbe8ee1 },
  http: { canvas: "5", accent: 0x5aa9c9 },
  mcp: { canvas: "6", accent: 0x9a8cd0 },
};

export const typePalette: Record<PaletteKind, TypeSwatch> = {
  event: { family: "event", accent: 0xc03a47 },
  tool: { family: "composio", accent: 0x4ab3d2 },
  account: { family: "composio", accent: 0x9a78c4 },
  dataview: { family: "dataview", accent: 0x8497e8 },
  templater: { family: "templater", accent: 0xbe8ee1 },
  if: { family: "control", accent: 0xeeb15f },
  for: { family: "control", accent: 0xd8905d },
  switch: { family: "control", accent: 0xe8a04a },
  sequence: { family: "control", accent: 0xd9b56e },
  delay: { family: "control", accent: 0xc99a6a },
  break: { family: "control", accent: 0xd97a5d },
  continue: { family: "control", accent: 0xcfa065 },
  try: { family: "control", accent: 0xe0864f },
  set: { family: "variable", accent: 0xd18cab },
  get: { family: "variable", accent: 0xb87aa0 },
  data: { family: "data", accent: 0xc9c04e },
  vault: { family: "vault", accent: 0x3f8f6b },
  call: { family: "vault", accent: 0x719fcd },
  print: { family: "output", accent: 0x86c26f },
  return: { family: "output", accent: 0x56bda8 },
  notice: { family: "output", accent: 0x6fbf8f },
  provider: { family: "output", accent: 0x6fbf8f },
};

/**
 * Color de cada tipo de pin de datos (P256). `Array` y `Number` conservan el
 * cyan y el naranja de los pines de lista y número anteriores; el flujo no
 * lleva color propio (lo pinta el renderer según el tema).
 */
export const pinPalette = {
  Any: 0x9aa0a6,
  String: 0xe06cc4,
  Number: 0xedb06b,
  Boolean: 0xd94a4a,
  Array: 0x66bfe0,
  Object: 0x4f6fe0,
  Project: 0xe8e4d8,
  Zone: 0xe6c84f,
  Subvault: 0xc9a24a,
  Folder: 0xa8b56a,
  File: 0x7bd88f,
  Workflow: 0x2fb5a0,
  Account: 0xbe8ee1,
  Date: 0xb7c24a,
} as const;

export function accentCss(accent: number): string {
  return `#${accent.toString(16).padStart(6, "0")}`;
}
