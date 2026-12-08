import { parseYaml } from "obsidian";
import { isRecord } from "../../blocks/helpers";
import { isWorkflowSourcePath } from "../canvas/format";
import { workflowId } from "../nodes/outputs";
import { parseWorkflowNode } from "../nodes/parse";
import type { WorkflowNode } from "../nodes/types";

export type Panel = {
  type: "view";
  canvas?: string;
  workflow?: string;
  start?: string;
  output?: string;
  base?: string;
  label?: string;
  with?: Record<string, unknown>;
  publish?: boolean;
};

function optionalText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function parseCard(source: string): WorkflowNode | Panel {
  const data = parseYaml(source) as unknown;
  if (!isRecord(data) || data.type !== "view") return parseWorkflowNode(data);
  const workflow = workflowId(data.workflow);
  const canvas = optionalText(data.canvas);
  const start = optionalText(data.start);
  if (!workflow && (!canvas || !isWorkflowSourcePath(canvas) || !start)) {
    throw new Error("La vista necesita un identificador de workflow, o canvas y start.");
  }
  if (workflow && canvas) throw new Error("Usa workflow o canvas en la vista.");
  const base = optionalText(data.base);
  if (base && (!/^[^[\]\r\n#|]+\.base(?:#[^[\]\r\n|#]+)?$/.test(base) || base.split("/").includes(".."))) {
    throw new Error("Selecciona un archivo .base del paquete y, si quieres, una vista con #.");
  }
  if (data.with !== undefined && !isRecord(data.with)) {
    throw new Error("Los parámetros de la vista van en un objeto with.");
  }
  if (data.publish !== undefined && typeof data.publish !== "boolean") {
    throw new Error("publish debe ser true o false.");
  }
  return {
    type: "view", canvas, workflow, start, base, output: optionalText(data.output), label: optionalText(data.label),
    with: isRecord(data.with) ? data.with : undefined,
    publish: data.publish === true ? true : undefined,
  };
}
