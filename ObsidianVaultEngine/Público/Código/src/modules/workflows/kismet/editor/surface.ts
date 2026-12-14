import { Menu, parseYaml, stringifyYaml } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowHost } from "../../host";
import { ConfirmMessageModal } from "../../../../ui/modals";
import { withWorkflowSubscriptions, withWorkflowVariables, type WorkflowDocument } from "../document/format";
import type { WorkflowEdge } from "../document/graph";
import type { WorkflowSnapshot } from "../../engine/snapshots";
import type { WorkflowInputs } from "../../engine/run/inputs";
import { pickWorkflowNode } from "../palette/node-picker";
import { WorkflowParamsModal } from "../../engine/run/params-modal";
import { controls } from "./scene/controls";
import { addNode, bindNumber, setWorkflowId as workflowIdDocument, connectData, connectFlow, deleteNode, disconnectData, disconnectFlow,
  editNode, inspect, move, patchNode, read, serialize, unbindNumber, type Draft, type Point } from "./scene/document";
import { canConnectPins } from "../nodes/pin-compat";
import { eventRunOptions } from "./scene/events";
import { history } from "./scene/history";
import { createRenderer } from "./renderer/renderer";
import { describePinMismatch } from "./scene/pin-rules";
import { createScene, type Selection, type Wire } from "./scene/scene";

type Host = {
  plugin: WorkflowHost;
  path: string;
  source: string;
  changed: (source: string) => void;
  selected: (node?: string) => void;
  edit: (node: string) => void;
  run: (
    event: string,
    params?: WorkflowInputs,
    progress?: (snapshot: WorkflowSnapshot) => void,
    confirmWrite?: boolean,
  ) => Promise<WorkflowSnapshot>;
};

let canvasId = 0;
const parse = (source: string): unknown => parseYaml(source);
const stringify = (config: Record<string, unknown>) => stringifyYaml(config);

export async function mountWorkflowSurface(host: HTMLElement, actions: Host, signal: AbortSignal) {
  const ui = controls(host.ownerDocument);
  const root = ui.element("section");
  root.className = "ve-workflow-editor";
  const bar = ui.element("div");
  bar.className = "ve-workflow-editor-toolbar";
  const canvas = ui.element("canvas");
  canvas.id = "ve-workflow-editor-canvas-" + ++canvasId;
  canvas.tabIndex = 0;
  canvas.ariaLabel = t("wf.editor.canvas");
  const status = ui.element("p", t("wf.editor.loading"));
  status.setAttribute("role", "status");
  const events = ui.element("select");
  events.onchange = showEventLabel;
  const add = ui.button(t("wf.cmdAddNode"), () => addAt(center()));
  const undo = ui.button(t("wf.editor.undo"), () => restore(false));
  const redo = ui.button(t("wf.editor.redo"), () => restore(true));
  const fit = ui.button(t("wf.editor.fit"), () => renderer.send("fit"));
  const run = ui.button(t("wf.editor.run"), () => offerRun(events.value));
  run.classList.add("mod-cta");
  bar.append(add, undo, redo, fit, ui.field(t("wf.editor.event"), events), run);

  const log = history(read(actions.source, parse), parse);
  let picked: Selection | undefined;
  let busy = false;
  let proposal: { draft: Draft; from: number; to: number; document?: WorkflowDocument } | undefined;

  root.append(bar, status, canvas);
  host.replaceChildren(root);
  for (const control of [add, undo, redo, fit, events, run]) control.disabled = true;

  const renderer = createRenderer(canvas, signal, {
    validate: (from, to) => Boolean(propose(from, to)),
    submit: connectPins,
    settled: () => act(() => {
      const next = scene.selection();
      const moved = move(log.value, scene.positions());
      if (moved !== log.value.document) {
        log.commit(moved);
        actions.changed(serialize(log.value));
      }
      select(next, false);
    }),
    contextMenu: showMenu,
  });
  renderer.theme();
  const cssChange = actions.plugin.app.workspace.on("css-change", () => renderer.theme());
  signal.addEventListener("abort", () => actions.plugin.app.workspace.offref(cssChange), { once: true });
  const scene = createScene(renderer);
  let locked = false;
  const unsubscribe = actions.plugin.workflows.subscribe((path) => {
    if ((!path || path === actions.path) && locked !== editingLocked()) refresh();
  });
  signal.addEventListener("abort", unsubscribe, { once: true });
  sync();
  announceGraph();
  canvas.addEventListener("keydown", (event) => {
    if (event.key === "Delete" && picked) { event.preventDefault(); removeSelection(picked); }
    if ((event.ctrlKey || event.metaKey) && !event.altKey && ["z", "y"].includes(event.key.toLowerCase())) {
      event.preventDefault();
      restore(event.shiftKey || event.key.toLowerCase() === "y");
    }
  }, { signal });

  function act(action: () => void): boolean {
    if (signal.aborted) return false;
    try {
      ensureEditable();
      action();
      return true;
    } catch (error) {
      status.textContent = errorMessage(error);
      return false;
    }
  }

  function editingLocked() { return busy || actions.plugin.workflows.isRunning(actions.path); }

  function ensureEditable() {
    if (signal.aborted) throw new Error(t("wf.details.notFound"));
    if (editingLocked()) throw new Error(t("wf.details.waitRun"));
  }

  function refresh() {
    const draft = log.value;
    locked = editingLocked();
    ui.options(events, eventRunOptions([...draft.graph.nodes.values()].filter((node) => node.type === "event")));
    showEventLabel();
    for (const control of [add, fit, events]) control.disabled = locked;
    undo.disabled = locked || !log.canUndo;
    redo.disabled = locked || !log.canRedo;
    run.disabled = locked || !events.value;
    canvas.inert = locked;
  }

  function showEventLabel() {
    events.title = events.selectedOptions[0]?.textContent ?? "";
  }

  function sync() {
    if (picked && "node" in picked && !log.value.cards.has(picked.node)) picked = undefined;
    scene.sync(log.value, actions.plugin.tools);
    if (picked && "wire" in picked) {
      const { key } = picked.wire;
      const wire = scene.wires().find((candidate) => candidate.key === key);
      picked = wire ? { wire } : undefined;
    }
    scene.select(picked);
    proposal = undefined;
    refresh();
  }

  function select(selection: Selection | undefined, reveal: boolean) {
    picked = selection;
    if (reveal) {
      scene.select(selection);
      if (selection && "node" in selection) renderer.send("reveal_node");
    }
    publishSelection();
    refresh();
  }

  function publishSelection() {
    actions.selected(picked && "node" in picked ? picked.node : undefined);
  }

  function commit(document: WorkflowDocument, message?: string) {
    if (document === log.value.document) return;
    log.commit(document);
    actions.changed(serialize(log.value));
    sync();
    publishSelection();
    if (message) status.textContent = message;
  }

  function announceGraph() {
    const draft = log.value;
    const edges = [...draft.graph.outgoing.values()].reduce((sum, group) => sum + group.length, 0);
    status.textContent = t("wf.editor.stats", { nodes: draft.cards.size, edges });
  }

  function center(): Point {
    const x = canvas.clientWidth / 2;
    const y = canvas.clientHeight / 2;
    return { x: renderer.get("canvas_x", x, y), y: renderer.get("canvas_y", x, y) };
  }

  function addAt(point: Point) {
    if (editingLocked() || signal.aborted) return;
    pickWorkflowNode(actions.plugin, (choice) => act(() => {
      const { document, id } = addNode(log.value, choice, point);
      picked = { node: id };
      commit(document);
      announceGraph();
    }));
  }

  function removeSelection(selection: Selection) {
    const draft = log.value;
    let document;
    if ("node" in selection) document = deleteNode(draft, selection.node);
    else if (selection.wire.data) document = disconnectData(draft, selection.wire.data);
    else if (selection.wire.flow) document = disconnectFlow(draft, selection.wire.flow);
    else {
      const { source, target } = selection.wire;
      if (!source.parameter) return;
      document = unbindNumber(draft, source.node, source.parameter, target.node, parse, stringify);
    }
    picked = undefined;
    commit(document, t("wf.editor.removed"));
  }

  function display(id: string) {
    return log.value.cards.get(id)?.node.label ?? id;
  }

  function wireRemovalTitle(wire: Wire) {
    const source = display(wire.source.node);
    const target = display(wire.target.node);
    return wire.data
      ? t("wf.editor.deleteDataLink", { source: `${source} · ${wire.source.label}`, target: `${target} · ${wire.target.label}` })
      : t("wf.editor.unbindNumber", { source, target });
  }

  function removeEdge(edge: WorkflowEdge) {
    commit(disconnectFlow(log.value, edge), t("wf.editor.removed"));
  }

  function showMenu(event: MouseEvent, x: number, y: number) {
    if (signal.aborted) return;
    const selection = scene.hovered();
    const menu = new Menu();
    if (selection && "node" in selection) {
      const id = selection.node;
      const node = log.value.cards.get(id)?.node;
      if (node?.type === "event") {
        menu.addItem((item) => item.setTitle(t("wf.editor.run")).setIcon("play").setDisabled(busy).onClick(() => offerRun(node.id)));
      }
      menu.addItem((item) => item.setTitle(t("wf.editor.edit")).setIcon("pencil").onClick(() => {
        select(selection, true);
        actions.edit(id);
      }));
      const edges = [...log.value.graph.outgoing.values()].flat();
      const outgoing = edges.filter((edge) => edge.from === id);
      const incoming = edges.filter((edge) => edge.to === id);
      const numbers = scene.wires().filter((wire) => (wire.source.parameter || wire.data)
        && (wire.source.node === id || wire.target.node === id));
      if (outgoing.length || incoming.length || numbers.length) menu.addSeparator();
      for (const edge of outgoing) {
        const port = edge.port === "next" ? t("wf.editor.output")
          : edge.port === "true" ? t("wf.editor.yes") : t("wf.editor.no");
        menu.addItem((item) => item
          .setTitle(t("wf.editor.disconnectOut", { port, target: display(edge.to) }))
          .setIcon("unlink").setDisabled(busy).onClick(() => { act(() => removeEdge(edge)); }));
      }
      for (const edge of incoming) {
        menu.addItem((item) => item
          .setTitle(t("wf.editor.disconnectIn", { source: display(edge.from) }))
          .setIcon("unlink").setDisabled(busy).onClick(() => { act(() => removeEdge(edge)); }));
      }
      for (const wire of numbers) {
        menu.addItem((item) => item
          .setTitle(wireRemovalTitle(wire))
          .setIcon("unlink").setDisabled(busy).onClick(() => { act(() => removeSelection({ wire })); }));
      }
      menu.addSeparator();
      menu.addItem((item) => item.setTitle(t("wf.editor.deleteNode")).setIcon("trash-2").setDisabled(busy)
        .onClick(() => { act(() => removeSelection(selection)); }));
    }
    if (selection && "wire" in selection) {
      const wire = selection.wire;
      if (wire.flow && !wire.data) {
        menu.addItem((item) => item
          .setTitle(wire.list ? t("wf.editor.deleteFlowLink") : t("wf.editor.deleteLink"))
          .setIcon("unlink").setDisabled(busy).onClick(() => { act(() => removeSelection(selection)); }));
      } else if (wire.source.parameter || wire.data) {
        menu.addItem((item) => item
          .setTitle(wireRemovalTitle(wire))
          .setIcon("unlink").setDisabled(busy).onClick(() => { act(() => removeSelection(selection)); }));
      }
    }
    menu.addItem((item) => item.setTitle(t("wf.cmdAddNode")).setIcon("git-fork").setDisabled(busy).onClick(() => addAt({ x, y })));
    menu.addSeparator();
    menu.addItem((item) => item.setTitle(t("wf.editor.undo")).setIcon("undo-2").setDisabled(undo.disabled).onClick(() => restore(false)));
    menu.addItem((item) => item.setTitle(t("wf.editor.redo")).setIcon("redo-2").setDisabled(redo.disabled).onClick(() => restore(true)));
    menu.addItem((item) => item.setTitle(t("wf.editor.fit")).setIcon("scan").onClick(() => renderer.send("fit")));
    menu.showAtMouseEvent(event);
  }

  function restore(forward: boolean) {
    act(() => {
      if (!(forward ? log.canRedo : log.canUndo)) return;
      if (forward) log.redo();
      else log.undo();
      actions.changed(serialize(log.value));
      sync();
      publishSelection();
      announceGraph();
    });
  }

  function propose(from: number, to: number) {
    const draft = log.value;
    if (editingLocked() || signal.aborted) return undefined;
    if (proposal?.draft === draft && proposal.from === from && proposal.to === to) return proposal.document;
    proposal = { draft, from, to };
    act(() => {
      const document = connectionDocument(from, to);
      inspect(document, parse);
      proposal = { draft, from, to, document };
    });
    return proposal.document;
  }

  function connectionDocument(from: number, to: number) {
    const first = scene.pins().get(from);
    const second = scene.pins().get(to);
    const source = first?.direction === "output" ? first : second;
    const target = first?.direction === "input" ? first : second;
    if (!source || !target || source.direction !== "output" || target.direction !== "input") {
      throw new Error(t("wf.editor.mismatch"));
    }
    const mismatch = () => new Error(describePinMismatch({
      sourceNode: source.node,
      targetNode: target.node,
      source: source.spec,
      target: target.spec,
      sourceLabel: source.label,
      targetLabel: target.label,
    }));
    if (source.spec === "exec" || target.spec === "exec") {
      if (source.spec !== target.spec) throw mismatch();
      if (source.port) return connectFlow(log.value, source.node, source.port, target.node);
      throw new Error(t("wf.editor.followFlow"));
    }
    if (!canConnectPins(source.spec, target.spec)) throw mismatch();
    // Parámetro numérico del evento → umbral del `if`: se guarda como `{{inputs.x}}` (compatibilidad).
    if (source.parameter && target.key === "threshold") {
      return bindNumber(log.value, source.node, source.parameter, target.node, parse, stringify);
    }
    if (source.parameter) throw new Error(t("wf.editor.followFlow"));
    return connectData(log.value, source, target);
  }

  function connectPins(from: number, to: number) {
    const document = propose(from, to);
    if (document) act(() => commit(document, t("wf.editor.connected")));
  }

  function offerRun(id: string) {
    if (editingLocked() || signal.aborted) return;
    const event = log.value.cards.get(id)?.node;
    if (event?.type !== "event") return;
    if (event.inputs && Object.keys(event.inputs).length) {
      new WorkflowParamsModal(actions.plugin.app, {
        title: event.label ?? t("wf.editor.event"),
        action: t("wf.editor.run"),
        inputs: event.inputs,
        submit: (params) => { void execute(id, params); },
      }).open();
    } else void execute(id);
  }

  async function execute(id: string, params?: WorkflowInputs) {
    if (editingLocked() || signal.aborted) return;
    const runOnce = async (confirmWrite: boolean): Promise<void> => {
      busy = true;
      status.textContent = t("detail.running");
      scene.reset();
      let timeline = 0;
      const apply = (snapshot: WorkflowSnapshot): void => {
        if (signal.aborted) return;
        for (let index = timeline; index < snapshot.timeline.length; index++) {
          const step = snapshot.timeline[index];
          if ("edge" in step) {
            scene.linkState(step.edge, 1);
            window.setTimeout(() => {
              if (!signal.aborted) scene.linkState(step.edge, 0);
            }, 165);
          } else {
            const recorded = snapshot.nodes.get(step.node);
            const empty = step.state === "done" && recorded?.status === "done" && recorded.count === 0;
            const state = step.state === "running" ? 1
              : step.state === "done" ? empty ? 4 : 2
                : step.state === "error" ? 3 : 0;
            const label = state === 1 ? t("detail.running")
              : state === 2 ? t("wf.state.done")
                : state === 3 ? t("common.error")
                  : state === 4 ? t("wf.state.empty") : t("wf.state.skipped");
            scene.nodeState(step.node, state, label);
          }
        }
        timeline = snapshot.timeline.length;
      };
      refresh();
      try {
        const snapshot = await actions.run(id, params, apply, confirmWrite);
        signal.throwIfAborted();
        apply(snapshot);
        status.textContent = snapshot.status === "done"
          ? t("wf.details.lastDone")
          : t("wf.details.errorPrefix", { message: snapshot.message ?? "" });
      } catch (error) {
        if (!signal.aborted) status.textContent = errorMessage(error);
      } finally {
        busy = false;
        if (!signal.aborted) {
          refresh();
          publishSelection();
        }
      }
    };
    if (await actions.plugin.workflows.needsWriteConfirm(actions.path)) {
      new ConfirmMessageModal(
        actions.plugin.app,
        t("wf.writeConfirmTitle"),
        t("wf.writeConfirmBody"),
        t("wf.editor.run"),
        () => { void runOnce(true); },
        true,
      ).open();
      return;
    }
    await runOnce(false);
  }

  return {
    chooseNode: () => addAt(center()),
    selectNode(id: string) {
      if (!log.value.cards.has(id)) return false;
      select({ node: id }, true);
      return true;
    },
    /** «Volver al workflow» del panel Details (P249): deja el grafo sin selección. */
    clearSelection() { select(undefined, true); },
    /** Id del workflow en todos los eventos, con un solo paso de deshacer (P250). */
    setWorkflowId(workflow: string | undefined) {
      ensureEditable();
      commit(workflowIdDocument(log.value, workflow, parse, stringify), t("wf.editor.updated"));
    },
    /** Variables del workflow (P257) desde el panel Details, con un solo paso de deshacer. */
    setVariables(variables: Record<string, unknown>) {
      ensureEditable();
      const document = withWorkflowVariables(log.value.document, variables);
      inspect(document, parse);
      commit(document, t("wf.editor.updated"));
    },
    /** Suscripciones del workflow (P266) desde el panel Details, con un solo paso de deshacer. */
    setSubscriptions(subscriptions: readonly unknown[]) {
      ensureEditable();
      const document = withWorkflowSubscriptions(log.value.document, subscriptions);
      inspect(document, parse);
      commit(document, t("wf.editor.updated"));
    },
    /** «Ejecutar» del panel Details (P249): pide entradas si el evento las declara. */
    runEvent(id: string) { offerRun(id); },
    detailsState: () => ({ draft: log.value, selection: picked, pins: scene.pins(), wires: scene.wires(), busy: editingLocked() }),
    editNode(id: string, expected: string, change: string | Record<string, unknown>) {
      ensureEditable();
      if (log.value.cards.get(id)?.settings !== expected) throw new Error(t("wf.details.staleDraft"));
      const document = typeof change === "string"
        ? editNode(log.value, id, change, parse)
        : patchNode(log.value, id, change, parse, stringify);
      commit(document, t("wf.editor.updated"));
    },
    connect(from: number, to: number) {
      ensureEditable();
      commit(connectionDocument(from, to), t("wf.editor.connected"));
    },
    disconnect(edge: WorkflowEdge) { ensureEditable(); removeEdge(edge); },
    remove(selection: Selection) { ensureEditable(); removeSelection(selection); },
  };
}

export type WorkflowSurface = Awaited<ReturnType<typeof mountWorkflowSurface>>;
export type WorkflowDetailsSession = Pick<
  WorkflowSurface,
  "detailsState" | "editNode" | "connect" | "disconnect" | "remove" | "clearSelection" | "runEvent"
  | "setWorkflowId" | "setVariables" | "setSubscriptions"
>;
