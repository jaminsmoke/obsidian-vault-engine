import type { ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { inputName } from "./families/event/inputs";
import { DEFAULT_DELAY_MS, ifOperatorLabels } from "./families/control/parse";
import { dataOpTitle } from "./families/data";
import { vaultOpTitle } from "./families/vault";
import { subvaultTypeDisplay } from "../../../vault-system";
import type { DataNode, DataviewNode, EventNode, VaultNode, WorkflowInput, WorkflowNode } from "./types";

type SummaryContext = {
  tool?: Pick<ComposioTool, "name" | "toolkit">;
  variableType?: WorkflowInput["type"];
};

function dataviewSummary(node: DataviewNode): string {
  const kind = /^(LIST|TABLE|TASK|CALENDAR)\b/i.exec(node.query)?.[0].toUpperCase() ?? "DQL";
  if (node.origin) return `${kind} · ${node.origin}`;
  // Ignore quoted text so a column label cannot be mistaken for a grouping clause.
  const unquoted = node.query.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
  const group = /\bGROUP\s+BY\s+([a-z_]\w*(?:\.[a-z_]\w*)*)(?=\s|$)/i.exec(unquoted)?.[1];
  return group ? `${kind} · ${t("wf.summary.dataviewGroup", { field: group })}` : kind;
}

function vaultSummary(node: VaultNode): string {
  const title = vaultOpTitle(node.op);
  if (node.name) return `${title} · ${node.name}`;
  if (node.subvault) return `${title} · ${subvaultTypeDisplay(node.subvault)}`;
  if (node.pattern) return `${title} · ${node.pattern}`;
  if (node.extension) return `${title} · ${node.extension}`;
  if (node.recursive) return `${title} · ${t("wf.vault.setting.recursive")}`;
  return title;
}

function dataSummary(node: DataNode): string {
  const title = dataOpTitle(node.op);
  if (node.cmp) return `${title} · ${ifOperatorLabels[node.cmp]}`;
  if (node.path) return `${title} · ${node.path}`;
  if (node.fields?.length) return `${title} · ${node.fields.map((field) => field.name).join(", ")}`;
  return title;
}

/** Configuración visible de la tarjeta. Los valores editables se consultan en el panel Details. */
export function nodeSummary(node: Exclude<WorkflowNode, EventNode>, { tool, variableType }: SummaryContext = {}): string {
  switch (node.type) {
    case "account": return [node.toolkit, node.alias].filter(Boolean).join(" · ");
    case "tool": {
      const app = tool?.toolkit?.name?.trim() || tool?.toolkit?.slug;
      const action = tool?.name?.trim() || node.tool;
      return app && action === node.label ? app : [app, action].filter(Boolean).join(" · ");
    }
    case "call": return node.workflow;
    case "dataview": return dataviewSummary(node);
    case "templater": {
      const template = node.template.split("/").at(-1) || node.template;
      const folder = node.folder?.split("/").filter(Boolean).at(-1);
      return [template, folder].filter(Boolean).join(" → ");
    }
    case "for": return node.path ? t("wf.forPath", { path: node.path }) : t("wf.forDefault");
    case "switch": return [node.path, node.cases.map(String).join(" | ")].filter(Boolean).join(" · ");
    case "sequence": return t("wf.summary.sequence", { count: node.count });
    case "delay": return t("wf.summary.delay", { ms: node.ms ?? DEFAULT_DELAY_MS });
    case "break":
    case "continue":
    case "try":
      return "";
    case "data": return dataSummary(node);
    case "vault": return vaultSummary(node);
    case "get": return variableType ? `${node.name} · ${t(`wf.summary.type.${variableType}`)}` : node.name;
    case "set": return variableType ? `${node.name} · ${t(`wf.summary.type.${variableType}`)}` : node.name;
    case "return": return `${t("wf.returnDetail", { name: node.name })}${node.base ? t("wf.returnBaseSuffix") : ""}`;
    case "print": return t("wf.summary.printFormat", { format: t(`wf.summary.format.${node.format}`) });
    case "notice": return node.message?.trim() || t("wf.summary.noticeEmpty");
    case "provider": return [node.provider, node.op].filter(Boolean).join(" · ");
    case "if": {
      const path = node.path ?? t(node.op === "older-than-days" ? "wf.ifDate" : "wf.editor.value");
      const reference = node.op === "exists" ? undefined : inputName(node.value);
      return [`${path} · ${ifOperatorLabels[node.op]}`, reference].filter(Boolean).join(" · ");
    }
  }
}
