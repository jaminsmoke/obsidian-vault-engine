import { Menu, parseYaml, stringifyYaml } from "obsidian";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type ComposioToolsPlugin from "../../../../main";
import type { WorkflowDocument } from "../document/format";
import type { WorkflowEdge } from "../document/graph";
import type { WorkflowSnapshot } from "../engine/controller";
import type { WorkflowInputs } from "../engine/inputs";
import type { EventNode } from "../nodes/types";
import { renderNodeForm } from "../ui/inspector/forms/node";
import { pickWorkflowNode } from "../ui/node-picker";
import { WorkflowParamsModal } from "../ui/params-modal";
import { controls } from "./controls";
import { addNode, bindNumber, connectFlow, deleteNode, disconnectFlow, editNode, inspect, move, patchNode,
  read, serialize, unbindNumber, type Draft, type Point } from "./document";
import { eventRunOptions } from "./events";
import { history } from "./history";
import { createInspector } from "./inspector";
import { createRenderer } from "./native";
import { createScene, type Selection } from "./scene";
import { paintResults } from "./runs";

type Host = {
  plugin: ComposioToolsPlugin;
  path: string;
  source: string;
  changed: (source: string) => void;
  selected: (node?: string) => void;
  run: (
    event: string,
    params?: WorkflowInputs,
    progress?: (snapshot: WorkflowSnapshot) => void,
  ) => Promise<WorkflowSnapshot>;
};

let canvasId = 0;
const parse = (source: string): unknown => parseYaml(source);
const stringify = (config: Record<string, unknown>) => stringifyYaml(config);

export async function mountWorkflowSurface(host: HTMLElement, actions: Host, signal: AbortSignal) {
  const ui = controls(host.ownerDocument);
  const root = ui.element("section");
  root.className = "composio-workflow-editor";
  const bar = ui.element("div");
  bar.className = "composio-workflow-editor-toolbar";
  const stage = ui.element("div");
  stage.className = "composio-workflow-editor-body";
  const canvas = ui.element("canvas");
  canvas.id = "composio-workflow-editor-canvas-" + ++canvasId;
  canvas.tabIndex = 0;
  canvas.ariaLabel = t("wf.editor.canvas");
  const status = ui.element("p", t("wf.editor.loading"));
  status.setAttribute("role", "status");
  const result = ui.element("section");
  result.className = "composio-workflow-editor-result";
  result.hidden = true;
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
  let details = false;
  let proposal: { draft: Draft; from: number; to: number; document?: WorkflowDocument } | undefined;

  const inspector = createInspector(host.ownerDocument, {
    select: (id) => select(id ? { node: id } : undefined, true),
    apply: (node, source) => act(() => commit(editNode(log.value, node, source, parse), t("wf.editor.updated"))),
    connect: connectPins,
    disconnect: removeEdge,
    form: (parent, node) => {
      const start = [...log.value.graph.nodes.values()].find((item): item is EventNode => item.type === "event");
      return renderNodeForm(parent, node, {
        plugin: actions.plugin,
        path: actions.path,
        start,
        save: async (patch, notice) => {
          commit(patchNode(log.value, node.id, patch, parse, stringify), notice ?? t("wf.editor.updated"));
        },
      });
    },
    remove: () => { if (picked) removeSelection(picked); },
  });
  inspector.panel.prepend(result);
  stage.append(canvas, inspector.panel);
  root.append(bar, status, stage);
  host.replaceChildren(root);
  for (const control of [add, undo, redo, fit, events, run]) control.disabled = true;

  const renderer = await createRenderer(canvas, signal, {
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
    if (busy || signal.aborted) return false;
    try {
      action();
      return true;
    } catch (error) {
      status.textContent = errorMessage(error);
      return false;
    }
  }

  function refresh() {
    const draft = log.value;
    inspector.panel.hidden = !details && result.hidden;
    ui.options(events, eventRunOptions([...draft.graph.nodes.values()].filter((node) => node.type === "event")));
    showEventLabel();
    for (const control of [add, fit, events]) control.disabled = busy;
    undo.disabled = busy || !log.canUndo;
    redo.disabled = busy || !log.canRedo;
    run.disabled = busy || !events.value;
    canvas.inert = busy;
    inspector.render(draft, picked, scene.pins(), busy);
  }

  function showEventLabel() {
    events.title = events.selectedOptions[0]?.textContent ?? "";
  }

  function sync() {
    if (picked && "node" in picked && !log.value.cards.has(picked.node)) picked = undefined;
    scene.sync(log.value);
    scene.select(picked);
    proposal = undefined;
    refresh();
  }

  function select(selection: Selection | undefined, reveal: boolean) {
    if (inspector.pending()) { scene.select(picked); return; }
    picked = selection;
    if (reveal) {
      details = Boolean(selection);
      scene.select(selection);
      if (selection && "node" in selection) renderer.send("reveal_node");
    }
    actions.selected(selection && "node" in selection ? selection.node : undefined);
    refresh();
  }

  function commit(document: WorkflowDocument, message?: string) {
    if (document === log.value.document) return;
    log.commit(document);
    actions.changed(serialize(log.value));
    sync();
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
    if (busy || signal.aborted || !inspector.applyPending()) return;
    pickWorkflowNode(actions.plugin, (choice) => act(() => {
      const { document, id } = addNode(log.value, choice, point);
      picked = { node: id };
      commit(document);
      select(picked, false);
      announceGraph();
    }));
  }

  function removeSelection(selection: Selection) {
    act(() => {
      if (!inspector.applyPending()) return;
      const draft = log.value;
      let document;
      if ("node" in selection) document = deleteNode(draft, selection.node);
      else if (selection.wire.flow) document = disconnectFlow(draft, selection.wire.flow);
      else {
        const { source, target } = selection.wire;
        if (!source.parameter) return;
        document = unbindNumber(draft, source.node, source.parameter, target.node, parse, stringify);
      }
      picked = undefined;
      commit(document, t("wf.editor.removed"));
      actions.selected();
    });
  }

  function display(id: string) {
    return log.value.cards.get(id)?.node.label ?? id;
  }

  function removeEdge(edge: WorkflowEdge) {
    act(() => {
      if (!inspector.applyPending()) return;
      commit(disconnectFlow(log.value, edge), t("wf.editor.removed"));
      picked = undefined;
      actions.selected();
    });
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
      menu.addItem((item) => item.setTitle(t("wf.editor.edit")).setIcon("pencil").setDisabled(busy).onClick(() => select(selection, true)));
      const edges = [...log.value.graph.outgoing.values()].flat();
      const outgoing = edges.filter((edge) => edge.from === id);
      const incoming = edges.filter((edge) => edge.to === id);
      const numbers = scene.wires().filter((wire) => wire.source.parameter
        && (wire.source.node === id || wire.target.node === id));
      if (outgoing.length || incoming.length || numbers.length) menu.addSeparator();
      for (const edge of outgoing) {
        const port = edge.port === "next" ? t("wf.editor.output")
          : edge.port === "true" ? t("wf.editor.yes") : t("wf.editor.no");
        menu.addItem((item) => item
          .setTitle(t("wf.editor.disconnectOut", { port, target: display(edge.to) }))
          .setIcon("unlink").setDisabled(busy).onClick(() => removeEdge(edge)));
      }
      for (const edge of incoming) {
        menu.addItem((item) => item
          .setTitle(t("wf.editor.disconnectIn", { source: display(edge.from) }))
          .setIcon("unlink").setDisabled(busy).onClick(() => removeEdge(edge)));
      }
      for (const wire of numbers) {
        menu.addItem((item) => item
          .setTitle(t("wf.editor.unbindNumber", { source: display(wire.source.node), target: display(wire.target.node) }))
          .setIcon("unlink").setDisabled(busy).onClick(() => removeSelection({ wire })));
      }
      menu.addSeparator();
      menu.addItem((item) => item.setTitle(t("wf.editor.deleteNode")).setIcon("trash-2").setDisabled(busy).onClick(() => removeSelection(selection)));
    }
    if (selection && "wire" in selection) {
      const wire = selection.wire;
      if (wire.flow) {
        menu.addItem((item) => item
          .setTitle(wire.list ? t("wf.editor.deleteFlowLink") : t("wf.editor.deleteLink"))
          .setIcon("unlink").setDisabled(busy).onClick(() => removeSelection(selection)));
      } else if (wire.source.parameter) {
        menu.addItem((item) => item
          .setTitle(t("wf.editor.unbindNumber", { source: display(wire.source.node), target: display(wire.target.node) }))
          .setIcon("unlink").setDisabled(busy).onClick(() => removeSelection(selection)));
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
      if (inspector.pending() || !(forward ? log.canRedo : log.canUndo)) return;
      if (forward) log.redo();
      else log.undo();
      picked = undefined;
      actions.changed(serialize(log.value));
      actions.selected();
      sync();
      announceGraph();
    });
  }

  function propose(from: number, to: number) {
    const draft = log.value;
    if (busy || inspector.pending() || signal.aborted) return undefined;
    if (proposal?.draft === draft && proposal.from === from && proposal.to === to) return proposal.document;
    proposal = { draft, from, to };
    act(() => {
      const first = scene.pins().get(from);
      const second = scene.pins().get(to);
      const source = first?.direction === "output" ? first : second;
      const target = first?.direction === "input" ? first : second;
      if (!source || !target || source.direction !== "output" || target.direction !== "input" || source.kind !== target.kind) {
        throw new Error(t("wf.editor.mismatch"));
      }
      const document = source.kind === 0 && source.port
        ? connectFlow(draft, source.node, source.port, target.node)
        : source.kind === 2 && source.parameter
          ? bindNumber(draft, source.node, source.parameter, target.node, parse, stringify)
          : undefined;
      if (!document) throw new Error(t("wf.editor.followFlow"));
      inspect(document, parse);
      proposal = { draft, from, to, document };
    });
    return proposal.document;
  }

  function connectPins(from: number, to: number) {
    const document = propose(from, to);
    if (document) act(() => commit(document, t("wf.editor.connected")));
  }

  function offerRun(id: string) {
    if (busy || signal.aborted || !inspector.applyPending()) return;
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
    if (busy || signal.aborted) return;
    busy = true;
    result.hidden = true;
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
      const snapshot = await actions.run(id, params, apply);
      signal.throwIfAborted();
      apply(snapshot);
      paintResults(result, snapshot);
      status.textContent = snapshot.status === "done"
        ? t("wf.insp.lastDone")
        : t("wf.insp.errorPrefix", { message: snapshot.message ?? "" });
    } catch (error) {
      if (!signal.aborted) status.textContent = errorMessage(error);
    } finally { busy = false; if (!signal.aborted) refresh(); }
  }

  return {
    chooseNode: () => addAt(center()),
    selectNode(id: string) {
      if (!log.value.cards.has(id)) return false;
      select({ node: id }, true);
      return true;
    },
  };
}

export type WorkflowSurface = Awaited<ReturnType<typeof mountWorkflowSurface>>;
