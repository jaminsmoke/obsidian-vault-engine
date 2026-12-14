import { parseWorkflowDocument, serializeWorkflowDocument, withWorkflowVariables } from "./format";
import { readWorkflowGraph } from "./graph";

/**
 * Nuevo texto `.workflow` con las variables cambiadas (P257). Valida el grafo
 * resultante antes de escribir: un `set` o un `get` no quedan rotos sin aviso.
 */
export function rewriteVariablesInJson(
  source: string, variables: Record<string, unknown>, parseYaml: (source: string) => unknown,
): string {
  const document = withWorkflowVariables(parseWorkflowDocument(source), variables);
  readWorkflowGraph(document, parseYaml);
  return serializeWorkflowDocument(document);
}
