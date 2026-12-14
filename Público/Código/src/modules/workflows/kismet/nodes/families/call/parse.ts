import { isRecord } from "../../../../../../core/data/guards";
import { t } from "../../../../../../core/i18n";
import { MAX_WORKFLOW_ITEMS, DEFAULT_DATAVIEW_LIMIT } from "../../../../../../core/runtime/time/limits";
import { parsePinType } from "../../pin-types";
import { assertAccountAlias } from "./composio-pins";
import { positiveInt, string } from "../../fields";
import { workflowId } from "../../outputs";
import type { WorkflowNode } from "../../types";

/** Ajustes del nodo dataview, compartidos por el Canvas y el panel Details. */
export type DataviewSettings = { query: string; limit: number; origin?: string };

export function parseDataviewSettings(data: unknown, id: string): DataviewSettings {
  if (!isRecord(data)) throw new Error(t("wfe.expectedObject", { where: id }));
  const query = string(data.query);
  if (!query) throw new Error(t("wfe.dataviewNoQuery", { id }));
  return {
    query,
    origin: string(data.origin),
    limit: positiveInt(data.limit, DEFAULT_DATAVIEW_LIMIT, MAX_WORKFLOW_ITEMS, "limit"),
  };
}

/** Nodos de llamada: otro workflow (`call`), tool de Composio, Dataview y Templater. */
export function parseCallNode(
  type: "call" | "tool" | "dataview" | "templater" | "account",
  data: Record<string, unknown>, id: string, label: string | undefined,
): WorkflowNode {
  switch (type) {
    case "call": {
      const workflow = workflowId(data.workflow);
      if (!workflow) throw new Error(t("wfe.callNoWorkflow", { id }));
      if (data.with !== undefined && !isRecord(data.with)) throw new Error(t("wfe.withObject", { id }));
      const output = string(data.output);
      if (output !== undefined && !/^[a-z][a-z0-9_-]*$/.test(output)) {
        throw new Error(t("wfe.callOutputInvalid", { id }));
      }
      return {
        id, label, type, workflow,
        with: isRecord(data.with) ? data.with : undefined, output,
      };
    }
    case "tool": {
      const tool = string(data.tool);
      if (!tool || !/^[A-Z][A-Z0-9_]*$/.test(tool)) throw new Error(t("wfe.toolInvalid", { id }));
      const account = string(data.account);
      assertAccountAlias(account);
      if (data.args !== undefined && !isRecord(data.args)) throw new Error(t("wfe.argsObject", { id }));
      if (data.paginate !== undefined && !isRecord(data.paginate)) {
        throw new Error(t("wfe.paginateObject", { id }));
      }
      const pagination = isRecord(data.paginate) ? data.paginate : undefined;
      const path = string(pagination?.path);
      if (pagination && !path) throw new Error(t("wfe.paginatePath", { id }));
      // Salida declarada (P268): solo tipos de dato válidos.
      const output = string(data.output);
      if (output !== undefined && !parsePinType(output)) {
        throw new Error(t("wfe.outputTypeInvalid", { id }));
      }
      return {
        id, label, type, tool, toolkit: string(data.toolkit), account,
        args: isRecord(data.args) ? data.args : {},
        output,
        promoted: Array.isArray(data.promoted)
          ? data.promoted.filter((key): key is string => typeof key === "string" && key.trim().length > 0)
          : undefined,
        paginate: path && pagination ? {
          path,
          pageSize: positiveInt(pagination.pageSize, 100, 100, "pageSize"),
          maxPages: positiveInt(pagination.maxPages, 20, 20, "maxPages"),
        } : undefined,
      };
    }
    case "account": {
      const toolkit = string(data.toolkit);
      if (!toolkit) throw new Error(t("wfe.composio.accountToolkit"));
      const alias = string(data.alias);
      assertAccountAlias(alias);
      return { id, label, type, toolkit, alias };
    }
    case "dataview":
      return { id, label, type, ...parseDataviewSettings(data, id) };
    case "templater": {
      const template = string(data.template);
      if (!template) throw new Error(t("wfe.templaterTemplateMissing", { id }));
      if (data.open !== undefined && typeof data.open !== "boolean") {
        throw new Error(t("wfe.templaterOpenBoolean", { id }));
      }
      return {
        id, label, type, template,
        folder: string(data.folder), name: string(data.name),
        open: data.open === true ? true : undefined,
      };
    }
  }
}
