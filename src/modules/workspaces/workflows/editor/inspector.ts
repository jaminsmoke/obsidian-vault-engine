import { t } from "../../../../core/i18n";
import type { WorkflowEdge } from "../document/graph";
import type { WorkflowNode } from "../nodes/types";
import type { RenderedEditor } from "../ui/inspector/forms/form";
import type { Draft } from "./document";
import type { Pin, Selection } from "./scene";
import { controls } from "./controls";

type Actions = {
  select: (id?: string) => void;
  apply: (node: string, source: string) => boolean;
  connect: (from: number, to: number) => void;
  disconnect: (edge: WorkflowEdge) => void;
  form: (parent: HTMLElement, node: WorkflowNode) => RenderedEditor;
  remove: () => void;
};

export function createInspector(doc: Document, actions: Actions) {
  const ui = controls(doc);
  const panel = ui.element("aside");
  panel.className = "composio-workflow-editor-inspector";
  panel.append(ui.element("h3", t("wf.editor.node")));
  const nodeChoice = ui.element("select");
  panel.append(ui.field(t("wf.editor.node"), nodeChoice));
  nodeChoice.onchange = () => actions.select(nodeChoice.value || undefined);

  const formHost = ui.element("section");
  formHost.className = "composio-workflow-editor-form";
  panel.append(formHost);

  const config = ui.element("section");
  const yaml = ui.element("textarea");
  yaml.spellcheck = false;
  yaml.rows = 7;
  const apply = ui.button(t("wf.editor.apply"), () => { applyPending(); });
  const restore = ui.button(t("wf.editor.restore"), () => {
    yaml.value = source;
    updateButtons();
  });
  config.append(ui.field(t("wf.editor.config"), yaml), apply, restore);
  panel.append(config);
  const selectedWire = ui.element("p");
  const remove = ui.button(t("wf.editor.deleteSelection"), actions.remove);
  panel.append(selectedWire, remove);

  const connections = ui.element("details");
  connections.append(ui.element("summary", t("wf.editor.connections")));
  const connectionList = ui.element("div");
  connectionList.className = "composio-workflow-editor-connections";
  connections.append(connectionList);
  panel.append(connections);

  const connection = ui.element("details");
  connection.append(ui.element("summary", t("wf.editor.connectByName")));
  const from = ui.element("select");
  const to = ui.element("select");
  const connect = ui.button(t("wf.editor.connect"), () => actions.connect(Number(from.value), Number(to.value)));
  connection.append(ui.field(t("wf.editor.from"), from), ui.field(t("wf.editor.into"), to), connect);
  panel.append(connection);

  let node: string | undefined;
  let source = "";
  let locked = false;
  let formKey = "";
  let formEditor: RenderedEditor | undefined;
  const pending = () => Boolean(node && yaml.value !== source);
  function updateButtons() {
    apply.disabled = restore.disabled = locked || !pending();
    connect.disabled = locked || !from.value || !to.value;
  }
  function applyPending() {
    if (!node || !pending()) return true;
    return actions.apply(node, yaml.value);
  }
  yaml.oninput = updateButtons;
  from.onchange = to.onchange = updateButtons;

  return {
    panel, pending, applyPending,
    render(draft: Draft, selection: Selection | undefined, pins: Map<number, Pin>, busy: boolean) {
      const next = selection && "node" in selection ? selection.node : undefined;
      const card = next ? draft.cards.get(next) : undefined;
      const display = (id: string) => draft.cards.get(id)?.node.label ?? id;
      ui.options(nodeChoice, [...draft.cards.keys()].map((id) => [id, display(id)]), t("wf.editor.chooseNode"));
      nodeChoice.value = next ?? "";
      if (next !== node || (card?.settings ?? "") !== source) {
        node = next;
        source = card?.settings ?? "";
        yaml.value = source;
      }
      const wire = selection && "wire" in selection ? selection.wire : undefined;
      selectedWire.textContent = wire
        ? display(wire.source.node) + " → " + display(wire.target.node)
          + (wire.list ? " · " + t("wf.editor.listWire") : "")
        : "";
      selectedWire.hidden = !wire;
      config.hidden = !card;
      const key = card ? card.node.id + ":" + card.settings : "";
      if (key !== formKey) {
        formKey = key;
        formHost.empty();
        formEditor = card ? actions.form(formHost, card.node) : undefined;
      }
      formHost.hidden = !card;
      formEditor?.setRunning(busy);
      remove.setText(wire
        ? wire.list ? t("wf.editor.deleteFlowLink") : t("wf.editor.deleteSelection")
        : t("wf.editor.deleteNode"));
      remove.disabled = busy || (!card && !wire?.flow && !wire?.source.parameter);
      remove.hidden = !card && !wire;
      connections.hidden = !card;
      connectionList.empty();
      if (card) {
        const edges = [...draft.graph.outgoing.values()].flat();
        const incoming = edges.filter((edge) => edge.to === card.node.id);
        const outgoing = edges.filter((edge) => edge.from === card.node.id);
        if (!incoming.length && !outgoing.length) {
          connectionList.createDiv({ cls: "composio-workflow-editor-connection-empty", text: t("wf.editor.noConnections") });
        }
        for (const edge of incoming) {
          const button = connectionList.createEl("button", {
            text: t("wf.editor.disconnectIn", { source: display(edge.from) }),
            attr: { type: "button" },
          });
          button.disabled = busy;
          button.onclick = () => actions.disconnect(edge);
        }
        for (const edge of outgoing) {
          const port = edge.port === "next" ? t("wf.editor.output")
            : edge.port === "true" ? t("wf.editor.yes") : t("wf.editor.no");
          const button = connectionList.createEl("button", {
            text: t("wf.editor.disconnectOut", { port, target: display(edge.to) }),
            attr: { type: "button" },
          });
          button.disabled = busy;
          button.onclick = () => actions.disconnect(edge);
        }
      }
      locked = busy;
      yaml.disabled = busy;
      nodeChoice.disabled = busy;
      const items = (direction: Pin["direction"]): Array<[string, string]> => [...pins]
        .filter(([, pin]) => pin.direction === direction && pin.kind !== 1)
        .map(([id, pin]) => [String(id), display(pin.node) + " · " + pin.label]);
      ui.options(from, items("output"), t("wf.editor.chooseOutput"));
      ui.options(to, items("input"), t("wf.editor.chooseInput"));
      from.disabled = to.disabled = busy;
      updateButtons();
    },
  };
}
