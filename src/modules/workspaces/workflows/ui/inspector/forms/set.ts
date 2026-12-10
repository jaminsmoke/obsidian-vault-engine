import { parseYaml, stringifyYaml } from "obsidian";
import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { SetNode, WorkflowInput } from "../../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

export function renderSetForm(
  parent: HTMLElement,
  node: SetNode,
  save: SaveNode,
  variables?: Record<string, WorkflowInput>,
) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const names = Object.keys(variables ?? {});
  if (!names.includes(node.name)) names.unshift(node.name);
  const name = formRow(form, "name").row.createEl("select");
  for (const value of names) {
    name.createEl("option", { value, text: value }).selected = value === node.name;
  }
  if (!variables || Object.keys(variables).length === 0) {
    form.createEl("p", { text: t("wf.insp.varsHint"), cls: "composio-hint" });
  }
  const value = formRow(form, t("wf.insp.setValue")).row.createEl("textarea");
  value.value = node.value === undefined ? "" : stringifyYaml(node.value);
  value.rows = 4;
  value.spellcheck = false;
  form.createEl("p", { text: t("wf.summary.setNext"), cls: "composio-hint" });

  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = value.value.trim();
    if (!raw) throw new Error(t("wfe.setValue", { id: node.id }));
    const parsed: unknown = parseYaml(raw);
    if (parsed === undefined) throw new Error(t("wfe.setValue", { id: node.id }));
    if (variables && !(name.value in variables)) {
      throw new Error(t("wfe.varUndeclared", { name: name.value }));
    }
    const patch = { type: "set", name: name.value, value: parsed };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
