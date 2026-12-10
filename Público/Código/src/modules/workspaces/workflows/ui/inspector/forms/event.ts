import { parseYaml } from "obsidian";
import { asText } from "../../../../../../core/data";
import { t } from "../../../../../../core/i18n";
import { eventKindList, eventKinds } from "../../../nodes/event-presentation";
import { parseInputs } from "../../../nodes/inputs";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { EventNode, WorkflowInput } from "../../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

type VarRow = {
  name: HTMLInputElement;
  type: HTMLSelectElement;
  value: HTMLInputElement;
  row: HTMLDivElement;
};

export function renderEventForm(parent: HTMLElement, node: EventNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "ve-workflow-inspector-form" });
  const event = formRow(form, "event").row.createEl("select");
  for (const value of eventKindList) {
    event.createEl("option", { value, text: eventKinds[value].title }).selected = node.event === value;
  }
  const name = formRow(form, "name").row.createEl("input", { type: "text", placeholder: "mi-evento" });
  name.value = node.name ?? "";
  const match = formRow(form, "match").row.createEl("input", {
    type: "text",
    placeholder: t("wf.event.matchPlaceholder"),
  });
  match.value = node.match ?? "";
  const workflow = formRow(form, "workflow").row.createEl("input", { type: "text", placeholder: "mi.workflow" });
  workflow.value = node.workflow ?? "";
  const value = formRow(form, "value").row.createEl("textarea");
  value.value = asText(node.value);
  value.placeholder = t("wf.event.valuePlaceholder");
  value.rows = 3;
  form.createEl("p", { text: t("wf.event.matchHelp"), cls: "ve-hint" });
  if (node.inputs) form.createEl("p", { text: t("wf.event.inputsReadOnly"), cls: "ve-hint" });

  const varsBox = form.createDiv({ cls: "ve-workflow-inspector-section" });
  varsBox.createEl("h5", { text: t("wf.insp.variables") });
  const rowsBox = varsBox.createDiv({ cls: "ve-workflow-inspector-form" });
  const rows: VarRow[] = [];
  const addRow = (varName = "", varType: WorkflowInput["type"] = "text", fallback = "") => {
    const row = rowsBox.createDiv({ cls: "ve-workflow-var-row" });
    const name = row.createEl("input", { type: "text", placeholder: t("wf.insp.varName") });
    name.value = varName;
    const type = row.createEl("select");
    for (const value of ["text", "number", "boolean"] as const) {
      type.createEl("option", { value, text: value }).selected = value === varType;
    }
    const defaultValue = row.createEl("input", { type: "text", placeholder: t("wf.insp.varDefault") });
    defaultValue.value = fallback;
    const remove = row.createEl("button", { text: t("wf.insp.removeVariable"), attr: { type: "button" } });
    const entry: VarRow = { name, type, value: defaultValue, row };
    remove.onclick = () => {
      row.remove();
      const at = rows.indexOf(entry);
      if (at >= 0) rows.splice(at, 1);
    };
    rows.push(entry);
  };
  for (const [varName, spec] of Object.entries(node.vars ?? {})) {
    addRow(varName, spec.type, spec.default !== undefined ? String(spec.default) : "");
  }
  const add = varsBox.createEl("button", { text: t("wf.insp.addVariable"), attr: { type: "button" } });
  add.onclick = () => addRow();

  const editor = formActions(form);
  if (node.legacyStart) {
    editor.addSave(t("wf.event.migrate"), () => save({ type: "event", event: "manual" }, t("wf.event.migrated")), false);
  }
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = value.value.trim();
    const vars: Record<string, WorkflowInput> = {};
    for (const row of rows) {
      const key = row.name.value.trim();
      if (!key) continue;
      if (vars[key]) throw new Error(t("wfe.varDuplicated", { name: key }));
      const type = row.type.value as WorkflowInput["type"];
      const text = row.value.value.trim();
      let fallback: string | number | boolean | undefined;
      if (text) {
        if (type === "number") {
          fallback = Number(text);
          if (!Number.isFinite(fallback)) throw new Error(t("wfe.varDefault", { name: key }));
        } else if (type === "boolean") {
          if (text !== "true" && text !== "false") throw new Error(t("wfe.varDefault", { name: key }));
          fallback = text === "true";
        } else {
          fallback = text;
        }
      }
      if (type === "number") vars[key] = { type, default: typeof fallback === "number" ? fallback : undefined };
      else if (type === "boolean") vars[key] = { type, default: typeof fallback === "boolean" ? fallback : undefined };
      else vars[key] = { type: "text", default: typeof fallback === "string" ? fallback : undefined };
    }
    const declared = Object.keys(vars).length ? vars : undefined;
    parseInputs(declared, node.id);
    const patch = {
      type: "event",
      event: event.value,
      workflow: workflow.value.trim() || undefined,
      value: raw ? parseYaml(raw) as unknown : undefined,
      name: name.value.trim() || undefined,
      match: match.value.trim() || undefined,
      vars: declared,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
