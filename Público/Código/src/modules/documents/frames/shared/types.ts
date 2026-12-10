import type { ComposioColumn } from "../../../../core/data";

export type { ComposioColumn } from "../../../../core/data";
export { executionErrorMessage, isExecutionFailed } from "../../../../integrations/others/composio/execution/execution";

export type ComposioDataviewOptionsSource = {
  query: string;
  labelPath?: string;
  valuePath?: string;
  /** Filas máximas a consultar; por defecto 50, máximo 200. */
  limit?: number;
};

export type ComposioFormOptionsSource = {
  tool?: string;
  dataview?: ComposioDataviewOptionsSource;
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

export type ComposioFrameConfig = ComposioButtonConfig & {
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
