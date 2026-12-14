import type { VeColumn } from "../../../../core/data";

export type { VeColumn } from "../../../../core/data";
export { executionErrorMessage, isExecutionFailed } from "../../../../integrations/others/composio/execution/execution";

export type FrameDataviewOptionsSource = {
  query: string;
  labelPath?: string;
  valuePath?: string;
  /** Filas máximas a consultar; por defecto 50, máximo 200. */
  limit?: number;
};

export type FrameFormOptionsSource = {
  tool?: string;
  dataview?: FrameDataviewOptionsSource;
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

export type FrameFormField = {
  key: string;
  label?: string;
  type?: string;
  placeholder?: string;
  default?: unknown;
  options?: unknown[];
  optionsFrom?: FrameFormOptionsSource;
  required?: boolean;
};

export type FrameValueProp = {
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

export type FrameButtonConfig = {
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

export type FrameConfig = FrameButtonConfig & {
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
  columns?: VeColumn[];
  fields?: FrameFormField[];
  props?: FrameValueProp[];
  submit?: string;
  buttons?: FrameButtonConfig[];
  chartType?: string;
  labelPath?: string;
  valuePath?: string;
  datePath?: string;
};
