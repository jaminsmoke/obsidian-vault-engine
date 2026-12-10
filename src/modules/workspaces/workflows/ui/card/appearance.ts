import { setIcon } from "obsidian";
import { t } from "../../../../../core/i18n";
import { callDestinations, isCallNode } from "../../nodes/call-presentation";
import { describeEvent } from "../../nodes/event-presentation";
import { nodeFamilies, nodeLibrary } from "../../nodes/library";
import { describeNodeState } from "../../nodes/state";
import { nodeSummary } from "../../nodes/summary";
import type { WorkflowNode } from "../../nodes/types";

export { describeNodeState };

export function renderNodeHeading(root: HTMLElement, node: WorkflowNode): void {
  const definition = nodeLibrary[node.type];
  const header = root.createDiv({ cls: "composio-workflow-node-heading" });
  const band = header.createDiv({ cls: "composio-workflow-node-band" });
  const icon = band.createSpan({ cls: "composio-workflow-icon", attr: { "aria-hidden": "true" } });
  const event = node.type === "event" ? node : undefined;
  const presentation = event && describeEvent(event);
  setIcon(icon, presentation?.icon ?? definition.icon);
  const trigger = presentation?.subtype;
  const heading = node.label ?? event?.name ?? trigger ?? definition.title;
  band.createEl("h3", { cls: "composio-workflow-node-title", text: heading });
  const destination = isCallNode(node) ? callDestinations[node.type].short : undefined;
  const context = trigger ?? destination;
  const subtitle = context && context !== heading
    ? `${nodeFamilies[definition.family].label} · ${context}`
    : nodeFamilies[definition.family].label === heading ? undefined : nodeFamilies[definition.family].label;
  const detail = presentation?.legacy ?? event?.name;
  const note = [subtitle, detail && detail !== heading ? detail : undefined].filter(Boolean).join(" · ");
  if (note) header.createDiv({ cls: "composio-workflow-node-subtitle", text: note });
}

export function renderNodePorts(root: HTMLElement, node: WorkflowNode): void {
  const ports = root.createDiv({ cls: "composio-workflow-ports", attr: { role: "group", "aria-label": t("wf.portsLabel") } });
  if (node.type !== "event") ports.createSpan({ cls: "composio-workflow-port", text: t("wf.portIn") });
  if (node.type === "if") {
    ports.createSpan({ cls: "composio-workflow-port is-yes", text: t("block.yes"), attr: { "aria-label": t("wf.portYesLabel") } });
    ports.createSpan({ cls: "composio-workflow-port is-no", text: t("block.no"), attr: { "aria-label": t("wf.portNoLabel") } });
  } else if (node.type !== "print") {
    ports.createSpan({ cls: "composio-workflow-port", text: t("wf.portOut") });
  }
}

export const nodeDetail = nodeSummary;


