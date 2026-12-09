import { setIcon } from "obsidian";
import { t } from "../../../../../core/i18n";
import { nodeFamilies, nodeLibrary } from "../../nodes/library";
import { describeNodeState } from "../../nodes/state";
import { nodeSummary } from "../../nodes/summary";
import type { EventKind, WorkflowNode } from "../../nodes/types";

export { describeNodeState };

const eventIcons = { manual: "zap", "page-open": "file-clock", custom: "radio" } as const;

function eventLabel(kind: EventKind): string {
  if (kind === "page-open") return t("wf.event.pageOpen");
  return kind === "custom" ? t("wf.event.custom") : t("wf.event.manual");
}

export function renderNodeHeading(root: HTMLElement, node: WorkflowNode): void {
  const definition = nodeLibrary[node.type];
  const header = root.createDiv({ cls: "composio-workflow-node-heading" });
  const icon = header.createSpan({ cls: "composio-workflow-icon", attr: { "aria-hidden": "true" } });
  const event = node.type === "event" ? node : undefined;
  setIcon(icon, event ? eventIcons[event.event] : definition.icon);
  const title = header.createDiv();
  const family = nodeFamilies[definition.family].label;
  const trigger = event && eventLabel(event.event);
  const heading = node.label ?? event?.name ?? trigger ?? definition.title;
  title.createDiv({ cls: "composio-workflow-family", text: trigger && heading !== trigger ? `${family} · ${trigger}` : family });
  title.createEl("h3", { text: heading });
  const detail = event?.legacyStart ? t("wf.event.legacy") : event?.name;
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


