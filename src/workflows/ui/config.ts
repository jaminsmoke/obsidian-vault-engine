import { parseYaml } from "obsidian";
import { isRecord } from "../../blocks/helpers";
import { t } from "../../i18n";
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
    throw new Error(t("wfe.viewNeedsId"));
  }
  if (workflow && canvas) throw new Error(t("wfe.viewWorkflowOrCanvas"));
  const base = optionalText(data.base);
  if (base && (!/^[^[\]\r\n#|]+\.base(?:#[^[\]\r\n|#]+)?$/.test(base) || base.split("/").includes(".."))) {
    throw new Error(t("wfe.viewBase"));
  }
  if (data.with !== undefined && !isRecord(data.with)) {
    throw new Error(t("wfe.viewWith"));
  }
  if (data.publish !== undefined && typeof data.publish !== "boolean") {
    throw new Error(t("wfe.viewPublish"));
  }
  return {
    type: "view", canvas, workflow, start, base, output: optionalText(data.output), label: optionalText(data.label),
    with: isRecord(data.with) ? data.with : undefined,
    publish: data.publish === true ? true : undefined,
  };
}
