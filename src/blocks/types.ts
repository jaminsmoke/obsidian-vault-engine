import type { ComposioExecutionResult } from "../api/composio";
import { t } from "../i18n";

export type ComposioColumn = {
  label?: string;
  path: string;
  format?: string;
  link?: boolean;
};

export type ComposioFormOptionsSource = {
  tool: string;
  account?: string;
  args?: Record<string, unknown>;
  path?: string;
  labelPath?: string;
  valuePath?: string;
  /** Número máximo de páginas a consultar; 1 desactiva la paginación. */
  pages?: number;
  /** Nombre del argumento de página; por defecto `page`. */
  pageParam?: string;
};

export type ComposioFormField = {
  key: string;
  label?: string;
  type?: string;
  placeholder?: string;
  default?: unknown;
  options?: unknown[];
  optionsFrom?: ComposioFormOptionsSource;
  required?: boolean;
};

export type ComposioValueProp = {
  path?: string;
  label?: string;
  template?: string;
  format?: string;
  hrefPath?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  map?: Record<string, string>;
};

export type ComposioButtonConfig = {
  id?: string;
  idPath?: string;
  tool?: string;
  account?: string;
  label?: string;
  description?: string;
  args?: Record<string, unknown>;
  confirm?: boolean;
  variant?: string;
  result?: string;
  successMessage?: string;
  insert?: string;
  insertFormat?: string;
};

export type ComposioBlockConfig = ComposioButtonConfig & {
  type?: string;
  plain?: boolean;
  imageWidth?: number;
  imageHeight?: number;
  path?: string;
  template?: string;
  format?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  hrefPath?: string;
  item?: string;
  link?: string;
  subtitle?: string;
  limit?: number;
  empty?: string;
  /** Número máximo de páginas para listas y tablas; 1 desactiva la paginación. */
  pages?: number;
  /** Nombre del argumento de página; por defecto `page`. */
  pageParam?: string;
  /** Filas por página en tablas paginadas; por defecto 10 si `pages` > 1. */
  pageSize?: number;
  map?: Record<string, string>;
  refresh?: string;
  ttl?: number;
  columns?: ComposioColumn[];
  fields?: ComposioFormField[];
  props?: ComposioValueProp[];
  submit?: string;
  buttons?: ComposioButtonConfig[];
  chartType?: string;
  labelPath?: string;
  valuePath?: string;
  datePath?: string;
};

export function isExecutionFailed(result: ComposioExecutionResult): boolean {
  const type = result.result_type ?? result.resultType;
  if (type === "failed" || Boolean(result.error)) return true;
  const data = result.data;
  return Boolean(
    data &&
      typeof data === "object" &&
      typeof (data as { status?: unknown }).status === "number" &&
      (data as { status: number }).status >= 400,
  );
}

/** Mensaje legible para un fallo de ejecución o un error HTTP de la tool. */
export function executionErrorMessage(result: ComposioExecutionResult): string {
  if (result.error) return result.error;
  const data = result.data;
  if (data && typeof data === "object") {
    const message = (data as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return t("block.toolError");
}
