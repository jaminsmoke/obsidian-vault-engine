import { asText } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { ifOperatorLabels, ifOperators, ifValueFromText, parseIfSettings, type IfOperator } from "../../nodes/parse";
import type { WorkflowNode } from "../../nodes/types";
import { detailsFieldLabel } from "../../../../../ui/field-label";
import { formActions, formRow, type SaveNode } from "./form";

export function renderIfForm(parent: HTMLElement, node: Extract<WorkflowNode, { type: "if" }>, save: SaveNode) {
  const form = parent.createDiv({ cls: "ve-details-form" });
  const path = formRow(form, "path").row.createEl("input", { type: "text", placeholder: t("wf.details.pathPlaceholder") });
  path.value = node.path ?? "";
  const op = formRow(form, "op").row.createEl("select");
  for (const value of ifOperators) op.createEl("option", { text: ifOperatorLabels[value], value }).selected = value === node.op;

  const valueLine = formRow(form, "value");
  const value = valueLine.row.createEl("input", { type: "text" });
  value.value = asText(node.value);
  const syncValue = () => {
    const current = op.value as IfOperator;
    value.disabled = current === "exists";
    valueLine.name.setText(current === "older-than-days" ? t("wf.details.days") : detailsFieldLabel("value").text);
    if (current === "older-than-days") value.placeholder = t("wf.details.daysPlaceholder");
    else if (current === "exists") value.placeholder = t("wf.details.notNeeded");
    else value.placeholder = t("wf.details.valuePlaceholder");
  };
  op.onchange = syncValue;
  syncValue();
  const editor = formActions(form);
  editor.addSave(t("wf.details.save"), async () => {
    const operator = op.value as IfOperator;
    const patch = { path: path.value.trim() || undefined, op: operator, value: ifValueFromText(operator, value.value) };
    parseIfSettings(patch, node.id);
    await save(patch);
  });
  return editor;
}
