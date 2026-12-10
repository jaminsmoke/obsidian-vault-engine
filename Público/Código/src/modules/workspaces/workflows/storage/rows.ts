import { isRecord } from "../../../../core/data/guards";
import { MAX_BASE_ROWS } from "../../../../core/runtime/time/limits";
import { getByPath } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import type { WorkflowResult } from "../engine/run";

type Property = string | number | boolean | null;
export const rowFilePattern = /^fila-\d{4}\.md$/;
export const manifestName = "_publicacion.md";

export type BaseProjection = {
  workflow: string;
  output: string;
  rows: { name: string; content: string }[];
  manifest: string;
};

function document(properties: Record<string, Property>): string {
  const yaml = Object.entries(properties).map(([name, value]) => `${name}: ${JSON.stringify(value)}`);
  return ["---", ...yaml, "---", ""].join("\n");
}

function scalar(value: unknown, field: string): Property {
  if (value === undefined || value === null) return null;
  if (typeof value === "boolean" || typeof value === "string" ||
    (typeof value === "number" && Number.isFinite(value))) return value;
  throw new Error(t("wfe.columnScalar", { field }));
}

export function projectBaseRows(workflow: string, result: WorkflowResult, timestamp: string): BaseProjection {
  const { base, name } = result.node;
  if (!base || !Array.isArray(result.data)) throw new Error(t("wfe.baseNeedsList", { name }));
  const data = result.data as unknown[];
  if (data.length > MAX_BASE_ROWS) throw new Error(t("wfe.baseMaxRows", { max: MAX_BASE_ROWS }));
  const fields = Object.entries(base);
  const common = {
    composio_generado: true,
    composio_workflow: workflow,
    composio_salida: name,
    composio_actualizado: timestamp,
  };
  const rows = data.map((item, index) => {
    const values = Object.fromEntries(fields.map(([field, path]) => [field, scalar(getByPath(item, path), field)]));
    return {
      name: `fila-${String(index + 1).padStart(4, "0")}.md`,
      content: document({ ...values, ...common, composio_registro: "fila" }),
    };
  });
  return {
    workflow, output: name, rows,
    manifest: document({ ...common, composio_registro: "publicacion", composio_filas: rows.length }),
  };
}

export function isProjectionManifest(value: unknown, source: BaseProjection): boolean {
  return isRecord(value) && value.composio_generado === true
    && value.composio_registro === "publicacion" && value.composio_workflow === source.workflow
    && value.composio_salida === source.output;
}
