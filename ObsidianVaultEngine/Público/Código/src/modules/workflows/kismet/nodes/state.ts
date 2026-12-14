import { t } from "../../../../core/i18n";
import type { WorkflowNodeState } from "../../run-types";
import type { WorkflowNode } from "./types";

export function describeNodeState(node: WorkflowNode, state: WorkflowNodeState | undefined): string {
  if (!state) return t("wf.state.pending");
  switch (state.status) {
    case "running": return t("detail.running");
    case "error": return state.message;
    case "skipped": return t("wf.state.skipped");
    case "done":
      if (state.count === undefined) return t("wf.state.done");
      if (node.type === "if") return t("wf.state.ifCount", { count: state.count });
      return t("wf.state.items", { count: state.count });
  }
}
