import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { controls } from "../editor/scene/controls";
import type { WorkflowDetailsSession } from "../editor/surface";
import type { Pin } from "../editor/scene/scene";

type GraphState = ReturnType<WorkflowDetailsSession["detailsState"]>;

/** Vista de workflow sin nodo: enlace elegido en el grafo y «Conectar por nombre». */
export function renderGraphControls(root: HTMLElement, session: WorkflowDetailsSession, state: GraphState) {
  const { draft, pins, selection } = state;
  const ui = controls(root.ownerDocument);
  const fieldset = root.createEl("fieldset", { cls: "ve-workflow-graph-controls" });
  const status = root.createDiv({ cls: "ve-workflow-status", attr: { role: "status" } });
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
