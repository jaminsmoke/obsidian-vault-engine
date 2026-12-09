import { t } from "../../../../core/i18n";
import type { WorkflowSnapshot } from "../engine/controller";
import { WorkflowOutput } from "../ui/card/output";
import type { Scene } from "./scene";

function pause(signal: AbortSignal, ms: number) {
  signal.throwIfAborted();
  return new Promise<void>((resolve) => {
    const timer = window.setTimeout(finish, ms);
    function finish() {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    }
    signal.addEventListener("abort", finish, { once: true });
  });
}

export async function playRun(scene: Scene, snapshot: WorkflowSnapshot, signal: AbortSignal) {
  scene.reset();
  for (const step of snapshot.timeline) {
    signal.throwIfAborted();
    if ("edge" in step) {
      scene.linkState(step.edge, 1);
      await pause(signal, 165);
      signal.throwIfAborted();
      scene.linkState(step.edge, 0);
    } else {
      const state = step.state === "running" ? 1 : step.state === "done" ? 2 : step.state === "error" ? 3 : 0;
      scene.nodeState(step.node, state);
      if (state === 1) await pause(signal, 185);
    }
  }
}

export function paintResults(section: HTMLElement, snapshot: WorkflowSnapshot) {
  section.empty();
  section.hidden = true;
  for (const [name, result] of snapshot.outputs) {
    new WorkflowOutput().renderValue(section.createDiv({ attr: { "aria-label": name } }), result.data);
    section.hidden = false;
  }
  for (const state of snapshot.nodes.values()) {
    if (state.status !== "done" || !state.result) continue;
    const label = state.result.node.label ?? t("wf.node.print.title");
    new WorkflowOutput().render(section.createDiv({ attr: { "aria-label": label } }), state);
    section.hidden = false;
  }
}
