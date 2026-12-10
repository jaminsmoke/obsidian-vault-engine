import { isRecord } from "../../../../core/data/guards";

export { isRecord };

/** Barrel local de frames → core/data (evitar imports profundos desde cada render). */
export {
  asText,
  chartSeries,
  formOptions,
  formatScalar,
  getByPath,
  renderTemplate,
  resolveCollection,
  safeHref,
  summarizeItem,
  templateKeys,
  type ChartPoint,
  type ChartSeriesOptions,
  type CollectionPick,
  type FormOption,
  type ScalarOptions,
} from "../../../../core/data";

export { actionResultValue } from "../../../../integrations/others/composio/execution/action-value";

/** Convierte el YAML del marco en configuración; cualquier error devuelve un objeto vacío. */
export function parseFrameConfig<T extends object>(
  source: string,
  parse: (text: string) => unknown,
): T {
  try {
    const parsed = parse(source);
    return isRecord(parsed) ? (parsed as T) : ({} as T);
  } catch {
    return {} as T;
  }
}

/** Argumentos inline `args.clave=valor`; infiere booleanos y números. */
export function parseInlineArgs(config: Record<string, string>): Record<string, unknown> {
  const args: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(config)) {
    if (!key.startsWith("args.")) continue;
    const name = key.slice(5);
    if (!name) continue;
    if (value === "true") args[name] = true;
    else if (value === "false") args[name] = false;
    else if (/^-?\d+(\.\d+)?$/.test(value)) args[name] = Number(value);
    else args[name] = value;
  }
  return args;
}
