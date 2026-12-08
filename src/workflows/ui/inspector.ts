import { ItemView, Notice, parseYaml, type WorkspaceLeaf } from "obsidian";
import { asText } from "../../blocks/helpers";
import { errorMessage } from "../../lib/errors";
import { prettyJson } from "../../lib/json";
import type ComposioToolsPlugin from "../../main";
import { updateCanvasNode } from "../canvas/edit";
import {
  isWorkflowSourceExtension,
  parseWorkflowDocument,
} from "../canvas/format";
import { readWorkflowGraph, type WorkflowGraph } from "../canvas/graph";
import type { NestedTrace, WorkflowTrace } from "../engine/trace";
import type { WorkflowNodeState } from "../engine/run";
import { nodeLibrary } from "../nodes/library";
import {
  ifOperatorLabels, ifOperators, ifValueFromText, parseIfSettings, type IfOperator,
} from "../nodes/parse";
import type { WorkflowNode } from "../nodes/types";
import { describeNodeState, nodeDetail } from "./appearance";

export const INSPECTOR_VIEW_TYPE = "composio-workflow-inspector";

function renderPreview(parent: HTMLElement, data: unknown): void {
  const text = typeof data === "string" ? data : prettyJson(data);
  parent.createEl("pre", { cls: "composio-workflow-payload", text: text || "Sin datos" });
}

function stateTrace(state: WorkflowNodeState | undefined): WorkflowTrace | undefined {
  if (state?.status === "done" || state?.status === "error") return state.trace;
  return undefined;
}

export class WorkflowInspectorView extends ItemView {
  private path?: string;
  private selected?: string;
  private graph?: WorkflowGraph;
  private loadError?: string;
  private unsubscribe?: () => void;

  constructor(leaf: WorkspaceLeaf, private readonly plugin: ComposioToolsPlugin) {
    super(leaf);
  }

  getViewType(): string {
    return INSPECTOR_VIEW_TYPE;
  }

  getDisplayText(): string {
    return "Inspector de workflow";
  }

  getIcon(): string {
    return "scan-search";
  }

  async onOpen(): Promise<void> {
    this.unsubscribe = this.plugin.workflows.subscribe(() => this.render());
    this.registerEvent(this.app.vault.on("modify", (file) => {
      if (file.path !== this.path) return;
      void this.loadGraph(file.path).then(() => this.render());
    }));
    this.render();
  }

  async onClose(): Promise<void> {
    this.unsubscribe?.();
  }

  async setTarget(path?: string, nodeId?: string): Promise<void> {
    const next = path ?? this.activePath();
    if (next !== this.path) {
      this.graph = undefined;
      this.selected = undefined;
    }
    this.path = next;
    if (nodeId) this.selected = nodeId;
    if (next) await this.loadGraph(next);
    this.render();
  }

  private activePath(): string | undefined {
    const file = this.app.workspace.getActiveFile();
    return file && isWorkflowSourceExtension(file.extension) ? file.path : undefined;
  }

  private async loadGraph(path: string): Promise<void> {
    this.loadError = undefined;
    try {
      const file = this.app.vault.getFileByPath(path);
      if (!file || !isWorkflowSourceExtension(file.extension)) {
        throw new Error("No se encontró el archivo del workflow.");
      }
      const raw = parseWorkflowDocument(await this.app.vault.read(file));
      this.graph = readWorkflowGraph(raw, (source) => parseYaml(source) as unknown);
      if (!this.selected || !this.graph.nodes.has(this.selected)) {
        this.selected = [...this.graph.nodes.keys()][0];
      }
    } catch (error) {
      this.graph = undefined;
      this.loadError = errorMessage(error);
    }
  }

  private section(parent: HTMLElement, title: string): HTMLElement {
    const box = parent.createDiv({ cls: "composio-workflow-inspector-section" });
    box.createEl("h5", { text: title });
    return box;
  }

  private render(): void {
    const root = this.contentEl;
    root.empty();
    const wrap = root.createDiv({ cls: "composio-workflow-inspector" });
    if (!this.path) {
      wrap.createDiv({
        cls: "composio-workflow-status",
        text: "Abre un Canvas y pulsa «Inspeccionar» en una tarjeta para ver su última ejecución.",
      });
      return;
    }
    wrap.createEl("h4", { text: this.path.split("/").pop() ?? this.path });
    wrap.createDiv({ cls: "composio-workflow-detail", text: this.path });
    if (this.loadError) {
      wrap.createDiv({ cls: "composio-workflow-inspector-error", text: this.loadError });
      return;
    }
    const graph = this.graph;
    if (!graph) return;
    const snapshot = this.plugin.workflows.snapshot(this.path);
    const status = !snapshot
      ? "Sin ejecuciones en esta sesión"
      : snapshot.status === "running"
        ? "Ejecutando…"
        : snapshot.status === "done"
          ? "Última ejecución completada"
          : `Error: ${snapshot.message ?? ""}`;
    wrap.createDiv({ cls: "composio-workflow-status", text: status });

    const list = wrap.createDiv({ cls: "composio-workflow-inspector-list", attr: { role: "list" } });
    for (const [id, node] of graph.nodes) {
      const state = snapshot?.nodes.get(id);
      const button = list.createEl("button", {
        cls: "composio-workflow-inspector-node",
        attr: { "data-state": state?.status ?? "idle", role: "listitem" },
      });
      if (id === this.selected) button.addClass("is-active");
      button.createSpan({
        cls: "composio-workflow-inspector-node-name",
        text: node.label ?? nodeLibrary[node.type].title,
      });
      button.createSpan({ cls: "composio-workflow-inspector-node-state", text: describeNodeState(node, state) });
      button.onclick = () => {
        this.selected = id;
        this.render();
      };
    }

    const node = this.selected ? graph.nodes.get(this.selected) : undefined;
    if (!node) return;
    const state = snapshot?.nodes.get(node.id);
    this.renderSettings(wrap, node);
    const run = this.section(wrap, "Última ejecución");
    const trace = stateTrace(state);
    if (trace) this.renderTrace(run, trace, 0);
    else run.createDiv({
      cls: "composio-workflow-status",
      text: "Sin datos: ejecuta el workflow para ver qué recibió y qué devolvió este nodo.",
    });
    if (state?.status === "error") {
      const error = this.section(wrap, "Error");
      error.createDiv({ cls: "composio-workflow-inspector-error", text: state.message });
    }
  }

  private renderSettings(parent: HTMLElement, node: WorkflowNode): void {
    const box = this.section(parent, "Ajustes");
    const rows: [string, string][] = [
      ["Tipo", `${nodeLibrary[node.type].title} (${node.type})`],
      ["id", node.id],
    ];
    if (node.label) rows.push(["label", node.label]);
    const detail = nodeDetail(node);
    if (detail) rows.push(["Detalle", detail]);
    switch (node.type) {
      case "tool":
        rows.push(["Herramienta", node.tool]);
        if (node.account) rows.push(["Cuenta", node.account]);
        rows.push(["args", prettyJson(node.args)]);
        if (node.paginate) rows.push(["paginate", prettyJson(node.paginate)]);
        break;
      case "call":
        rows.push(["Workflow", node.workflow]);
        if (node.output) rows.push(["Salida", node.output]);
        rows.push(["with", prettyJson(node.with ?? {})]);
        break;
      case "if":
        break;
      case "for":
        rows.push(["path", node.path ?? "—"]);
        break;
      case "print":
        rows.push(["format", node.format]);
        if (node.columns.length) {
          rows.push(["columns", node.columns.map((column) => column.label ?? column.path).join(", ")]);
        }
        break;
      case "return":
        rows.push(["name", node.name]);
        if (node.base) rows.push(["base", Object.keys(node.base).join(", ")]);
        break;
      case "start":
        rows.push(["value", asText(node.value)]);
        if (node.workflow) rows.push(["workflow", node.workflow]);
        if (node.inputs) rows.push(["inputs", Object.keys(node.inputs).join(", ")]);
        break;
    }
    const table = box.createEl("table", { cls: "composio-workflow-inspector-table" });
    for (const [key, text] of rows) {
      const row = table.createEl("tr");
      row.createEl("th", { text: key });
      row.createEl("td", { text });
    }
    if (node.type === "if") this.renderIfForm(box, node);
  }

  private renderIfForm(parent: HTMLElement, node: WorkflowNode & { type: "if" }): void {
    const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
    const line = (title: string) => {
      const row = form.createDiv({ cls: "composio-workflow-inspector-row" });
      const name = row.createDiv({ cls: "composio-workflow-inspector-label", text: title });
      return { row, name };
    };

    const path = line("path").row.createEl("input", { type: "text", placeholder: "p. ej. archived" });
    path.value = node.path ?? "";

    const op = line("op").row.createEl("select");
    for (const value of ifOperators) {
      const choice = op.createEl("option", { text: ifOperatorLabels[value] });
      choice.value = value;
      choice.selected = value === node.op;
    }

    const valueLine = line("value");
    const value = valueLine.row.createEl("input", { type: "text" });
    value.value = asText(node.value);
    const syncValue = () => {
      const current = op.value as IfOperator;
      value.disabled = current === "exists";
      valueLine.name.setText(current === "older-than-days" ? "días" : "value");
      if (current === "older-than-days") value.placeholder = "30 o {{input.dias}}";
      else if (current === "exists") value.placeholder = "No hace falta";
      else value.placeholder = "valor o {{input.nombre}}";
    };
    op.onchange = syncValue;
    syncValue();

    const actions = form.createDiv({ cls: "composio-workflow-inspector-actions" });
    const save = actions.createEl("button", { text: "Guardar en el Canvas", cls: "mod-cta" });
    const status = form.createDiv({ cls: "composio-workflow-status" });
    if (this.path && this.plugin.workflows.snapshot(this.path)?.status === "running") {
      save.disabled = true;
      status.setText("Espera a que termine la ejecución para editar los ajustes.");
    }
    save.onclick = () => {
      void this.saveIfSettings(node, { path: path.value, op: op.value as IfOperator, text: value.value }, status, save);
    };
  }

  private async saveIfSettings(
    node: WorkflowNode & { type: "if" },
    fields: { path: string; op: IfOperator; text: string },
    status: HTMLElement,
    button: HTMLButtonElement,
  ): Promise<void> {
    const path = this.path;
    if (!path) return;
    button.disabled = true;
    status.setText("Guardando…");
    try {
      const patch: Record<string, unknown> = {
        path: fields.path.trim() || undefined,
        op: fields.op,
        value: ifValueFromText(fields.op, fields.text),
      };
      parseIfSettings(patch, node.id);
      await updateCanvasNode(this.app, path, node.id, patch);
      await this.loadGraph(path);
      new Notice(`Nodo ${node.id} actualizado en el Canvas.`);
      this.render();
    } catch (error) {
      status.setText(errorMessage(error));
      button.disabled = false;
    }
  }

  private renderTrace(parent: HTMLElement, trace: WorkflowTrace, depth: number): void {
    const meta = parent.createDiv({ cls: "composio-workflow-footer" });
    meta.createSpan({ text: `${trace.ms} ms` });
    if (trace.truncated) meta.createSpan({ text: "Recortado" });
    parent.createDiv({ cls: "composio-workflow-detail", text: "Entrada" });
    renderPreview(parent, trace.input);
    for (const output of trace.outputs) {
      parent.createDiv({
        cls: "composio-workflow-detail",
        text: `Salida · ${output.port}${output.size !== undefined ? ` · ${output.size} elementos` : ""}`,
      });
      renderPreview(parent, output.preview);
    }
    if (depth >= 3 || !trace.nested?.length) return;
    const box = this.section(parent, `Flujos llamados (${trace.nested.length})`);
    for (const nested of trace.nested) this.renderNested(box, nested, depth + 1);
  }

  private renderNested(parent: HTMLElement, nested: NestedTrace, depth: number): void {
    const card = parent.createDiv({ cls: "composio-workflow-inspector-nested" });
    card.createEl("h6", { text: nested.workflow });
    if (nested.error) card.createDiv({ cls: "composio-workflow-inspector-error", text: nested.error });
    card.createDiv({ cls: "composio-workflow-detail", text: "Parámetros" });
    renderPreview(card, nested.params);
    for (const node of nested.nodes) {
      const row = card.createDiv({ cls: "composio-workflow-inspector-nested-node" });
      row.createSpan({ cls: "composio-workflow-inspector-node-name", text: node.label ?? node.id });
      if (node.error) row.createSpan({ cls: "composio-workflow-inspector-error", text: node.error });
      else if (node.trace) row.createSpan({ cls: "composio-workflow-detail", text: `${node.trace.ms} ms` });
      if (node.trace && depth < 3) {
        this.renderTrace(row.createDiv({ cls: "composio-workflow-inspector-nested-run" }), node.trace, depth + 1);
      }
    }
  }
}
