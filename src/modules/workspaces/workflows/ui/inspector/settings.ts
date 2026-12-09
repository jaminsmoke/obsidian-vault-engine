import { asText } from "../../../../../core/data";
import { prettyJson } from "../../../../../core/data/json";
import { t } from "../../../../../core/i18n";
import { nodeLibrary } from "../../nodes/library";
import type { WorkflowNode } from "../../nodes/types";
import { nodeDetail } from "../card/appearance";

export function section(parent: HTMLElement, title: string): HTMLElement {
  const box = parent.createDiv({ cls: "composio-workflow-inspector-section" });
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
  const detail = nodeDetail(node);
  if (detail) rows.push([t("wf.insp.detail"), detail]);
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
      break;
    case "for":
      rows.push(["path", node.path ?? "—"]);
      break;
    case "dataview":
      rows.push(["query", node.query]);
      rows.push(["limit", String(node.limit)]);
      if (node.origin) rows.push(["origin", node.origin]);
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
      rows.push(["event", node.event]);
      if (node.name) rows.push(["name", node.name]);
      if (node.workflow) rows.push(["workflow", node.workflow]);
      rows.push(["value", asText(node.value)]);
      if (node.inputs) rows.push(["inputs", Object.keys(node.inputs).join(", ")]);
      if (node.legacyStart) rows.push(["formato", t("wf.event.legacy")]);
      break;
  }
  const table = box.createEl("table", { cls: "composio-workflow-inspector-table" });
  for (const [key, text] of rows) {
    const row = table.createEl("tr");
    row.createEl("th", { text: key });
    row.createEl("td", { text });
  }
  return box;
}
