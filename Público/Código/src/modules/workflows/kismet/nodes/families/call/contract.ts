import type { WorkflowInput } from "../../types";

export type CallContractStatus = "ok" | "missing" | "ambiguous" | "unreadable";

export type CallContract = {
  status: CallContractStatus;
  workflow: string;
  path?: string;
  event?: string;
  inputs: Record<string, WorkflowInput>;
  /** Nombres de nodos `return` con name. */
  outputs: string[];
  /** `return` sin name usable. */
  unnamedReturns: number;
  message?: string;
};

export type CallContractIssues = {
  unknownWith: string[];
  unknownOutput?: string;
};

/** Valida claves de `with` y `output` contra el contrato (solo si status=ok). */
export function validateCallContract(
  contract: CallContract,
  withKeys: readonly string[],
  output: string | undefined,
): CallContractIssues {
  if (contract.status !== "ok") return { unknownWith: [] };
  const declared = new Set(Object.keys(contract.inputs));
  const unknownWith = withKeys.filter((key) => !declared.has(key));
  const trimmed = output?.trim();
  const unknownOutput =
    trimmed && !contract.outputs.includes(trimmed) ? trimmed : undefined;
  return { unknownWith, unknownOutput };
}

export function formatInputSpec(spec: WorkflowInput): string {
  const parts: string[] = [spec.type];
  if (spec.type === "text" && spec.default !== undefined) {
    parts.push(`default=${JSON.stringify(spec.default)}`);
  }
  if (spec.type === "number") {
    if (spec.default !== undefined) parts.push(`default=${spec.default}`);
    if (spec.min !== undefined) parts.push(`min=${spec.min}`);
    if (spec.max !== undefined) parts.push(`max=${spec.max}`);
  }
  if (spec.type === "boolean" && spec.default !== undefined) {
    parts.push(`default=${spec.default}`);
  }
  return parts.join(" · ");
}

/** Extrae salidas nombradas de un grafo ya parseado. */
export function returnOutputsFromNodes(
  nodes: Iterable<{ type: string; name?: string }>,
): { outputs: string[]; unnamedReturns: number } {
  const outputs: string[] = [];
  let unnamedReturns = 0;
  for (const node of nodes) {
    if (node.type !== "return") continue;
    const name = node.name?.trim();
    if (name) outputs.push(name);
    else unnamedReturns += 1;
  }
  return { outputs, unnamedReturns };
}
