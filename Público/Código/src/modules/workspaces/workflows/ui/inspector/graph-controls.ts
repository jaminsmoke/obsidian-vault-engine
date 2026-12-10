import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { controls } from "../../editor/controls";
import type { WorkflowInspectorSession } from "../../editor/surface";
import type { Pin } from "../../editor/scene";

type GraphState = ReturnType<WorkflowInspectorSession["inspectorState"]>;

export function renderGraphControls(
  root: HTMLElement, session: WorkflowInspectorSession, state: GraphState, node?: string,
) {
  const { draft, pins, selection, wires } = state;
  const ui = controls(root.ownerDocument);
  const fieldset = root.createEl("fieldset", { cls: "composio-workflow-graph-controls" });
  const status = root.createDiv({ cls: "composio-workflow-status", attr: { role: "status" } });
  const display = (id: string) => draft.cards.get(id)?.node.label ?? id;
  const wire = selection && "wire" in selection ? selection.wire : undefined;

  function button(label: string, action: () => void) {
    return ui.button(label, () => {
      try {
        status.empty();
        action();
      } catch (error) {
        status.setText(errorMessage(error));
      }
    });
  }

  const unbindLabel = (source: string, target: string) =>
    t("wf.editor.unbindNumber", { source: display(source), target: display(target) });

  if (node) {
    const connections = fieldset.createEl("details");
    connections.createEl("summary", { text: t("wf.editor.connections") });
    const list = connections.createDiv({ cls: "composio-workflow-editor-connections" });
    for (const edge of draft.graph.outgoing.get(node) ?? []) {
      const port = t(edge.port === "true" ? "wf.editor.yes" : edge.port === "false" ? "wf.editor.no" : "wf.editor.output");
      list.append(button(t("wf.editor.disconnectOut", { port, target: display(edge.to) }), () => session.disconnect(edge)));
    }
    for (const edges of draft.graph.outgoing.values()) {
      for (const edge of edges) {
        if (edge.to !== node) continue;
        list.append(button(t("wf.editor.disconnectIn", { source: display(edge.from) }), () => session.disconnect(edge)));
      }
    }
    for (const link of wires) {
      if (!link.source.parameter || (link.source.node !== node && link.target.node !== node)) continue;
      list.append(button(unbindLabel(link.source.node, link.target.node), () => session.remove({ wire: link })));
    }
    if (!list.childElementCount) list.createSpan({ text: t("wf.editor.noConnections") });
    fieldset.append(button(t("wf.editor.deleteNode"), () => session.remove({ node })));
  }

  if (wire) {
    const { source, target } = wire;
    const label = `${display(source.node)} → ${display(target.node)}`;
    fieldset.createDiv({ text: wire.list ? label + " · " + t("wf.editor.listWire") : label });
    const removeLabel = wire.flow ? t(wire.list ? "wf.editor.deleteFlowLink" : "wf.editor.deleteLink")
      : unbindLabel(source.node, target.node);
    fieldset.append(button(removeLabel, () => session.remove({ wire })));
  }

  const connection = fieldset.createEl("details");
  connection.createEl("summary", { text: t("wf.editor.connectByName") });
  const from = ui.element("select");
  const to = ui.element("select");
  const options = (direction: Pin["direction"]): Array<[string, string]> =>
    [...pins].filter(([, pin]) => pin.direction === direction && pin.kind !== 1)
      .map(([id, pin]) => [String(id), `${display(pin.node)} · ${pin.label}`]);
  ui.options(from, options("output"), t("wf.editor.chooseOutput"));
  ui.options(to, options("input"), t("wf.editor.chooseInput"));
  const connect = button(t("wf.editor.connect"), () => session.connect(Number(from.value), Number(to.value)));
  const updateConnect = () => { connect.disabled = !from.value || !to.value; };
  from.onchange = to.onchange = updateConnect;
  updateConnect();
  connection.append(ui.field(t("wf.editor.from"), from), ui.field(t("wf.editor.into"), to), connect);

  return { setRunning: (running: boolean) => { fieldset.disabled = running; } };
}
