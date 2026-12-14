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
