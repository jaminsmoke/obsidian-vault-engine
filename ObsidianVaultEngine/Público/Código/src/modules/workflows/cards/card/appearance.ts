import { setIcon } from "obsidian";
import { flowOutputs, hasFlowInput } from "../../kismet/nodes/flow-ports";
import { t } from "../../../../core/i18n";
import { callDestinations, isCallNode } from "../../kismet/nodes/families/call/presentation";
import { vaultOpTitle } from "../../kismet/nodes/families/vault";
import { describeEvent } from "../../kismet/nodes/families/event/presentation";
import { nodeFamilies, nodeLibrary } from "../../kismet/nodes/library";
import { providerPresentation } from "../../kismet/nodes/providers/presentation";
import type { WorkflowNode } from "../../kismet/nodes/types";

export function renderNodeHeading(root: HTMLElement, node: WorkflowNode): void {
  const definition = nodeLibrary[node.type];
  const header = root.createDiv({ cls: "ve-workflow-node-heading" });
  const band = header.createDiv({ cls: "ve-workflow-node-band" });
  const icon = band.createSpan({ cls: "ve-workflow-icon", attr: { "aria-hidden": "true" } });
  const event = node.type === "event" ? node : undefined;
  const presentation = event && describeEvent(event);
  const provider = node.type === "provider" ? providerPresentation(node) : undefined;
  setIcon(icon, presentation?.icon ?? provider?.icon ?? definition.icon);
  const trigger = presentation?.subtype;
  const heading = node.label ?? event?.name ?? trigger ?? definition.title;
  const destination = isCallNode(node) ? callDestinations[node.type].short : undefined;
  const vault = node.type === "vault" ? vaultOpTitle(node.op) : undefined;
  const context = trigger ?? destination ?? vault ?? provider?.title ?? definition.title;
  const subtitle = `${nodeFamilies[definition.family].label} · ${context}`;
  const titles = band.createDiv({ cls: "ve-workflow-node-titles" });
  titles.createEl("h3", { cls: "ve-workflow-node-title", text: heading });
  titles.createDiv({ cls: "ve-workflow-node-subtitle", text: subtitle });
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
      "ve-workflow-pin",
      `is-${side}`,
      `is-${kind}`,
      extraClass,
    ].filter(Boolean).join(" "),
    attr: { "aria-label": label },
  });
  pin.createSpan({ cls: "ve-workflow-pin-glyph", attr: { "aria-hidden": "true" } });
  pin.createSpan({ cls: "ve-workflow-pin-label", text: label });
}

export function renderNodePorts(root: HTMLElement, node: WorkflowNode): void {
  const ports = root.createDiv({
    cls: "ve-workflow-ports",
    attr: { role: "group", "aria-label": t("wf.portsLabel") },
  });

  const flow = ports.createDiv({ cls: "ve-workflow-pin-row" });
  if (hasFlowInput(node)) appendPin(flow, "in", t("wf.portIn"), "exec");
  if (node.type === "if") {
    appendPin(flow, "out", t("block.yes"), "exec", "is-yes");
    const noRow = ports.createDiv({ cls: "ve-workflow-pin-row" });
    appendPin(noRow, "out", t("block.no"), "exec", "is-no");
    if (node.op !== "exists") {
      const valueRow = ports.createDiv({ cls: "ve-workflow-pin-row" });
      appendPin(valueRow, "in", t("wf.editor.value"), "value");
    }
  } else {
    // P260: ForEach, Switch, Sequence y Try tienen varias salidas; Print, Break y Continue, ninguna.
    flowOutputs(node).forEach((output, index) => {
      const row = index === 0 ? flow : ports.createDiv({ cls: "ve-workflow-pin-row" });
      appendPin(row, "out", output.port === "next" ? t("wf.portOut") : output.label, "exec");
    });
  }

  if (node.type === "event" && node.inputs) {
    for (const [key, input] of Object.entries(node.inputs)) {
      if (input.type !== "number") continue;
      const row = ports.createDiv({ cls: "ve-workflow-pin-row" });
      appendPin(row, "out", key, "value");
    }
  }
}
