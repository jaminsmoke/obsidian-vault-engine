import { t } from "../../../../../core/i18n";
import { parseWorkflowNode } from "../../nodes/parse";
import type { ForNode } from "../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

export function renderForForm(parent: HTMLElement, node: ForNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "ve-details-form" });
  const path = formRow(form, "path").row.createEl("input", {
    type: "text", placeholder: t("wf.details.pathPlaceholder"),
  });
  path.value = node.path ?? "";
  const editor = formActions(form);
  editor.addSave(t("wf.details.save"), async () => {
    const patch = { type: "for", path: path.value.trim() || undefined };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
