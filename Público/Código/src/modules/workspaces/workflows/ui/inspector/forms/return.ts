import { parseYaml, stringifyYaml } from "obsidian";
import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { parseWorkflowNode } from "../../../nodes/parse";
import type { ReturnNode } from "../../../nodes/types";
import { formActions, formRow, type SaveNode } from "./form";

export function renderReturnForm(parent: HTMLElement, node: ReturnNode, save: SaveNode) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const name = formRow(form, "name").row.createEl("input", { type: "text" });
  name.value = node.name;
  const base = formRow(form, t("wf.insp.base")).row.createEl("textarea");
  base.value = node.base ? stringifyYaml(node.base) : "";
  base.placeholder = t("wf.insp.basePlaceholder");
  base.rows = 4;
  base.spellcheck = false;

  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = base.value.trim();
    const parsed: unknown = raw ? parseYaml(raw) : undefined;
    if (parsed !== undefined && !isRecord(parsed)) throw new Error(t("wfe.baseColumns", { id: node.id }));
    const patch = {
      type: "return",
      name: name.value.trim(),
      base: parsed,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
