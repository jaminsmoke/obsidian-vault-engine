import { parseYaml } from "obsidian";
import { isRecord, optionalText } from "../../../core/data/guards";
import { t } from "../../../core/i18n";
import { isWorkflowSourcePath } from "../kismet/document/format";
import { workflowId } from "../kismet/nodes/outputs";
import { parseWorkflowNode } from "../kismet/nodes/parse";
import type { WorkflowNode } from "../kismet/nodes/types";
import { isValidBaseRef } from "../shared/base-ref";

export type Panel = {
  type: "view";
  canvas?: string;
  workflow?: string;
  /** Identificador del nodo event; `start` se acepta como alias legado. */
  event?: string;
  start?: string;
  output?: string;
  base?: string;
  label?: string;
  with?: Record<string, unknown>;
  publish?: boolean;
};

export function parseCard(source: string): WorkflowNode | Panel {
  const data = parseYaml(source) as unknown;
  if (!isRecord(data) || data.type !== "view") return parseWorkflowNode(data);
  const workflow = workflowId(data.workflow);
  const canvas = optionalText(data.canvas);
  const start = optionalText(data.start);
  const event = optionalText(data.event) ?? start;
  if (!workflow && (!canvas || !isWorkflowSourcePath(canvas) || !event)) {
    throw new Error(t("wfe.viewNeedsId"));
  }
  if (workflow && canvas) throw new Error(t("wfe.viewWorkflowOrCanvas"));
  const base = optionalText(data.base);
  if (base && !isValidBaseRef(base)) {
    throw new Error(t("wfe.viewBase"));
  }
  if (data.with !== undefined && !isRecord(data.with)) {
    throw new Error(t("wfe.viewWith"));
  }
  if (data.publish !== undefined && typeof data.publish !== "boolean") {
    throw new Error(t("wfe.viewPublish"));
  }
  return {
    type: "view", canvas, workflow, event, start, base, output: optionalText(data.output), label: optionalText(data.label),
    with: isRecord(data.with) ? data.with : undefined,
    publish: data.publish === true ? true : undefined,
  };
}
