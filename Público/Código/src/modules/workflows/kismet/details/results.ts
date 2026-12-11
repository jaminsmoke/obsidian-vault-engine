import { t } from "../../../../core/i18n";
import type { WorkflowSnapshot } from "../../engine/controller";
import { WorkflowOutput } from "../../panels/card/output";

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
