import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { Draft } from "../editor/scene/document";
import type { WorkflowDetailsSession } from "../editor/surface";
import { nodeLibrary } from "../nodes/library";
import { renderGraphControls } from "./graph-controls";
import { textControl } from "./ui/controls";
import { el } from "./ui/dom";
import { applyDetailFilter, detailFilter } from "./ui/filter";
import { detailRow } from "./ui/row";
import { detailSection } from "./ui/section";
import type { SectionMemory } from "./ui/state";
import { eventNeedsWorkflow, eventsOf, eventTrigger, outputsOf, sharedWorkflowId } from "./workflow-summary";

export type WorkflowViewOptions = {
  path: string;
  draft: Draft;
  live?: WorkflowDetailsSession;
  memory: SectionMemory;
  filter: { query: string };
  /** Elige el nodo en el grafo y pasa a su vista. */
  onSelect: (id: string) => void;
  /** Valida y guarda el id en todos los eventos; lanza con el mensaje. */
  setWorkflowId: (workflow: string) => Promise<void>;
};

export type WorkflowView = {
  status: HTMLElement;
  rows: Map<string, { button: HTMLButtonElement; status: HTMLElement }>;
  /** Resultados de la última ejecución completa. */
  results: HTMLElement;
  connections?: { setRunning(running: boolean): void };
  setLocked(locked: boolean): void;
};

/**
 * Vista de workflow sin nodo elegido (P250): General (archivo e id del
 * workflow), Eventos, Salidas, Nodos, Última ejecución y Conexiones.
 */
export function renderWorkflowView(parent: HTMLElement, options: WorkflowViewOptions): WorkflowView {
  const { path, draft, memory } = options;
  const { graph } = draft;
  const root = el(parent, "div", { cls: "ve-details-workflow-view" });
  const header = el(root, "div", { cls: "ve-details-node-header" });
  const title = el(header, "div", { cls: "ve-details-node-title" });
  el(title, "span", { cls: "ve-details-node-icon", attr: { "aria-hidden": "true" } });
  el(title, "span", { cls: "ve-details-node-type", text: path.split("/").pop() ?? path });
  const filterInput = detailFilter(root, () => body);
  const body = el(root, "div", { cls: "ve-details-node-body" });

  // General
  const general = detailSection(body, { key: "workflow:general", title: t("wf.details.section.general"), memory });
  detailRow(general.body, { key: "file", label: t("wf.details.file") }).value.textContent = path.split("/").pop() ?? path;
  const location = detailRow(general.body, { key: "path", label: t("wf.details.location") });
  el(location.value, "span", { cls: "ve-details-note", text: path });
  const events = eventsOf(graph);
  const shared = sharedWorkflowId(graph);
  const mixed = new Set(events.map((node) => node.workflow).filter(Boolean)).size > 1;
  const idRow = detailRow(general.body, { key: "workflow", help: t("wf.details.workflowIdHelp") });
  const idControl = textControl(idRow.value, {
    value: shared ?? "", placeholder: t("wf.details.workflowIdPlaceholder"),
    onCommit: () => {
      idRow.setError();
      void options.setWorkflowId(idControl.get()).catch((error: unknown) => idRow.setError(errorMessage(error)));
    },
  });
  if (!events.length) idControl.setDisabled(true);
  if (mixed) el(general.body, "p", { cls: "ve-details-hint mod-warning", text: t("wf.details.workflowIdMixed") });
  if (!events.length) el(general.body, "p", { cls: "ve-details-hint", text: t("wf.details.noEvents") });

  // Eventos
  const eventSection = detailSection(body, {
    key: "workflow:events", title: t("wf.details.section.events"), count: events.length, memory,
  });
  const jump = (cell: HTMLElement, id: string, text: string) => {
    const button = el(cell, "button", { cls: "ve-details-jump", text, attr: { type: "button" } });
    button.addEventListener("click", () => options.onSelect(id));
    return button;
  };
  for (const node of events) {
    const row = detailRow(eventSection.body, { key: `event:${node.id}`, label: node.label ?? node.id });
    jump(row.value, node.id, eventTrigger(node));
    if (eventNeedsWorkflow(node)) row.setError(t("wf.event.needsWorkflow"));
  }

  // Salidas
  const outputs = outputsOf(graph);
  const outputSection = detailSection(body, {
    key: "workflow:outputs", title: t("wf.details.section.outputs"), count: outputs.length, memory,
  });
  for (const node of outputs) {
    const row = detailRow(outputSection.body, { key: `return:${node.id}`, label: node.name });
    const columns = Object.keys(node.base ?? {});
    jump(row.value, node.id, [node.label ?? node.id, columns.length ? columns.join(", ") : ""].filter(Boolean).join(" · "));
  }
  if (!outputs.length) el(outputSection.body, "p", { cls: "ve-details-hint", text: t("wf.details.contractNoOutputs") });

  // Nodos
  const nodes = detailSection(body, {
    key: "workflow:nodes", title: t("wf.details.section.nodes"), count: graph.nodes.size, open: false, memory,
  });
  const rows: WorkflowView["rows"] = new Map();
  for (const [id, node] of graph.nodes) {
    const name = node.label ?? nodeLibrary[node.type].title;
    const row = detailRow(nodes.body, { key: `node:${id}`, label: name, help: `${nodeLibrary[node.type].title} · ${id}` });
    row.root.classList.add("ve-details-node-row");
    const button = jump(row.value, id, nodeLibrary[node.type].title);
    rows.set(id, { button, status: el(row.value, "span", { cls: "ve-details-node-state" }) });
  }

  // Última ejecución
  const run = detailSection(body, { key: "workflow:last-run", title: t("wf.details.lastRun"), memory });
  const status = el(run.body, "div", { cls: "ve-workflow-status", attr: { role: "status" } });
  const results = el(run.body, "div", { cls: "ve-workflow-editor-result" });

  // Conexiones: enlace elegido en el grafo y, plegado, «Conectar por nombre»
  let connections: WorkflowView["connections"];
  if (options.live) {
    const links = detailSection(body, { key: "workflow:connections", title: t("wf.editor.connections"), memory });
    connections = renderGraphControls(links.body, options.live, options.live.detailsState());
  }

  filterInput.value = options.filter.query;
  filterInput.addEventListener("input", () => { options.filter.query = filterInput.value; });
  if (options.filter.query) applyDetailFilter(body, options.filter.query);

  return {
    status, rows, results, connections,
    setLocked: (locked) => { idControl.setDisabled(locked || !events.length); },
  };
}
