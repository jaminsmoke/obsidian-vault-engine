import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { ForNode } from "../../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

export function renderForForm(parent: HTMLElement, node: ForNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const path = formRow(form, "path").row.createEl("input", {
    type: "text", placeholder: t("wf.insp.pathPlaceholder"),
  });
  path.value = node.path ?? "";
  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const patch = { type: "for", path: path.value.trim() || undefined };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
