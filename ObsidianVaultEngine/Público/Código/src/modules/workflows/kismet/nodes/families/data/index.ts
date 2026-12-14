import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";
import type { DataNode } from "../../types";
import { dataSpec, type DataGroup, type DataOp } from "./ops";

/** Icono Lucide de cada subgrupo de Datos (paleta y Details). */
export const dataGroupIcons: Record<DataGroup, string> = {
  logic: "scale", object: "braces", convert: "repeat", text: "type", array: "list", math: "calculator", date: "calendar",
};

export function dataGroupLabel(group: DataGroup): string {
  return t(`wf.data.group.${group}`);
}

export function dataOpTitle(op: DataOp): string {
  return t(`wf.data.op.${op}`);
}

export function dataOpHelp(op: DataOp): string {
  return t(`wf.data.help.${op}`);
}

/** Clave del icono de cabecera del editor según el subgrupo. */
export function dataGlyph(node: Pick<DataNode, "op">): string {
  return `data-${dataSpec(node.op).group}`;
}

/** YAML inicial de cada operación (ajustes obligatorios con un valor de ejemplo). */
function body(op: DataOp): string[] {
  const lines = [`op: ${op}`];
  switch (op) {
    case "compare": return [...lines, "cmp: eq"];
    case "make-object":
    case "break-object": return [...lines, "fields:", "  valor: Any"];
    case "get-field":
    case "set-field":
    case "map-field": return [...lines, "path: campo"];
    case "format-text": return [...lines, 'template: "Hola, {nombre}"', "fields:", "  nombre: String"];
    case "format-date": return [...lines, "pattern: YYYY-MM-DD"];
    default: return lines;
  }
}

/**
 * Familia Datos (P258): un solo tipo de nodo, `data`, puro; la operación
 * (`op`) se elige en la paleta como los subtipos de Evento.
 */
const data: NodeDefinition = {
  type: "data", family: "data", icon: "binary", glyph: "data", accent: typePalette.data.accent, prefix: "dato",
  get title() { return t("wf.node.data.title"); },
  get help() { return t("wf.node.data.help"); },
  size: { width: 240, height: 140 },
  body: (creation) => body(creation.dataOp ?? "compare"),
  pure: { cacheable: true },
};

export const dataFamily: FamilyDefinition = {
  id: "data",
  get label() { return t("wf.family.data"); },
  ...familyPalette.data,
  nodes: [data],
};
