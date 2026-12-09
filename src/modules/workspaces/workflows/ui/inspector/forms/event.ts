import { parseYaml } from "obsidian";
import { asText } from "../../../../../../core/data";
import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { EventNode } from "../../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

export function renderEventForm(parent: HTMLElement, node: EventNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const event = formRow(form, "event").row.createEl("select");
  const kinds = [
    ["manual", t("wf.event.manual")], ["page-open", t("wf.event.pageOpen")], ["custom", t("wf.event.custom")],
  ];
  for (const [value, text] of kinds) {
    event.createEl("option", { value, text }).selected = node.event === value;
  }
  const name = formRow(form, "name").row.createEl("input", { type: "text", placeholder: "mi-evento" });
  name.value = node.name ?? "";
  const workflow = formRow(form, "workflow").row.createEl("input", { type: "text", placeholder: "mi.workflow" });
  workflow.value = node.workflow ?? "";
  const value = formRow(form, "value").row.createEl("textarea");
  value.value = asText(node.value);
  value.placeholder = t("wf.event.valuePlaceholder");
  value.rows = 3;
  if (node.inputs) form.createEl("p", { text: t("wf.event.inputsReadOnly"), cls: "composio-hint" });

  const editor = formActions(form);
  if (node.legacyStart) {
    editor.addSave(t("wf.event.migrate"), () => save({ type: "event", event: "manual" }, t("wf.event.migrated")), false);
  }
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = value.value.trim();
    const patch = {
      type: "event",
      event: event.value,
      workflow: workflow.value.trim() || undefined,
      value: raw ? parseYaml(raw) as unknown : undefined,
      name: name.value.trim() || undefined,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
