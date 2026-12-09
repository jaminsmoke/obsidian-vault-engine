import { setIcon } from "obsidian";
import { asText } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import type { WorkflowNodeState } from "../../engine/run";
import { nodeFamilies, nodeLibrary } from "../../nodes/library";
import type { EventKind, WorkflowNode } from "../../nodes/types";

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

export function nodeDetail(node: WorkflowNode): string | undefined {
  switch (node.type) {
    case "event": {
      if (node.legacyStart) return t("wf.event.legacy");
      const detail = node.workflow ?? (asText(node.value) || undefined);
      if (node.event === "page-open") {
        return [t("wf.event.pageOpen"), detail].filter(Boolean).join(" · ");
      }
      if (node.event === "custom") {
        return [node.name, detail].filter(Boolean).join(" · ");
      }
      return detail;
    }
    case "tool": return node.account ? `${node.tool} · ${node.account}` : node.tool;
    case "call": return node.output ? `${node.workflow} · ${node.output}` : node.workflow;
    case "dataview": {
      const query = node.query.replace(/\s+/g, " ").trim();
      return query.length > 80 ? `${query.slice(0, 77)}…` : query;
    }
    case "templater": return node.name ? `${node.template} · ${node.name}` : node.template;
    case "for": return node.path ? t("wf.forPath", { path: node.path }) : t("wf.forDefault");
    case "set": return `${node.name} = ${asText(node.value)}`;
    case "return": return `${t("wf.returnDetail", { name: node.name })}${node.base ? t("wf.returnBaseSuffix") : ""}`;
    case "if": return node.op === "older-than-days"
      ? t("wf.ifAtLeast", { path: node.path ?? t("wf.ifDate"), value: asText(node.value) })
      : [node.path, node.op, asText(node.value)].filter(Boolean).join(" ");
    default: return undefined;
  }
}

export function describeNodeState(node: WorkflowNode, state: WorkflowNodeState | undefined): string {
  if (!state) return t("wf.state.pending");
  switch (state.status) {
    case "running": return t("detail.running");
    case "error": return state.message;
    case "skipped": return t("wf.state.skipped");
    case "done":
      if (state.count === undefined) return t("wf.state.done");
      if (node.type === "if") return t("wf.state.ifCount", { count: state.count });
      return t("wf.state.items", { count: state.count });
  }
}
