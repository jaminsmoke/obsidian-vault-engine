import type { MessageKey } from "../../../core/i18n";

export type FrameCommand = {
  /** Tipo de bloque `composio` (`value`, `table`, `form`…). */
  type: string;
  /** Clave de i18n con el nombre visible del tipo. */
  nameKey: MessageKey;
  icon: string;
};

/**
 * Tipos insertables desde la paleta y desde toolbars externas.
 * El orden coincide con el de `blockOptions` cuando no hay ficha.
 */
export const FRAME_COMMANDS: readonly FrameCommand[] = [
  { type: "value", nameKey: "docbar.type.value", icon: "text" },
  { type: "fields", nameKey: "docbar.type.fields", icon: "list" },
  { type: "list", nameKey: "docbar.type.list", icon: "list-tree" },
  { type: "table", nameKey: "docbar.type.table", icon: "table" },
  { type: "chart", nameKey: "docbar.type.chart", icon: "bar-chart" },
  { type: "timeline", nameKey: "docbar.type.timeline", icon: "calendar-range" },
  { type: "form", nameKey: "docbar.type.form", icon: "form-input" },
  { type: "actions", nameKey: "docbar.type.actions", icon: "mouse-pointer-click" },
  { type: "button", nameKey: "docbar.type.button", icon: "square" },
];

/** Decide si el comando prefiere un tipo, lo ofrece o avisa de que no encaja. */
export function frameChoice(
  types: string[],
  preferred?: string,
): { target?: string; offer: string[]; unsupported?: string } {
  if (!preferred) return { offer: types };
  if (types.includes(preferred)) return { target: preferred, offer: [] };
  return { offer: types, unsupported: preferred };
}
