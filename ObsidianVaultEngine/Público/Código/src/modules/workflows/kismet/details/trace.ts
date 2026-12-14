import { prettyJson } from "../../../../core/data/json";
import { t } from "../../../../core/i18n";
import type { NestedTrace, WorkflowNodeState, WorkflowTrace } from "../../run-types";
import { detailInfo } from "./ui/row";

function renderPreview(parent: HTMLElement, data: unknown): void {
  const text = typeof data === "string" ? data : prettyJson(data);
  parent.createEl("pre", { cls: "ve-workflow-payload", text: text || t("wf.out.noData") });
}

export function stateTrace(state: WorkflowNodeState | undefined): WorkflowTrace | undefined {
  if (state?.status === "done" || state?.status === "error") return state.trace;
  return undefined;
}

/**
 * Traza del nodo en la rejilla (P254): `Duración`, `Entrada`, `Argumentos`,
 * `Variables`, `Resultado · puerto` y los flujos llamados, cada uno como fila
 * `Nombre | valor`.
 */
export function traceRows(parent: HTMLElement, trace: WorkflowTrace): void {
  const row = (key: string, label: string) => {
    const info = detailInfo(parent, { key: `run.${key}`, label });
    info.root.classList.add("is-tall");
    return info.value;
  };
  detailInfo(parent, {
    key: "run.duration", label: t("wf.details.runDuration"),
    text: trace.truncated ? `${trace.ms} ms · ${t("wf.details.truncated")}` : `${trace.ms} ms`,
  });
  renderPreview(row("input", t("wf.details.input")), trace.input);
  if (trace.args !== undefined) renderPreview(row("args", t("wf.details.args")), trace.args);
  if (trace.vars !== undefined) renderPreview(row("vars", t("wf.details.vars")), trace.vars);
  for (const output of trace.outputs) {
    const label = output.size !== undefined
      ? t("wf.details.resultSized", { port: output.port, size: output.size })
      : t("wf.details.resultPort", { port: output.port });
    renderPreview(row(`output.${output.port}`, label), output.preview);
  }
  if (!trace.nested?.length) return;
  const nested = row("nested", t("wf.details.nested", { count: trace.nested.length }));
  for (const call of trace.nested) renderNested(nested, call, 1);
}

function renderTrace(parent: HTMLElement, trace: WorkflowTrace, depth: number): void {
  const meta = parent.createDiv({ cls: "ve-workflow-footer" });
  meta.createSpan({ text: `${trace.ms} ms` });
  if (trace.truncated) meta.createSpan({ text: t("wf.details.truncated") });
  parent.createDiv({ cls: "ve-workflow-detail", text: t("wf.details.input") });
  renderPreview(parent, trace.input);
  if (trace.args !== undefined) {
    parent.createDiv({ cls: "ve-workflow-detail", text: t("wf.details.args") });
    renderPreview(parent, trace.args);
  }
  if (trace.vars !== undefined) {
    parent.createDiv({ cls: "ve-workflow-detail", text: t("wf.details.vars") });
    renderPreview(parent, trace.vars);
  }
  for (const output of trace.outputs) {
    parent.createDiv({
      cls: "ve-workflow-detail",
      text:
        output.size !== undefined
          ? t("wf.details.outputSized", { port: output.port, size: output.size })
          : t("wf.details.outputPort", { port: output.port }),
    });
    renderPreview(parent, output.preview);
  }
  if (depth >= 3 || !trace.nested?.length) return;
  const box = parent.createDiv({ cls: "ve-details-nested-group" });
  box.createEl("h6", { text: t("wf.details.nested", { count: trace.nested.length }) });
  for (const nested of trace.nested) renderNested(box, nested, depth + 1);
}

function renderNested(parent: HTMLElement, nested: NestedTrace, depth: number): void {
  const card = parent.createDiv({ cls: "ve-details-nested" });
  card.createEl("h6", { text: nested.workflow });
  if (nested.error) card.createDiv({ cls: "ve-details-error", text: nested.error });
  card.createDiv({ cls: "ve-workflow-detail", text: t("wf.details.params") });
  renderPreview(card, nested.params);
  for (const node of nested.nodes) {
    const row = card.createDiv({ cls: "ve-details-nested-node" });
    row.createSpan({ cls: "ve-details-node-name", text: node.label ?? node.id });
    if (node.error) row.createSpan({ cls: "ve-details-error", text: node.error });
    else if (node.trace) row.createSpan({ cls: "ve-workflow-detail", text: `${node.trace.ms} ms` });
    if (node.trace && depth < 3) {
      renderTrace(row.createDiv({ cls: "ve-details-nested-run" }), node.trace, depth + 1);
    }
  }
  if (nested.totalNodes !== undefined) {
    card.createDiv({
      cls: "ve-workflow-detail",
      text: t("wf.details.nestedCapped", { shown: nested.nodes.length, total: nested.totalNodes }),
    });
  }
}
