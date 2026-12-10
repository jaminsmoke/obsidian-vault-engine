import { t } from "../../../../../../core/i18n";
import { errorMessage } from "../../../../../../core/runtime/errors";
import { DEFAULT_DATAVIEW_LIMIT } from "../../../../../../core/runtime/time/limits";
import { runDataviewQuery } from "../../../../../../integrations/obsidian/dataview";
import type ComposioToolsPlugin from "../../../../../../main";
import { resolveInputs } from "../../../engine/inputs";
import { interpolateInputs } from "../../../engine/values";
import { parseDataviewSettings } from "../../../nodes/parse";
import type { EventNode, WorkflowNode } from "../../../nodes/types";
import { WorkflowOutput } from "../../card/output";
import { formActions, formRow, type SaveNode } from "./form";

type Context = { plugin: ComposioToolsPlugin; start?: EventNode; path: string; save: SaveNode };

export function renderDataviewForm(parent: HTMLElement, node: Extract<WorkflowNode, { type: "dataview" }>, context: Context) {
  const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
  const query = formRow(form, t("wf.insp.query")).row.createEl("textarea", { cls: "composio-workflow-query" });
  query.value = node.query;
  query.placeholder = t("wf.insp.queryPlaceholder");
  query.rows = 6;
  query.wrap = "soft";
  const limit = formRow(form, t("wf.insp.limit")).row.createEl("input", { type: "number", attr: { min: "1", max: "2000" } });
  limit.value = String(node.limit ?? DEFAULT_DATAVIEW_LIMIT);
  const origin = formRow(form, t("wf.insp.origin")).row.createEl("input", { type: "text", placeholder: t("wf.insp.originPlaceholder") });
  origin.value = node.origin ?? "";
  const read = () => parseDataviewSettings({
    query: query.value.trim(), limit: Number(limit.value), origin: origin.value.trim() || undefined,
  }, node.id);

  const preview = form.createDiv({ cls: "composio-workflow-dataview-preview" });
  const editor = formActions(form, (actions, status) => {
    const test = actions.createEl("button", { text: t("wf.insp.testQuery") });
    const run = async () => {
      test.disabled = true;
      status.setText(t("wf.insp.testing"));
      preview.empty();
      try {
        const settings = read();
        const inputs = context.start ? resolveInputs(context.start, {}) : {};
        const rows = await runDataviewQuery(context.plugin.app, context.plugin.settings,
          interpolateInputs(settings.query, inputs), {
            limit: settings.limit,
            origin: settings.origin ? interpolateInputs(settings.origin, inputs) : context.path,
          });
        const output = new WorkflowOutput();
        output.renderValue(preview, rows);
        status.setText(t("wf.insp.testOk", { count: rows.length }));
      } catch (error) {
        status.setText(errorMessage(error));
      } finally {
        test.disabled = false;
      }
    };
    test.onclick = () => { void run(); };
  });
  editor.addSave(t("wf.insp.save"), async () => {
    const settings = read();
    await context.save({ query: settings.query, limit: settings.limit, origin: settings.origin });
  });
  return editor;
}
