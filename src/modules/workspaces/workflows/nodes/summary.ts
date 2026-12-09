import { asText } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { describeEvent, eventPayloadSummary } from "./event-presentation";
import type { WorkflowNode } from "./types";

/** Resumen breve de configuración que se dibuja en la tarjeta del nodo. */
export function nodeSummary(node: WorkflowNode): string | undefined {
  switch (node.type) {
    case "event": {
      const { legacy, subtype } = describeEvent(node);
      if (legacy) return legacy;
      const detail = eventPayloadSummary(node);
      if (node.event === "page-open") {
        return [subtype, detail].filter(Boolean).join(" → ");
      }
      if (node.event === "custom") {
        return [node.name, detail].filter(Boolean).join(" → ");
      }
      return detail;
    }
    case "tool": return node.account ? `${node.tool} · ${node.account}` : node.tool;
    case "call": return node.output ? `${node.workflow} → ${node.output}` : node.workflow;
    case "dataview": {
      const query = node.query.replace(/\s+/g, " ").trim();
      return query.length > 80 ? `${query.slice(0, 77)}…` : query;
    }
    case "templater": return node.name ? `${node.template} → ${node.name}` : node.template;
    case "for": return node.path ? t("wf.forPath", { path: node.path }) : t("wf.forDefault");
    case "set": return `${node.name} = ${asText(node.value)}`;
    case "return": return `${t("wf.returnDetail", { name: node.name })}${node.base ? t("wf.returnBaseSuffix") : ""}`;
    case "if": return node.op === "older-than-days"
      ? t("wf.ifAtLeast", { path: node.path ?? t("wf.ifDate"), value: asText(node.value) })
      : [node.path, node.op, asText(node.value)].filter(Boolean).join(" ");
    default: return undefined;
  }
}
