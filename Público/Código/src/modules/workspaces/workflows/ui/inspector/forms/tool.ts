import { parseYaml, stringifyYaml } from "obsidian";
import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import type VaultEnginePlugin from "../../../../../../main";
import { parseWorkflowNode } from "../../../nodes/parse";
import { isWorkflowWriteTool, workflowSelectableTools } from "../../../nodes/read-tools";
import type { ToolNode } from "../../../nodes/types";
import { formActions, formCheck, formRow, type SaveNode } from "./form";

export function renderToolForm(
  parent: HTMLElement,
  node: ToolNode,
  save: SaveNode,
  plugin: VaultEnginePlugin,
) {
  const form = parent.createDiv({ cls: "ve-workflow-inspector-form" });

  const tools = new Map<string, string>();
  for (const tool of workflowSelectableTools(plugin.tools, plugin.settings.allowWriteActions)) {
    const base = tool.name && tool.name !== tool.slug ? `${tool.name} (${tool.slug})` : tool.slug;
    tools.set(tool.slug, isWorkflowWriteTool(tool) ? `${base} · ${t("wf.toolWrites")}` : base);
  }
  if (!tools.has(node.tool)) tools.set(node.tool, node.tool);
  const tool = formRow(form, t("wf.insp.tool")).row.createEl("select");
  for (const [slug, label] of [...tools].sort((a, b) => a[1].localeCompare(b[1]))) {
    tool.createEl("option", { value: slug, text: label }).selected = slug === node.tool;
  }
  if (plugin.tools.length === 0) {
    form.createEl("p", { text: t("wf.insp.toolsHint"), cls: "ve-hint" });
  }

  const account = formRow(form, t("wf.insp.account")).row.createEl("input", { type: "text" });
  account.value = node.account ?? "";

  const args = formRow(form, t("wf.insp.args")).row.createEl("textarea");
  args.value = stringifyYaml(node.args ?? {});
  args.rows = 6;
  args.spellcheck = false;

  const paginate = formCheck(form, t("wf.insp.paginate"), Boolean(node.paginate));
  const fields = form.createDiv({ cls: "ve-workflow-inspector-form" });
  fields.hidden = !paginate.input.checked;
  const path = formRow(fields, "path").row.createEl("input", {
    type: "text", placeholder: t("wf.insp.paginatePath"),
  });
  path.value = node.paginate?.path ?? "";
  const pageSize = formRow(fields, "pageSize").row.createEl("input", {
    type: "number", attr: { min: "1", max: "100" },
  });
  pageSize.value = String(node.paginate?.pageSize ?? 100);
  const maxPages = formRow(fields, "maxPages").row.createEl("input", {
    type: "number", attr: { min: "1", max: "20" },
  });
  maxPages.value = String(node.paginate?.maxPages ?? 20);
  paginate.input.onchange = () => { fields.hidden = !paginate.input.checked; };

  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = args.value.trim();
    const parsed: unknown = raw ? parseYaml(raw) : {};
    if (!isRecord(parsed)) throw new Error(t("wfe.argsObject", { id: node.id }));
    const patch: Record<string, unknown> = {
      type: "tool",
      tool: tool.value,
      account: account.value.trim() || undefined,
      args: parsed,
      paginate: paginate.input.checked ? {
        path: path.value.trim() || undefined,
        pageSize: Number(pageSize.value),
        maxPages: Number(maxPages.value),
      } : undefined,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
