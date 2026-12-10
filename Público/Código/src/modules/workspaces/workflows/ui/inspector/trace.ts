import { prettyJson } from "../../../../../core/data/json";
import { t } from "../../../../../core/i18n";
import type { NestedTrace, WorkflowTrace } from "../../engine/trace";
import type { WorkflowNodeState } from "../../engine/run";
import { section } from "./settings";

function renderPreview(parent: HTMLElement, data: unknown): void {
  const text = typeof data === "string" ? data : prettyJson(data);
  parent.createEl("pre", { cls: "composio-workflow-payload", text: text || t("wf.out.noData") });
}

export function stateTrace(state: WorkflowNodeState | undefined): WorkflowTrace | undefined {
  if (state?.status === "done" || state?.status === "error") return state.trace;
  return undefined;
}

export function renderTrace(parent: HTMLElement, trace: WorkflowTrace, depth: number): void {
  const meta = parent.createDiv({ cls: "composio-workflow-footer" });
  meta.createSpan({ text: `${trace.ms} ms` });
  if (trace.truncated) meta.createSpan({ text: t("wf.insp.truncated") });
  parent.createDiv({ cls: "composio-workflow-detail", text: t("wf.insp.input") });
  renderPreview(parent, trace.input);
  if (trace.args !== undefined) {
    parent.createDiv({ cls: "composio-workflow-detail", text: t("wf.insp.args") });
    renderPreview(parent, trace.args);
  }
  if (trace.vars !== undefined) {
    parent.createDiv({ cls: "composio-workflow-detail", text: t("wf.insp.vars") });
    renderPreview(parent, trace.vars);
  }
  for (const output of trace.outputs) {
    parent.createDiv({
      cls: "composio-workflow-detail",
      text:
        output.size !== undefined
          ? t("wf.insp.outputSized", { port: output.port, size: output.size })
          : t("wf.insp.outputPort", { port: output.port }),
    });
    renderPreview(parent, output.preview);
  }
  if (depth >= 3 || !trace.nested?.length) return;
  const box = section(parent, t("wf.insp.nested", { count: trace.nested.length }));
  for (const nested of trace.nested) renderNested(box, nested, depth + 1);
}

function renderNested(parent: HTMLElement, nested: NestedTrace, depth: number): void {
  const card = parent.createDiv({ cls: "composio-workflow-inspector-nested" });
  card.createEl("h6", { text: nested.workflow });
  if (nested.error) card.createDiv({ cls: "composio-workflow-inspector-error", text: nested.error });
  card.createDiv({ cls: "composio-workflow-detail", text: t("wf.insp.params") });
  renderPreview(card, nested.params);
  for (const node of nested.nodes) {
    const row = card.createDiv({ cls: "composio-workflow-inspector-nested-node" });
    row.createSpan({ cls: "composio-workflow-inspector-node-name", text: node.label ?? node.id });
    if (node.error) row.createSpan({ cls: "composio-workflow-inspector-error", text: node.error });
    else if (node.trace) row.createSpan({ cls: "composio-workflow-detail", text: `${node.trace.ms} ms` });
    if (node.trace && depth < 3) {
      renderTrace(row.createDiv({ cls: "composio-workflow-inspector-nested-run" }), node.trace, depth + 1);
    }
  }
  if (nested.totalNodes !== undefined) {
    card.createDiv({
      cls: "composio-workflow-detail",
      text: t("wf.insp.nestedCapped", { shown: nested.nodes.length, total: nested.totalNodes }),
    });
  }
}
