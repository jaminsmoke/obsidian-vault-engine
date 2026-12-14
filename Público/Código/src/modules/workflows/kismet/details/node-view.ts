import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowHost } from "../../host";
import type { Card, Draft } from "../editor/scene/document";
import type { WorkflowDetailsSession } from "../editor/surface";
import { nodeLibrary } from "../nodes/library";
import { providerHost } from "../nodes/providers/host";
import { providerReasonForNode } from "../nodes/providers/registry";
import { callDestinations, isCallNode } from "../nodes/families/call/presentation";
import { eventKinds } from "../nodes/families/event/presentation";
import type { EventNode, WorkflowNode } from "../nodes/types";
import type { PropertyContext } from "./properties/context";
import { property } from "./properties/field";
import { familyProperties } from "./properties/index";
import { nodeIdProblem, replacementPatch, yamlObject } from "./properties/patch";
import { codeControl, textControl } from "./ui/controls";
import { el } from "./ui/dom";
import { detailInfo, detailNote, detailRow } from "./ui/row";
import { detailFilter, applyDetailFilter } from "./ui/filter";
import { detailSection, type DetailSection } from "./ui/section";
import type { SectionMemory } from "./ui/state";
import { detailToolbar, type DetailToolbar } from "./ui/toolbar";

export type NodeViewOptions = {
  card: Card;
  draft: Draft;
  path: string;
  plugin: WorkflowHost;
  /** Editor del workflow abierto: conexiones, ejecutar y borrar. */
  live?: WorkflowDetailsSession;
  start?: EventNode;
  memory: SectionMemory;
  /** Búsqueda del filtro, que se conserva al repintar tras guardar. */
  filter: { query: string };
  raw: Record<string, unknown>;
  commit: PropertyContext["commit"];
  parseYaml: (source: string) => unknown;
  stringifyYaml: (value: unknown) => string;
  onRun: () => void;
  onDelete: () => void;
  onBack: () => void;
  onError: (message: string) => void;
  /** El nodo tiene resultado o error de la última ejecución: «Última ejecución» abierta. */
  hasRun?: boolean;
};

export type NodeView = {
  /** Cuerpo de «Última ejecución»: lo repinta la vista al cambiar la ejecución. */
  lastRun: HTMLElement;
  setLocked(locked: boolean): void;
};

function accentColor(accent: number): string {
  return `#${accent.toString(16).padStart(6, "0")}`;
}

/** «Familia · Tipo» de la fila Tipo de General (`Llamada · Herramienta`, `Evento · Manual`). */
function nodeTypeText(node: WorkflowNode): string {
  const definition = nodeLibrary[node.type];
  const kind = node.type === "event" ? eventKinds[node.event].title
    : isCallNode(node) ? callDestinations[node.type].short
    : definition.title;
  return `${t(`wf.family.${definition.family}`)} · ${kind}`;
}

/** Conexiones como filas `Salida → | Nodo [🗑]` / `Entrada ← | Nodo [🗑]`. */
function connections(parent: HTMLElement, options: NodeViewOptions, memory: SectionMemory): DetailSection | undefined {
  const { live, card, draft } = options;
  if (!live) return undefined;
  const node = card.node.id;
  const section = detailSection(parent, { key: "node:connections", title: t("wf.editor.connections"), memory });
  const display = (id: string) => draft.cards.get(id)?.node.label ?? id;
  const act = (action: () => void) => () => {
    try { action(); } catch (error) { options.onError(errorMessage(error)); }
  };
  let count = 0;
  const link = (key: string, label: string, text: string, remove: string, action: () => void) => {
    count += 1;
    const row = detailRow(section.body, { key: `link:${count}:${key}`, label, help: text });
    row.root.classList.add("ve-details-link");
    el(row.value, "span", { cls: "ve-details-link-text", text, attr: { title: text } });
    const button = el(row.value, "button", {
      cls: "ve-details-icon-button", text: "🗑", attr: { type: "button", "aria-label": remove, title: remove },
    });
    button.addEventListener("click", act(action));
  };
  for (const edges of draft.graph.outgoing.values()) {
    for (const edge of edges) {
      if (edge.to !== node) continue;
      link(edge.from, `${t("wf.details.linkIn")} ←`, display(edge.from),
        t("wf.editor.disconnectIn", { source: display(edge.from) }), () => live.disconnect(edge));
    }
  }
  for (const edge of draft.graph.outgoing.get(node) ?? []) {
    const port = t(edge.port === "true" ? "wf.editor.yes" : edge.port === "false" ? "wf.editor.no" : "wf.editor.output");
    const label = edge.port === "next" ? t("wf.details.linkOut") : `${t("wf.details.linkOut")} · ${port}`;
    link(edge.to, `${label} →`, display(edge.to), t("wf.editor.disconnectOut", { port, target: display(edge.to) }), () => live.disconnect(edge));
  }
  for (const wire of live.detailsState().wires) {
    if (!(wire.source.parameter || wire.data) || (wire.source.node !== node && wire.target.node !== node)) continue;
    if (wire.data) {
      const source = `${display(wire.source.node)} · ${wire.source.label}`;
      const target = `${display(wire.target.node)} · ${wire.target.label}`;
      link(wire.key, `${t("wf.details.linkData")} ⇢`, `${source} → ${target}`,
        t("wf.editor.deleteDataLink", { source, target }), () => live.remove({ wire }));
      continue;
    }
    const text = `${display(wire.source.node)} → ${display(wire.target.node)}`;
    link(`${wire.source.node}-${wire.target.node}`, `${t("wf.details.linkData")} ⇢`, text,
      t("wf.editor.unbindNumber", { source: display(wire.source.node), target: display(wire.target.node) }),
      () => live.remove({ wire }));
  }
  if (!count) detailNote(section.body, t("wf.editor.noConnections"));
  section.setCount(count);
  return section;
}

/**
 * Vista de nodo del panel Details (P254), en el orden canónico de Unreal:
 * banda (tipo, nombre, Volver · Ejecutar · Borrar, filtro) → General (Tipo,
 * Etiqueta, Identificador) → configuración de la familia → Datos →
 * Conexiones → Última ejecución → Avanzado. Todas las filas van en la
 * rejilla `Nombre | Valor | ↩` y cada campo se guarda al confirmarlo.
 */
export function renderNodeView(parent: HTMLElement, options: NodeViewOptions): NodeView {
  const { card, draft, memory } = options;
  const { node } = card;
  const definition = nodeLibrary[node.type];
  const lockable: PropertyContext["lockable"] = [];
  const lastState = options.plugin.workflows.snapshot(options.path)?.nodes.get(node.id);
  const context: PropertyContext = {
    node, raw: options.raw, draft, path: options.path, plugin: options.plugin, start: options.start, memory,
    commit: options.commit, parseYaml: options.parseYaml, stringifyYaml: options.stringifyYaml, lockable,
    lastData: lastState?.status === "done" ? lastState.result?.data : undefined,
  };

  const root = el(parent, "div", { cls: "ve-details-node-view" });
  root.style.setProperty("--ve-details-accent", accentColor(definition.accent));
  const band = el(root, "div", { cls: "ve-details-band" });
  const title = el(band, "div", { cls: "ve-details-band-title" });
  el(title, "span", { cls: "ve-details-node-icon", attr: { "aria-hidden": "true", "data-icon": definition.icon } });
  el(title, "span", { cls: "ve-details-band-pill", text: t(`wf.family.${definition.family}`) });
  el(title, "span", { cls: "ve-details-band-name", text: node.label ?? definition.title, attr: { title: node.label ?? definition.title } });
  const toolbar: DetailToolbar = detailToolbar(band, [
    { id: "back", label: t("wf.details.back"), text: t("wf.details.backShort"), glyph: "←", onClick: options.onBack },
    { id: "run", label: t("wf.details.run"), glyph: "▶", primary: true, onClick: options.onRun },
    { id: "delete", label: t("wf.details.deleteNode"), text: t("wf.details.deleteShort"), glyph: "🗑", warning: true, onClick: options.onDelete },
  ]);
  if (!options.live) {
    toolbar.setDisabled("run", true);
    toolbar.setDisabled("delete", true);
  }
  const filterInput = detailFilter(band, () => body);
  const body = el(root, "div", { cls: "ve-details-node-body" });

  // 1. General: igual en todas las familias.
  const general = detailSection(body, { key: "node:general", title: t("wf.details.section.general"), memory });
  detailInfo(general.body, { key: "type", label: t("wf.details.type"), text: nodeTypeText(node), help: node.type });
  property(general.body, context, {
    key: "label",
    control: (cell, commit) => textControl(cell, { value: node.label, placeholder: definition.title, onCommit: commit }),
  });
  property(general.body, context, {
    key: "id", noReset: true,
    control: (cell, commit) => textControl(cell, { value: node.id, onCommit: commit }),
    toYaml: (text) => {
      const problem = nodeIdProblem(draft.cards.keys(), node.id, text);
      if (problem) throw new Error(problem);
      return text.trim();
    },
  });
  if (!options.live) detailNote(general.body, t("wf.details.needsEditor"));
  // P269: un nodo de un proveedor sin conexión se conserva y avisa aquí.
  const providerReason = providerReasonForNode(node.type, providerHost(options.plugin));
  if (providerReason) {
    detailNote(general.body, t("wf.provider.nodeUnavailable", {
      reason: t(providerReason as Parameters<typeof t>[0]),
    }), true);
  }

  // 2–3. Configuración de la familia y Datos.
  familyProperties(body, context);
  // 4. Conexiones.
  connections(body, options, memory);
  // 5. Última ejecución: abierta solo si hay resultado o error.
  const lastRun = detailSection(body, { key: "node:last-run", title: t("wf.details.lastRun"), open: Boolean(options.hasRun), memory });
  // 6. Avanzado: siempre plegado por defecto.
  const advanced = detailSection(body, { key: "node:advanced", title: t("wf.details.section.advanced"), open: false, memory });
  property<string>(advanced.body, context, {
    key: "yaml", label: t("wf.details.yaml"), tall: true, noReset: true,
    control: (cell, commit) => codeControl(cell, { value: card.settings.trimEnd(), rows: 8, onCommit: commit }),
    patch: (text) => replacementPatch(options.raw, yamlObject(text, options.parseYaml, t("wf.details.yamlObject")) ?? {}),
  });

  filterInput.value = options.filter.query;
  filterInput.addEventListener("input", () => { options.filter.query = filterInput.value; });
  if (options.filter.query) applyDetailFilter(body, options.filter.query);

  return {
    lastRun: lastRun.body,
    setLocked: (locked) => {
      for (const control of lockable) control.setDisabled(locked);
      toolbar.setDisabled("run", locked || !options.live);
      toolbar.setDisabled("delete", locked || !options.live);
    },
  };
}
