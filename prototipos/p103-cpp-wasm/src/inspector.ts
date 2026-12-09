import type { Draft } from "./document";
import type { Pin, Selection } from "./scene";
import { controls } from "./controls";

type Actions = {
  select: (id?: string) => void;
  apply: (node: string, source: string) => boolean;
  connect: (from: number, to: number) => void;
  remove: () => void;
};

export function createInspector(doc: Document, actions: Actions) {
  const ui = controls(doc);
  const panel = ui.element("aside");
  panel.className = "p103-inspector";
  panel.append(ui.element("h3", "Nodo seleccionado"));
  const nodeChoice = ui.element("select");
  panel.append(ui.field("Nodo", nodeChoice));
  nodeChoice.onchange = () => actions.select(nodeChoice.value || undefined);

  const config = ui.element("section");
  const yaml = ui.element("textarea");
  yaml.spellcheck = false;
  yaml.rows = 7;
  const apply = ui.button("Aplicar configuración", () => { applyPending(); });
  const restore = ui.button("Restaurar texto", () => {
    yaml.value = source;
    updateButtons();
  });
  config.append(ui.field("Configuración YAML", yaml), apply, restore);
  panel.append(config);
  const selectedWire = ui.element("p");
  const remove = ui.button("Eliminar selección", actions.remove);
  panel.append(selectedWire, remove);

  const connection = ui.element("details");
  connection.append(ui.element("summary", "Conectar por nombre"));
  const from = ui.element("select");
  const to = ui.element("select");
  const connect = ui.button("Conectar", () => actions.connect(Number(from.value), Number(to.value)));
  connection.append(ui.field("Pin de salida", from), ui.field("Pin de entrada", to), connect);
  panel.append(connection);

  let node: string | undefined;
  let source = "";
  let locked = false;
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
      ui.options(nodeChoice, [...draft.cards.keys()].map((id) => [id, display(id)]), "Selecciona un nodo");
      nodeChoice.value = next ?? "";
      if (next !== node || (card?.settings ?? "") !== source) {
        node = next;
        source = card?.settings ?? "";
        yaml.value = source;
      }
      const wire = selection && "wire" in selection ? selection.wire : undefined;
      selectedWire.textContent = wire ? display(wire.source.node) + " → " + display(wire.target.node) : "";
      selectedWire.hidden = !wire;
      config.hidden = !card;
      remove.disabled = busy || (!card && !wire?.flow && !wire?.source.parameter);
      remove.hidden = !card && !wire;
      locked = busy;
      yaml.disabled = busy;
      nodeChoice.disabled = busy;
      const items = (direction: Pin["direction"]): Array<[string, string]> => [...pins]
        .filter(([, pin]) => pin.direction === direction && pin.kind !== 1)
        .map(([id, pin]) => [String(id), display(pin.node) + " · " + pin.label]);
      ui.options(from, items("output"), "Selecciona una salida");
      ui.options(to, items("input"), "Selecciona una entrada");
      from.disabled = to.disabled = busy;
      updateButtons();
    },
  };
}
