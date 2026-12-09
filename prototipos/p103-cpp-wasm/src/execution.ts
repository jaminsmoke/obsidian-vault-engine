import { runWorkflow, type WorkflowNodeState } from "../../../src/modules/workspaces/workflows/engine/run";
import type { WorkflowEdge } from "../../../src/modules/workspaces/workflows/canvas/graph";
import { githubList } from "./catalog";
import type { Draft } from "./document";
import type { Scene } from "./scene";

const sampleRows = [
  { full_name: "equipo/archivo", pushed_at: "2026-09-01T10:00:00Z", archived: false },
  { full_name: "equipo/actual", pushed_at: "2026-12-01T10:00:00Z", archived: false },
];

function pause(signal: AbortSignal, ms: number) {
  signal.throwIfAborted();
  return new Promise<void>((resolve) => {
    const timer = setTimeout(finish, ms);
    function finish() {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    }
    signal.addEventListener("abort", finish, { once: true });
  });
}

export async function play(draft: Draft, event: string, scene: Scene, announce: (message: string) => void, signal: AbortSignal) {
  const steps: Array<{ edge: WorkflowEdge } | { node: string; status: WorkflowNodeState }> = [];
  let failure: unknown;
  let result;
  scene.reset();
  try {
    result = await runWorkflow(draft.graph, event, {
      now: () => Date.UTC(2026, 11, 9),
      execute: async (tool) => {
        if (tool.tool !== githubList) throw new Error("La simulación ofrece datos de prueba para el listado de repositorios de GitHub.");
        return { repositories: sampleRows };
      },
      transition: (edge) => { steps.push({ edge }); },
      update: (node, status) => { steps.push({ node, status }); },
    });
  } catch (error) { failure = error; }

  const outputs: Record<string, unknown> = {};
  for (const step of steps) {
    signal.throwIfAborted();
    if ("edge" in step) {
      scene.linkState(step.edge, 1);
      await pause(signal, 245);
      signal.throwIfAborted();
      scene.linkState(step.edge, 0);
    } else {
      const label = draft.cards.get(step.node)?.node.label ?? step.node;
      if (step.status.status === "running") {
        scene.nodeState(step.node, 1);
        announce("Ejecutando · " + label);
        await pause(signal, 275);
      } else if (step.status.status === "done") {
        scene.nodeState(step.node, 2);
        if (step.status.result) outputs[label] = step.status.result.data;
      } else if (step.status.status === "error") {
        scene.nodeState(step.node, 3);
      }
    }
  }
  if (failure) throw failure;
  for (const [name, output] of result ?? []) outputs[name] = output.data;
  return outputs;
}
