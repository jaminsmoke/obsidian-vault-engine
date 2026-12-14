import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowGraph } from "../../kismet/document/graph";
import { returnOutputsFromNodes, type CallContract } from "../../kismet/nodes/families/call/contract";
import type { WorkflowTarget } from "../../registry/entries";

type ContractDeps = {
  locate: (workflow: string) => Promise<WorkflowTarget>;
  readGraph: (path: string) => Promise<WorkflowGraph>;
};

/** Contrato del destino de un `call`: inputs del evento y nombres de `return`. */
export async function resolveCallContract(deps: ContractDeps, workflow: string): Promise<CallContract> {
  const id = workflow.trim();
  if (!id) {
    return {
      status: "missing",
      workflow: id,
      inputs: {},
      outputs: [],
      unnamedReturns: 0,
      message: t("wf.details.contractMissing"),
    };
  }
  try {
    const target = await deps.locate(id);
    const graph = await deps.readGraph(target.path);
    const eventNode = graph.nodes.get(target.event);
    const inputs =
      eventNode?.type === "event" ? (eventNode.inputs ?? {}) : {};
    const { outputs, unnamedReturns } = returnOutputsFromNodes(graph.nodes.values());
    return {
      status: "ok",
      workflow: id,
      path: target.path,
      event: target.event,
      inputs,
      outputs,
      unnamedReturns,
    };
  } catch (error) {
    const message = errorMessage(error);
    const status =
      /elige evento|choose an event|chooseEvent/i.test(message) ||
      /varios|many files|manyFiles/i.test(message)
        ? "ambiguous"
        : /no encontrado|not found|workflowNotFound/i.test(message)
          ? "missing"
          : "unreadable";
    return {
      status,
      workflow: id,
      inputs: {},
      outputs: [],
      unnamedReturns: 0,
      message,
    };
  }
}
