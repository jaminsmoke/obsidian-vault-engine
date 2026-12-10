import { isRecord } from "../../../../core/data/guards";
import { t } from "../../../../core/i18n";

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

export type ParsedFrameConfig<T extends object> = {
  config: T;
  /** Mensaje del parser o de la forma del YAML; ausente si la configuración es válida. */
  error?: string;
};

/** Convierte el YAML del marco y conserva el motivo si no se puede leer. */
export function parseFrameConfig<T extends object>(
  source: string,
  parse: (text: string) => unknown,
): ParsedFrameConfig<T> {
  try {
    const parsed = parse(source);
    if (!isRecord(parsed)) return { config: {} as T, error: t("block.yamlNotObject") };
    return { config: parsed as T };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { config: {} as T, error: t("block.invalidYaml", { message }) };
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
