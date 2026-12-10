import { parseYaml, stringifyYaml } from "obsidian";
import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { CallNode } from "../../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

export function renderCallForm(parent: HTMLElement, node: CallNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const workflow = formRow(form, t("wf.insp.workflow")).row.createEl("input", {
    type: "text", placeholder: "familia.workflow",
  });
  workflow.value = node.workflow;
  const output = formRow(form, t("wf.insp.output")).row.createEl("input", {
    type: "text", placeholder: "datos",
  });
  output.value = node.output ?? "";
  const withValues = formRow(form, "with").row.createEl("textarea");
  withValues.value = stringifyYaml(node.with ?? {});
  withValues.rows = 5;
  withValues.spellcheck = false;

  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = withValues.value.trim();
    const parsed: unknown = raw ? parseYaml(raw) : undefined;
    if (parsed !== undefined && !isRecord(parsed)) throw new Error(t("wfe.withObject", { id: node.id }));
    const patch = {
      type: "call",
      workflow: workflow.value.trim(),
      output: output.value.trim() || undefined,
      with: parsed,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
