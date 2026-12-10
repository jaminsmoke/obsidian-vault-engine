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
  const icon = header.createSpan({ cls: "composio-workflow-icon", attr: { "aria-hidden": "true" } });
  const event = node.type === "event" ? node : undefined;
  const presentation = event && describeEvent(event);
  setIcon(icon, presentation?.icon ?? definition.icon);
  const title = header.createDiv();
  const family = nodeFamilies[definition.family].label;
  const trigger = presentation?.subtype;
  const destination = isCallNode(node) ? callDestinations[node.type].short : undefined;
  const context = trigger ?? destination;
  const heading = node.label ?? event?.name ?? trigger ?? definition.title;
  title.createDiv({ cls: "composio-workflow-family", text: context && heading !== context ? `${family} · ${context}` : family });
  title.createEl("h3", { text: heading });
  const detail = presentation?.legacy ?? event?.name;
  if (detail && detail !== heading) title.createDiv({ cls: "composio-workflow-detail", text: detail });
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


