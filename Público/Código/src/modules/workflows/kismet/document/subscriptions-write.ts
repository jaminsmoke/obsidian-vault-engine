import { parseWorkflowDocument, serializeWorkflowDocument, withWorkflowSubscriptions } from "./format";
import { readWorkflowGraph } from "./graph";

/**
 * Nuevo texto `.workflow` con las suscripciones cambiadas (P266). Valida el
 * grafo resultante antes de escribir: un evento nombrado por una suscripción
 * no queda roto sin aviso.
 */
export function rewriteSubscriptionsInJson(
  source: string, subscriptions: readonly unknown[], parseYaml: (source: string) => unknown,
): string {
  const document = withWorkflowSubscriptions(parseWorkflowDocument(source), subscriptions);
  readWorkflowGraph(document, parseYaml);
  return serializeWorkflowDocument(document);
}
