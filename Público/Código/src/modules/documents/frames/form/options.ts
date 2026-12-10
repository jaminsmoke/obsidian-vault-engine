import { asText, getByPath } from "../shared/helpers";
import type { FormOption } from "../shared/helpers";
import type { ComposioDataviewOptionsSource } from "../shared/types";

const defaultValuePaths = ["value", "File", "path"] as const;

function pick(row: Record<string, unknown>, path?: string): unknown {
  if (path) return getByPath(row, path);
  for (const candidate of defaultValuePaths) {
    const value = row[candidate];
    if (value !== undefined && value !== null && asText(value).trim()) return value;
  }
  return undefined;
}

/** Convierte filas de Dataview en opciones de un `select`, sin duplicados. */
export function dataviewFormOptions(
  rows: ReadonlyArray<Record<string, unknown>>,
  source: ComposioDataviewOptionsSource,
): FormOption[] {
  const seen = new Set<string>();
  const options: FormOption[] = [];
  for (const row of rows) {
    const raw = pick(row, source.valuePath);
    const value = asText(raw).trim();
    if (!value || seen.has(value)) continue;
    const label = asText(source.labelPath ? getByPath(row, source.labelPath) : value).trim() || value;
    seen.add(value);
    options.push({ label, value });
  }
  return options;
}
