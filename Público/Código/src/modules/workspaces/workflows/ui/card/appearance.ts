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
  const destination = isCallNode(node) ? callDestinations[node.type].short : undefined;
  const context = trigger ?? destination ?? definition.title;
  const subtitle = `${nodeFamilies[definition.family].label} · ${context}`;
  const titles = band.createDiv({ cls: "composio-workflow-node-titles" });
  titles.createEl("h3", { cls: "composio-workflow-node-title", text: heading });
  titles.createDiv({ cls: "composio-workflow-node-subtitle", text: subtitle });
}

type PortKind = "exec" | "list" | "value";

function appendPin(
  row: HTMLElement,
  side: "in" | "out",
  label: string,
  kind: PortKind,
  extraClass?: string,
): void {
  const pin = row.createSpan({
    cls: [
      "composio-workflow-pin",
      `is-${side}`,
      `is-${kind}`,
      extraClass,
    ].filter(Boolean).join(" "),
    attr: { "aria-label": label },
  });
  pin.createSpan({ cls: "composio-workflow-pin-glyph", attr: { "aria-hidden": "true" } });
  pin.createSpan({ cls: "composio-workflow-pin-label", text: label });
}

export function renderNodePorts(root: HTMLElement, node: WorkflowNode): void {
  const ports = root.createDiv({
    cls: "composio-workflow-ports",
    attr: { role: "group", "aria-label": t("wf.portsLabel") },
  });

  const flow = ports.createDiv({ cls: "composio-workflow-pin-row" });
  if (node.type !== "event") appendPin(flow, "in", t("wf.portIn"), "exec");
  if (node.type === "if") {
    appendPin(flow, "out", t("block.yes"), "exec", "is-yes");
    const noRow = ports.createDiv({ cls: "composio-workflow-pin-row" });
    appendPin(noRow, "out", t("block.no"), "exec", "is-no");
    if (node.op !== "exists") {
      const valueRow = ports.createDiv({ cls: "composio-workflow-pin-row" });
      appendPin(valueRow, "in", t("wf.editor.value"), "value");
    }
  } else if (node.type !== "print") {
    appendPin(flow, "out", t("wf.portOut"), "exec");
  }

  if (node.type === "event" && node.inputs) {
    for (const [key, input] of Object.entries(node.inputs)) {
      if (input.type !== "number") continue;
      const row = ports.createDiv({ cls: "composio-workflow-pin-row" });
      appendPin(row, "out", key, "value");
    }
  }
}

export const nodeDetail = nodeSummary;
