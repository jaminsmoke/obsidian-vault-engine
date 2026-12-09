import example from "../../../src/modules/workspaces/fixtures/workflows/repositorios-sin-actividad.workflow";
import { controls } from "./controls";
import { addNode, bindNumber, connectFlow, deleteNode, disconnectFlow, editNode, inspect, move, read, serialize, unbindNumber, workflowPath,
  type Draft, type Parse, type Serialize } from "./document";
import { catalog, nodeTypes } from "./catalog";
import { history } from "./history";
import { createRenderer } from "./native";
import { createScene, type Selection } from "./scene";
import { createInspector } from "./inspector";
import { play } from "./execution";

export type Storage = {
  parse: Parse;
  stringify: Serialize;
  files: () => string[];
  load: (path: string) => Promise<string>;
  save: (path: string, content: string, expected?: string) => Promise<void>;
};

let viewCounter = 0;
export async function showEditor(host: HTMLElement, storage: Storage, signal: AbortSignal, initial?: string | null) {
  const doc = host.ownerDocument;
  const ui = controls(doc);
  const lab = ui.element("section");
  lab.className = "p103-wasm";
  const title = ui.element("h2", "Editor de workflows");
  const files = ui.element("select");
  const path = ui.element("input");
  path.type = "text";
  path.placeholder = "Mi workflow.workflow";
  const kind = ui.element("select");
  ui.options(kind, nodeTypes.map((key) => [key, catalog[key].label]));
  const events = ui.element("select");
  const status = ui.element("p", "Cargando editor C++/WASM…");
  status.setAttribute("role", "status");
  const announce = (message: string) => { status.textContent = message; };
  const canvas = ui.element("canvas");
  canvas.id = "p103-wasm-canvas-" + ++viewCounter;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Grafo del workflow. Arrastra nodos o pines. Navega con el botón derecho y haz zoom con la rueda.");

  let activePath: string | undefined;
  let disk: string | undefined;
  let log = history(initial === null ? inspect({ nodes: [], edges: [] }, storage.parse) : read(example, storage.parse), storage.parse);
  let clean = serialize(log.value);
  let selection: Selection | undefined;
  let busy = false;
  let proposal: { draft: Draft; from: number; to: number; document?: Draft["document"] } | undefined;

  const fresh = ui.button("Nuevo", () => { void open(); });
  const exampleButton = ui.button("Abrir ejemplo", () => { void open(undefined, true); });
  const openButton = ui.button("Abrir", () => { if (files.value) void open(files.value); });
  const save = ui.button("Guardar", () => { void persist(); });
  const add = ui.button("Añadir nodo", () => act(() => {
    const cards = [...log.value.cards.values()];
    const last = cards.at(-1)?.position;
    const point = last ? { x: last.x + 267, y: last.y } : { x: 0, y: 0 };
    const types = nodeTypes.find((key) => key === kind.value);
    if (!types) return;
    if (!inspector.applyPending()) return;
    log.commit(addNode(log.value, types, point, storage.stringify));
    const key = [...log.value.cards.keys()].at(-1);
    selection = key ? { node: key } : undefined;
    sync(true);
    announce("Nodo añadido · " + catalog[types].label);
  }));
  const undo = ui.button("Deshacer", () => restore(false));
  const redo = ui.button("Rehacer", () => restore(true));
  const fit = ui.button("Encuadrar", () => renderer.send("fit"));
  const run = ui.button("Simular ejecución", () => { void execute(); });
  const inspector = createInspector(doc, {
    select: (key) => select(key ? { node: key } : undefined),
    apply: (key, source) => act(() => {
      log.commit(editNode(log.value, key, source, storage.parse));
      sync();
      announce("Configuración aplicada");
    }),
    connect: commitConnection,
    remove: () => act(() => {
      if (!selection || !inspector.applyPending()) return;
      if ("node" in selection) {
        log.commit(deleteNode(log.value, selection.node));
      } else if (selection.wire.flow) {
        log.commit(disconnectFlow(log.value, selection.wire.flow));
      } else {
        const { source, target } = selection.wire;
        if (!source.parameter) return;
        log.commit(unbindNumber(log.value, source.node, source.parameter, target.node, storage.parse, storage.stringify));
      }
      selection = undefined;
      sync();
      announce("Selección eliminada");
    }),
  });
  const result = ui.element("pre");
  const output = ui.element("section");
  output.className = "p103-result";
  output.hidden = true;
  output.append(ui.element("h3", "Resultado de ejecución"), result);
  inspector.panel.prepend(output);
  const bar = ui.element("div");
  bar.className = "p103-wasm-toolbar";
  bar.append(fresh, exampleButton, ui.field("Workflows", files), openButton, ui.field("Nombre de archivo", path), save);
  const tools = ui.element("div");
  tools.className = "p103-wasm-toolbar";
  tools.append(ui.field("Tipo de nodo", kind), add, undo, redo, fit, ui.field("Evento", events), run);
  const body = ui.element("div");
  body.className = "p103-wasm-body";
  body.append(canvas, inspector.panel);
  lab.append(title, bar, tools, status, body);
  host.replaceChildren(lab);
  for (const control of [fresh, exampleButton, files, openButton, path, save, kind, add, undo, redo, fit, events, run]) {
    control.disabled = true;
  }

  if (typeof initial === "string") {
    disk = await storage.load(initial);
    log = history(read(disk, storage.parse), storage.parse);
    clean = serialize(log.value);
    activePath = initial;
    path.value = initial;
  } else if (initial !== null) {
    path.value = "Repositorios sin actividad.workflow";
  }

  const renderer = await createRenderer(canvas, signal, {
    validate: (from, to) => Boolean(propose(from, to)),
    submit: commitConnection,
    settled: () => {
      if (busy) return;
      const next = scene.selection();
      act(() => {
        log.commit(move(log.value, scene.positions()));
        select(next);
      });
    },
  });
  const scene = createScene(renderer);
  sync(true);
  announceGraph();

  canvas.addEventListener("keydown", (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.key.toLowerCase() !== "z") return;
    event.preventDefault();
    restore(event.shiftKey);
  }, { signal });

  function select(next?: Selection) {
    if (inspector.pending()) { scene.select(selection); return; }
    selection = next;
    refresh();
  }

  function act(action: () => void) {
    if (busy) return false;
    try {
      action();
      return true;
    } catch (error) {
      announce(error instanceof Error ? error.message : String(error));
      return false;
    }
  }

  function refresh() {
    const draft = log.value;
    title.textContent = "Editor de workflows" + (serialize(draft) === clean ? "" : " •");
    ui.options(files, storage.files().map((file) => [file, file]), "Selecciona un archivo");
    ui.options(events, [...draft.cards].flatMap(([id, card]) =>
      card.node.type === "event" ? [[id, card.node.label ?? id] as [string, string]] : []));
    for (const control of [fresh, exampleButton, files, path, save, kind, add, fit, events]) control.disabled = busy;
    openButton.disabled = busy || !files.value;
    undo.disabled = busy || !log.canUndo;
    redo.disabled = busy || !log.canRedo;
    run.disabled = busy || !events.value;
    canvas.inert = busy;
    inspector.render(draft, selection, scene.pins(), busy);
  }
  files.onchange = () => { openButton.disabled = busy || !files.value; };
  events.onchange = () => { run.disabled = busy || !events.value; };

  function sync(fitGraph = false) {
    const draft = log.value;
    if (selection && "node" in selection && !draft.cards.has(selection.node)) selection = undefined;
    scene.sync(draft);
    scene.select(selection);
    proposal = undefined;
    if (fitGraph) renderer.send("fit");
    refresh();
  }

  function announceGraph() {
    const draft = log.value;
    const links = [...draft.graph.outgoing.values()].reduce((sum, edges) => sum + edges.length, 0);
    announce(draft.cards.size + " nodos · " + links + " conexiones de ejecución");
  }

  function propose(from: number, to: number) {
    const draft = log.value;
    if (busy || inspector.pending()) return undefined;
    if (proposal?.draft === draft && proposal.from === from && proposal.to === to) return proposal.document;
    proposal = { draft, from, to };
    act(() => {
      const first = scene.pins().get(from);
      const second = scene.pins().get(to);
      const source = first?.direction === "output" ? first : second;
      const target = first?.direction === "input" ? first : second;
      if (!source || !target || source.direction !== "output" || target.direction !== "input" || source.kind !== target.kind) {
        throw new Error("Conecta una salida con una entrada del mismo tipo.");
      }
      const document = source.kind === 0 && source.port
        ? connectFlow(draft, source.node, source.port, target.node)
        : source.kind === 2 && source.parameter
          ? bindNumber(draft, source.node, source.parameter, target.node, storage.parse, storage.stringify)
          : undefined;
      if (!document) throw new Error("Este enlace de datos sigue su conexión de ejecución.");
      inspect(document, storage.parse);
      proposal = { draft, from, to, document };
    });
    return proposal.document;
  }

  function commitConnection(from: number, to: number) {
    const document = propose(from, to);
    if (!document) return;
    act(() => { log.commit(document); sync(); announce("Conexión creada"); });
  }

  function restore(forward: boolean) {
    act(() => {
      if (inspector.pending() || !(forward ? log.canRedo : log.canUndo)) return;
      if (forward) log.redo();
      else log.undo();
      selection = undefined;
      sync();
      announceGraph();
    });
  }

  async function open(file?: string, demo = false) {
    if (busy) return;
    const dirty = serialize(log.value) !== clean || inspector.pending();
    if (dirty && !doc.defaultView?.confirm("¿Abrir otro workflow y descartar los cambios sin guardar?")) return;
    busy = true;
    refresh();
    try {
      const text = file ? await storage.load(file) : undefined;
      const draft = text !== undefined ? read(text, storage.parse) : demo
        ? read(example, storage.parse) : inspect({ nodes: [], edges: [] }, storage.parse);
      log = history(draft, storage.parse);
      clean = serialize(draft);
      disk = text;
      activePath = file;
      path.value = file ?? (demo ? "Repositorios sin actividad.workflow" : "");
      selection = undefined;
      output.hidden = true;
      sync(true);
      announceGraph();
    } catch (error) {
      announce(String(error));
    } finally { busy = false; refresh(); }
  }

  async function persist() {
    if (busy || !inspector.applyPending()) return;
    busy = true;
    refresh();
    try {
      const file = workflowPath(path.value);
      log.commit(move(log.value, scene.positions()));
      const content = serialize(log.value);
      await storage.save(file, content, file === activePath ? disk : undefined);
      clean = disk = content;
      activePath = file;
      path.value = file;
      sync();
      announce("Guardado · " + file);
    } catch (error) {
      announce(String(error));
    } finally { busy = false; refresh(); }
  }

  async function execute() {
    if (busy || !inspector.applyPending() || !events.value) return;
    busy = true;
    const event = events.value;
    output.hidden = true;
    refresh();
    try {
      const outputs = await play(log.value, event, scene, announce, signal);
      result.textContent = JSON.stringify(outputs, null, 2);
      output.hidden = false;
      inspector.panel.scrollTop = 0;
      announce("Simulación completada");
    } catch (error) {
      if (!signal.aborted) announce(String(error));
    } finally { busy = false; if (!signal.aborted) refresh(); }
  }

}
