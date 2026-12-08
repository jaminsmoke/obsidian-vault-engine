import { isRecord } from "../../../lib/guards";

export { isRecord };

/** Reexport de la capa payload (compat temporal para imports locales de frames). */
export {
  actionResultValue,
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
} from "../../../payload";

/** Verbos de lectura y escritura habituales en los slugs de cualquier toolkit. */
const READ_VERBS =
  /(^|_)(GET|LIST|SEARCH|FETCH|READ|DESCRIBE|RETRIEVE|COUNT|CHECK|DOWNLOAD|EXPORT|VERIFY)(_|$)/;
const WRITE_VERBS =
  /(^|_)(CREATE|UPDATE|DELETE|REMOVE|SEND|SET|MODIFY|PATCH|ARCHIVE|ADD|CANCEL|REPLACE|MERGE|CLOSE|REOPEN|TRIGGER|UPLOAD|INSERT|APPEND|MOVE|COPY|EDIT|PUBLISH|STAR|WATCH|FOLLOW|INVITE|ASSIGN|LOCK|SHARE|DISABLE|ENABLE|RESET|CLEAR|EXECUTE|RUN)(_|$)/;

/**
 * Heurística compartida: tools que modifican datos frente a tools de solo lectura.
 * Manda la etiqueta del toolkit; si no la hay, decide el verbo del slug y, en
 * última instancia, se asume escritura para no ejecutar a ciegas.
 */
export function isWriteTool(tool: { tags?: string[]; slug?: string; name?: string }): boolean {
  const tags = (tool.tags ?? []).map((tag) => tag.toLowerCase());
  if (tags.some((tag) => tag.includes("readonly"))) return false;
  if (tags.some((tag) => /(create|update|delete|destructive|write)/.test(tag))) return true;
  const haystack = `${tool.slug ?? ""} ${tool.name ?? ""}`.toUpperCase().replace(/[\s/-]+/g, "_");
  if (WRITE_VERBS.test(haystack)) return true;
  if (READ_VERBS.test(haystack)) return false;
  return tags.length === 0;
}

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
