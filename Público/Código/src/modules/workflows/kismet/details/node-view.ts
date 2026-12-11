import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowHost } from "../../host";
import type { Card, Draft } from "../editor/scene/document";
import type { WorkflowDetailsSession } from "../editor/surface";
import { nodeLibrary } from "../nodes/library";
import type { EventNode } from "../nodes/types";
import type { PropertyContext } from "./properties/context";
import { property } from "./properties/field";
import { familyProperties } from "./properties/index";
import { nodeIdProblem, replacementPatch, yamlObject } from "./properties/patch";
import { codeControl, textControl } from "./ui/controls";
import { el } from "./ui/dom";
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
};

export type NodeView = {
  /** Cuerpo de «Última ejecución»: lo repinta la vista al cambiar la ejecución. */
  lastRun: HTMLElement;
  setLocked(locked: boolean): void;
};

function accentColor(accent: number): string {
  return `#${accent.toString(16).padStart(6, "0")}`;
}

function connections(parent: HTMLElement, options: NodeViewOptions, memory: SectionMemory): DetailSection | undefined {
  const { live, card, draft } = options;
  if (!live) return undefined;
  const node = card.node.id;
  const section = detailSection(parent, { key: "node:connections", title: t("wf.editor.connections"), memory });
  const list = el(section.body, "div", { cls: "ve-details-links" });
  const display = (id: string) => draft.cards.get(id)?.node.label ?? id;
  const act = (action: () => void) => () => {
    try { action(); } catch (error) { options.onError(errorMessage(error)); }
  };
  let count = 0;
  const link = (glyph: string, text: string, remove: string, action: () => void) => {
    count += 1;
    const row = el(list, "div", { cls: "ve-details-link" });
    el(row, "span", { cls: "ve-details-link-glyph", text: glyph, attr: { "aria-hidden": "true" } });
    el(row, "span", { cls: "ve-details-link-text", text });
    const button = el(row, "button", {
      cls: "ve-details-icon-button", text: "🗑", attr: { type: "button", "aria-label": remove, title: remove },
    });
    button.addEventListener("click", act(action));
  };
  for (const edge of draft.graph.outgoing.get(node) ?? []) {
    const port = t(edge.port === "true" ? "wf.editor.yes" : edge.port === "false" ? "wf.editor.no" : "wf.editor.output");
    const text = edge.port === "next" ? display(edge.to) : `${display(edge.to)} · ${port}`;
    link("→", text, t("wf.editor.disconnectOut", { port, target: display(edge.to) }), () => live.disconnect(edge));
  }
  for (const edges of draft.graph.outgoing.values()) {
    for (const edge of edges) {
      if (edge.to !== node) continue;
      link("←", display(edge.from), t("wf.editor.disconnectIn", { source: display(edge.from) }), () => live.disconnect(edge));
    }
  }
  for (const wire of live.detailsState().wires) {
    if (!wire.source.parameter || (wire.source.node !== node && wire.target.node !== node)) continue;
    const text = `${display(wire.source.node)} → ${display(wire.target.node)}`;
    link("⇢", text, t("wf.editor.unbindNumber", { source: display(wire.source.node), target: display(wire.target.node) }),
      () => live.remove({ wire }));
  }
  if (!count) el(list, "div", { cls: "ve-details-note", text: t("wf.editor.noConnections") });
  section.setCount(count);
  return section;
}

/**
 * Vista de nodo del panel Details (P249), al estilo de Unreal: cabecera con
 * icono, etiqueta e id editables; barra de acciones; filtro; secciones de la
 * familia; conexiones; última ejecución y YAML avanzado. Cada campo se guarda
 * al confirmarlo: no hay botón de guardar ni borradores.
 */
export function renderNodeView(parent: HTMLElement, options: NodeViewOptions): NodeView {
  const { card, draft, memory } = options;
  const { node } = card;
  const definition = nodeLibrary[node.type];
  const lockable: PropertyContext["lockable"] = [];
  const context: PropertyContext = {
    node, raw: options.raw, draft, path: options.path, plugin: options.plugin, start: options.start, memory,
    commit: options.commit, parseYaml: options.parseYaml, stringifyYaml: options.stringifyYaml, lockable,
  };

  const root = el(parent, "div", { cls: "ve-details-node-view" });
  root.style.setProperty("--ve-details-accent", accentColor(definition.accent));
  const header = el(root, "div", { cls: "ve-details-node-header" });
  const title = el(header, "div", { cls: "ve-details-node-title" });
  el(title, "span", { cls: "ve-details-node-icon", attr: { "aria-hidden": "true", "data-icon": definition.icon } });
  el(title, "span", { cls: "ve-details-node-type", text: definition.title });
  el(title, "span", { cls: "ve-details-node-family", text: definition.type });
  const identity = el(header, "div", { cls: "ve-details-node-identity" });
  property(identity, context, {
    key: "label",
    control: (cell, commit) => {
      const control = textControl(cell, { value: node.label, placeholder: definition.title, onCommit: commit });
      control.el.classList.add("ve-details-node-label");
      return control;
    },
  });
  property(identity, context, {
    key: "id", noReset: true,
    control: (cell, commit) => textControl(cell, { value: node.id, onCommit: commit }),
    toYaml: (text) => {
      const problem = nodeIdProblem(draft.cards.keys(), node.id, text);
      if (problem) throw new Error(problem);
      return text.trim();
    },
  });

  const toolbar: DetailToolbar = detailToolbar(root, [
    { id: "run", label: t("wf.details.run"), glyph: "▶", primary: true, onClick: options.onRun },
    { id: "delete", label: t("wf.details.deleteNode"), glyph: "🗑", warning: true, onClick: options.onDelete },
    { id: "back", label: t("wf.details.back"), glyph: "←", onClick: options.onBack },
    { id: "yaml", label: t("wf.details.viewYaml"), glyph: "{}", onClick: () => {
      advanced.setOpen(true);
      advanced.root.scrollIntoView({ block: "nearest" });
      yaml.focus();
    } },
  ]);
  if (!options.live) {
    toolbar.setDisabled("run", true);
    toolbar.setDisabled("delete", true);
    el(root, "div", { cls: "ve-details-note", text: t("wf.details.needsEditor") });
  }

  const filterInput = detailFilter(root, () => body);
  const body = el(root, "div", { cls: "ve-details-node-body" });
  familyProperties(body, context);
  connections(body, options, memory);
  const lastRun = detailSection(body, { key: "node:last-run", title: t("wf.details.lastRun"), memory });
  const advanced = detailSection(body, { key: "node:advanced", title: t("wf.details.section.advanced"), open: false, memory });
  const { control: yaml } = property<string>(advanced.body, context, {
    key: "yaml", label: t("wf.editor.config"), wide: true, noReset: true,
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
