import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { TemplaterNode } from "../../../nodes/types";
import { formActions, formCheck, formRow, type SaveNode } from "./form";

export function renderTemplaterForm(parent: HTMLElement, node: TemplaterNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const template = formRow(form, "template").row.createEl("input", {
    type: "text", placeholder: "Plantillas/Nota.md",
  });
  template.value = node.template;
  const folder = formRow(form, "folder").row.createEl("input", { type: "text" });
  folder.value = node.folder ?? "";
  const name = formRow(form, "name").row.createEl("input", { type: "text" });
  name.value = node.name ?? "";
  const open = formCheck(form, t("wf.insp.openAfterCreate"), Boolean(node.open));

  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const patch = {
      type: "templater",
      template: template.value.trim(),
      folder: folder.value.trim() || undefined,
      name: name.value.trim() || undefined,
      open: open.input.checked ? true : undefined,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
