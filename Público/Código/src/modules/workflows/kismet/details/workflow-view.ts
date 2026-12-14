import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { Draft } from "../editor/scene/document";
import type { WorkflowDetailsSession } from "../editor/surface";
import { nodeLibrary } from "../nodes/library";
import { renderGraphControls } from "./graph-controls";
import { renderSubscriptions } from "./subscriptions-view";
import { renderVariables } from "./variables-view";
import { textControl } from "./ui/controls";
import { el } from "./ui/dom";
import { applyDetailFilter, detailFilter } from "./ui/filter";
import { detailInfo, detailNote, detailRow } from "./ui/row";
import { detailSection } from "./ui/section";
import type { SectionMemory } from "./ui/state";
import { detailToolbar } from "./ui/toolbar";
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
  /** Guarda las variables del documento (P257); lanza con el mensaje. */
  setVariables: (variables: Record<string, unknown>) => Promise<void>;
  /** Guarda las suscripciones del documento (P266); lanza con el mensaje. */
  setSubscriptions: (subscriptions: unknown[]) => Promise<void>;
  /** Ejecuta el workflow desde ese evento (necesita el editor abierto). */
  onRun?: (event: string) => void;
  /** Hay resultado o error de la última ejecución: «Última ejecución» abierta. */
  hasRun?: boolean;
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
 * Vista de workflow sin nodo elegido (P254, orden canónico): banda (archivo,
 * Ejecutar workflow, filtro) → General → Variables → Eventos → Salidas → Nodos →
 * Última ejecución → Conectar por nombre. Todo en la rejilla `Nombre | Valor | ↩`.
 */
export function renderWorkflowView(parent: HTMLElement, options: WorkflowViewOptions): WorkflowView {
  const { path, draft, memory } = options;
  const { graph } = draft;
  const file = path.split("/").pop() ?? path;
  const events = eventsOf(graph);
  const runnable = events.find((node) => node.event === "manual") ?? events[0];
  const root = el(parent, "div", { cls: "ve-details-workflow-view" });
  const band = el(root, "div", { cls: "ve-details-band" });
  const title = el(band, "div", { cls: "ve-details-band-title" });
  el(title, "span", { cls: "ve-details-node-icon", attr: { "aria-hidden": "true" } });
  el(title, "span", { cls: "ve-details-band-name", text: file, attr: { title: path } });
  const toolbar = detailToolbar(band, [{
    id: "run", label: t("wf.details.runWorkflow"), glyph: "▶", primary: true,
    onClick: () => { if (runnable) options.onRun?.(runnable.id); },
  }]);
  const canRun = Boolean(options.live && options.onRun && runnable);
  toolbar.setDisabled("run", !canRun);
  const filterInput = detailFilter(band, () => body);
  const body = el(root, "div", { cls: "ve-details-node-body" });

  // 1. General
  const general = detailSection(body, { key: "workflow:general", title: t("wf.details.section.general"), memory });
  detailInfo(general.body, { key: "file", label: t("wf.details.file"), text: file });
  detailInfo(general.body, { key: "path", label: t("wf.details.location"), text: path });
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
  if (mixed) detailNote(general.body, t("wf.details.workflowIdMixed"), true);
  if (!events.length) detailNote(general.body, t("wf.details.noEvents"));

  // 2. Variables del workflow (P257): array `Nombre | Tipo | Predeterminado`.
  const variables = renderVariables(body, graph, memory, options.setVariables);

  // 2b. Suscripciones del workflow (P266): eventos del Vault y migración.
  renderSubscriptions(body, events, graph, memory, options.setSubscriptions);

  const jump = (cell: HTMLElement, id: string, text: string) => {
    const button = el(cell, "button", { cls: "ve-details-row-link", text, attr: { type: "button", title: text } });
    button.addEventListener("click", () => options.onSelect(id));
    return button;
  };

  // 2. Eventos: `Etiqueta | Subtipo · detalle`
  const eventSection = detailSection(body, {
    key: "workflow:events", title: t("wf.details.section.events"), count: events.length, memory,
  });
  for (const node of events) {
    const row = detailRow(eventSection.body, { key: `event:${node.id}`, label: node.label ?? node.id, help: node.id });
    jump(row.value, node.id, eventTrigger(node));
    if (eventNeedsWorkflow(node)) row.setError(t("wf.event.needsWorkflow"));
  }

  // 3. Salidas: `Nombre | Nodo`
  const outputs = outputsOf(graph);
  const outputSection = detailSection(body, {
    key: "workflow:outputs", title: t("wf.details.section.outputs"), count: outputs.length, open: outputs.length > 0, memory,
  });
  for (const node of outputs) {
    const row = detailRow(outputSection.body, { key: `return:${node.id}`, label: node.name });
    const columns = Object.keys(node.base ?? {});
    jump(row.value, node.id, [node.label ?? node.id, columns.length ? columns.join(", ") : ""].filter(Boolean).join(" · "));
  }
  if (!outputs.length) detailNote(outputSection.body, t("wf.details.contractNoOutputs"));

  // 4. Nodos (plegada): `Etiqueta | Estado`
  const nodes = detailSection(body, {
    key: "workflow:nodes", title: t("wf.details.section.nodes"), count: graph.nodes.size, open: false, memory,
  });
  const rows: WorkflowView["rows"] = new Map();
  for (const [id, node] of graph.nodes) {
    const name = node.label ?? nodeLibrary[node.type].title;
    const row = detailRow(nodes.body, { key: `node:${id}`, label: name, help: `${nodeLibrary[node.type].title} · ${id}` });
    row.root.classList.add("ve-details-node-row");
    const button = jump(row.value, id, "");
    const status = el(button, "span", { cls: "ve-details-node-state", text: nodeLibrary[node.type].title });
    rows.set(id, { button, status });
  }

  // 5. Última ejecución: `Estado | …` y `Resultado | …`
  const run = detailSection(body, { key: "workflow:last-run", title: t("wf.details.lastRun"), open: Boolean(options.hasRun), memory });
  const status = el(detailInfo(run.body, { key: "run.status", label: t("wf.details.runStatus") }).value, "span", {
    cls: "ve-workflow-status", attr: { role: "status" },
  });
  const resultRow = detailInfo(run.body, { key: "run.result", label: t("wf.details.runResult") });
  resultRow.root.classList.add("is-tall");
  const results = el(resultRow.value, "div", { cls: "ve-workflow-editor-result" });

  // 6. Conectar por nombre (plegada): `Desde | select`, `Hasta | select`, `Conectar`.
  let connections: WorkflowView["connections"];
  if (options.live) connections = renderGraphControls(body, options.live, options.live.detailsState(), memory);

  filterInput.value = options.filter.query;
  filterInput.addEventListener("input", () => { options.filter.query = filterInput.value; });
  if (options.filter.query) applyDetailFilter(body, options.filter.query);

  return {
    status, rows, results, connections,
    setLocked: (locked) => {
      idControl.setDisabled(locked || !events.length);
      for (const control of variables) control.setDisabled(locked);
      toolbar.setDisabled("run", locked || !canRun);
    },
  };
}
