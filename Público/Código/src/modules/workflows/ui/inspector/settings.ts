import { prettyJson } from "../../../../core/data/json";
import { t } from "../../../../core/i18n";
import { nodeLibrary } from "../../nodes/library";
import type { WorkflowNode } from "../../nodes/types";
import { inspectorFieldLabel } from "../../../../ui/field-label";

export function section(parent: HTMLElement, title: string): HTMLElement {
  const box = parent.createDiv({ cls: "ve-workflow-inspector-section" });
  box.createEl("h5", { text: title });
  return box;
}

export function renderSettings(parent: HTMLElement, node: WorkflowNode): HTMLElement {
  const box = section(parent, t("wf.insp.settings"));
  const rows: [string, string][] = [
    [t("wf.insp.type"), `${nodeLibrary[node.type].title} (${node.type})`],
    ["id", node.id],
  ];
  if (node.label) rows.push(["label", node.label]);
  switch (node.type) {
    case "tool":
      rows.push([t("wf.insp.tool"), node.tool]);
      if (node.account) rows.push([t("wf.insp.account"), node.account]);
      rows.push(["args", prettyJson(node.args)]);
      if (node.paginate) rows.push(["paginate", prettyJson(node.paginate)]);
      break;
    case "call":
      rows.push([t("wf.insp.workflow"), node.workflow]);
      if (node.output) rows.push([t("wf.insp.output"), node.output]);
      rows.push(["with", prettyJson(node.with ?? {})]);
      break;
    case "if":
    case "dataview":
      break;
    case "for":
      rows.push(["path", node.path ?? "—"]);
      break;
    case "set":
      rows.push(["variable", node.name]);
      rows.push(["value", prettyJson(node.value)]);
      break;
    case "templater":
      rows.push(["template", node.template]);
      if (node.folder) rows.push(["folder", node.folder]);
      if (node.name) rows.push(["name", node.name]);
      if (node.open) rows.push(["open", "true"]);
      break;
    case "print":
      rows.push(["format", node.format]);
      if (node.columns.length) {
        rows.push(["columns", node.columns.map((column) => column.label ?? column.path).join(", ")]);
      }
      break;
    case "return":
      rows.push(["name", node.name]);
      if (node.base) rows.push(["base", Object.keys(node.base).join(", ")]);
      break;
    case "event":
      if (node.inputs) rows.push(["inputs", Object.keys(node.inputs).join(", ")]);
      if (node.legacyStart) rows.push(["formato", t("wf.event.legacy")]);
      break;
  }
  const table = box.createEl("table", { cls: "ve-workflow-inspector-table" });
  for (const [key, text] of rows) {
    const label = inspectorFieldLabel(key);
    const row = table.createEl("tr");
    const head = row.createEl("th", { text: label.text, attr: { scope: "row" } });
    if (label.title) head.title = label.title;
    row.createEl("td", { text });
  }
  return box;
}
