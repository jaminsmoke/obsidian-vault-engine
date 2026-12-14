import type { EffectiveUserRule } from "../model/user-rules";
import { USER_RULE_DEFAULTS } from "../protocol/user-rules";
import { evaluateMarkdownClean, evaluateMaxLines } from "./files";
import { evaluateLinkCheck } from "./links";
import type { RuleEvalAdapter, RuleEvaluation } from "./types";

const evaluationCache = new Map<string, Promise<RuleEvaluation>>();

/** Evaluación cacheada por regla+ámbito: Salud y la fila comparten pasada. */
export function evaluateUserRuleCached(
  adapter: RuleEvalAdapter,
  rule: EffectiveUserRule,
  scopePath: string,
): Promise<RuleEvaluation> {
  const key = `${scopePath}|${rule.id}|${rule.kind}|${rule.params.maxLines}|${rule.params.script}|${rule.params.maxWarnings}|${rule.params.maxConsecutiveBlanks}|${rule.enabled}`;
  const cached = evaluationCache.get(key);
  if (cached) return cached;
  const promise =
    rule.kind === "maxLinesPerFile"
      ? evaluateMaxLines(adapter, scopePath, rule.params.maxLines)
      : rule.kind === "markdownClean"
        ? evaluateMarkdownClean(adapter, scopePath, rule.params.maxConsecutiveBlanks ?? USER_RULE_DEFAULTS.maxConsecutiveBlanks)
        : rule.kind === "linkCheck"
          ? evaluateLinkCheck(adapter, scopePath)
        : // lintClean nunca se auto-ejecuta: solo a demanda desde su fila (P208).
          Promise.resolve<RuleEvaluation>({
            status: "unknown",
            scanned: 0,
            violationCount: 0,
            offenders: [],
            partial: false,
            ran: false,
          });
  evaluationCache.set(key, promise);
  return promise;
}

export function clearUserRuleEvaluationCache(): void {
  evaluationCache.clear();
}
