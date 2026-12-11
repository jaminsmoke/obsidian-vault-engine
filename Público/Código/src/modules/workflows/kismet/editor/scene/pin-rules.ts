import { t } from "../../../../../core/i18n";
import type { WorkflowNode } from "../../nodes/types";

export type PinKind = 0 | 1 | 2;

export function pinKindLabel(kind: PinKind): string {
  switch (kind) {
    case 0:
      return t("wf.editor.kindExec");
    case 1:
      return t("wf.editor.kindList");
    case 2:
      return t("wf.editor.kindNumber");
    default: {
      const _exhaustive: never = kind;
      return _exhaustive;
    }
  }
}

/**
 * ¿Este nodo emite una lista por el flujo de datos?
 * `call` con `output` cuenta: la salida nombrada suele ser un lote (fixture repos).
 */
export function nodeProducesList(
  node: WorkflowNode | undefined,
  upstreamProducesList: boolean,
): boolean {
  if (!node) return false;
  if (node.type === "event") return Array.isArray(node.value);
  if (node.type === "for" || node.type === "dataview") return true;
  if (node.type === "tool" && node.paginate) return true;
  if (node.type === "call" && node.output) return true;
  if ((node.type === "if" || node.type === "return" || node.type === "set") && upstreamProducesList) {
    return true;
  }
  return false;
}

export function describePinMismatch(args: {
  sourceNode: string;
  targetNode: string;
  sourceKind: PinKind;
  targetKind: PinKind;
  sourceLabel?: string;
  targetLabel?: string;
}): string {
  const fromPin = args.sourceLabel ? ` · ${args.sourceLabel}` : "";
  const toPin = args.targetLabel ? ` · ${args.targetLabel}` : "";
  return t("wf.editor.mismatchDetail", {
    from: args.sourceNode,
    to: args.targetNode,
    fromKind: pinKindLabel(args.sourceKind),
    toKind: pinKindLabel(args.targetKind),
    fromPin,
    toPin,
  });
}
