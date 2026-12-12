import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowDetailsSession } from "../editor/surface";
import type { Pin } from "../editor/scene/scene";
import { pinTypeLabel } from "../nodes/pin-types";
import { el } from "./ui/dom";
import { detailInfo, detailRow } from "./ui/row";
import { detailSection } from "./ui/section";
import type { SectionMemory } from "./ui/state";

type GraphState = ReturnType<WorkflowDetailsSession["detailsState"]>;

/**
 * «Conectar por nombre» de la vista de workflow (P254): plegada por defecto
 * (es la vía por teclado; con ratón se conecta en el grafo) y abierta si hay
 * un enlace elegido en el grafo. Filas `Enlace | … [Quitar]`,
 * `Desde | select`, `Hasta | select` y `Conectar`.
 */
export function renderGraphControls(parent: HTMLElement, session: WorkflowDetailsSession, state: GraphState, memory?: SectionMemory) {
  const { draft, pins, selection } = state;
  const display = (id: string) => draft.cards.get(id)?.node.label ?? id;
  const wire = selection && "wire" in selection ? selection.wire : undefined;
  const section = detailSection(parent, {
    key: "workflow:connect-by-name", title: t("wf.editor.connectByName"), open: Boolean(wire), memory,
  });
  section.root.classList.add("ve-workflow-graph-controls");
  const controls: Array<HTMLButtonElement | HTMLSelectElement> = [];
  let status: HTMLElement | undefined;
  const button = (cell: HTMLElement, label: string, action: () => void) => {
    const element = el(cell, "button", { cls: "ve-details-inline-action", text: label, attr: { type: "button" } });
    element.addEventListener("click", () => {
      try {
        if (status) status.textContent = "";
        action();
      } catch (error) {
        if (status) status.textContent = errorMessage(error);
      }
    });
    controls.push(element);
    return element;
  };

  if (wire) {
    const { source, target } = wire;
    const label = `${display(source.node)} → ${display(target.node)}`;
    const row = detailInfo(section.body, { key: "link.selected", label: t("wf.details.selectedLink"), text: wire.list ? `${label} · ${t("wf.editor.listWire")}` : label });
    const removeLabel = wire.data
      ? t("wf.editor.deleteDataLink", { source: `${display(source.node)} · ${source.label}`, target: `${display(target.node)} · ${target.label}` })
      : wire.flow ? t(wire.list ? "wf.editor.deleteFlowLink" : "wf.editor.deleteLink")
        : t("wf.editor.unbindNumber", { source: display(source.node), target: display(target.node) });
    button(row.value, removeLabel, () => session.remove({ wire }));
  }

  const select = (key: string, label: string, direction: Pin["direction"], placeholder: string) => {
    const row = detailRow(section.body, { key, label });
    const element = el(row.value, "select", { cls: "ve-details-select dropdown" });
    el(element, "option", { text: placeholder, attr: { value: "" } });
    for (const [id, pin] of pins) {
      if (pin.direction !== direction) continue;
      // Los pines de datos (P256) muestran su tipo para elegir un cable compatible.
      const type = pin.spec === "exec" ? "" : ` (${pinTypeLabel(pin.spec)})`;
      el(element, "option", { text: `${display(pin.node)} · ${pin.label}${type}`, attr: { value: String(id) } });
    }
    controls.push(element);
    return element;
  };
  const from = select("connect.from", t("wf.details.connectFrom"), "output", t("wf.editor.chooseOutput"));
  const to = select("connect.into", t("wf.details.connectInto"), "input", t("wf.editor.chooseInput"));
  const action = detailRow(section.body, { key: "connect.action", label: t("wf.editor.connect") });
  const connect = button(action.value, t("wf.editor.connect"), () => session.connect(Number(from.value), Number(to.value)));
  status = el(action.value, "span", { cls: "ve-workflow-status", attr: { role: "status" } });
  const updateConnect = () => { connect.disabled = !from.value || !to.value; };
  from.onchange = to.onchange = updateConnect;
  updateConnect();

  return {
    setRunning: (running: boolean) => {
      for (const control of controls) control.disabled = running;
      if (!running) updateConnect();
    },
  };
}
