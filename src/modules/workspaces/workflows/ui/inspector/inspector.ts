import { ItemView, Notice, parseYaml, type WorkspaceLeaf } from "obsidian";
import { asText } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { DEFAULT_DATAVIEW_LIMIT } from "../../../../../core/runtime/time/limits";
import { prettyJson } from "../../../../../core/data/json";
import type ComposioToolsPlugin from "../../../../../main";
import { updateCanvasNode } from "../../canvas/edit";
import {
  isWorkflowSourceExtension,
  parseWorkflowDocument,
} from "../../canvas/format";
import { readWorkflowGraph, type WorkflowGraph } from "../../canvas/graph";
import { resolveInputs } from "../../engine/inputs";
import type { NestedTrace, WorkflowTrace } from "../../engine/trace";
import type { WorkflowNodeState } from "../../engine/run";
import { interpolateInputs } from "../../engine/values";
import { runDataviewQuery } from "../../../../../integrations/dataview";
import { nodeLibrary } from "../../nodes/library";
import {
  ifOperatorLabels, ifOperators, ifValueFromText, parseDataviewSettings, parseIfSettings, parseWorkflowNode,
  type IfOperator,
} from "../../nodes/parse";
import type { WorkflowNode } from "../../nodes/types";
import { describeNodeState, nodeDetail } from "../card/appearance";
import { WorkflowOutput } from "../card/output";

export const INSPECTOR_VIEW_TYPE = "composio-workflow-inspector";

function renderPreview(parent: HTMLElement, data: unknown): void {
  const text = typeof data === "string" ? data : prettyJson(data);
  parent.createEl("pre", { cls: "composio-workflow-payload", text: text || t("wf.out.noData") });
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
    return t("wf.insp.title");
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
        throw new Error(t("wf.insp.notFound"));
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
        text: t("wf.insp.empty"),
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
      ? t("wf.insp.noRuns")
      : snapshot.status === "running"
        ? t("detail.running")
        : snapshot.status === "done"
          ? t("wf.insp.lastDone")
          : t("wf.insp.errorPrefix", { message: snapshot.message ?? "" });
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
    const run = this.section(wrap, t("wf.insp.lastRun"));
    const trace = stateTrace(state);
    if (trace) this.renderTrace(run, trace, 0);
    else run.createDiv({
      cls: "composio-workflow-status",
      text: t("wf.insp.noTrace"),
    });
    if (state?.status === "error") {
      const error = this.section(wrap, t("common.error"));
      error.createDiv({ cls: "composio-workflow-inspector-error", text: state.message });
    }
  }

  private renderSettings(parent: HTMLElement, node: WorkflowNode): void {
    const box = this.section(parent, t("wf.insp.settings"));
    const rows: [string, string][] = [
      [t("wf.insp.type"), `${nodeLibrary[node.type].title} (${node.type})`],
      ["id", node.id],
    ];
    if (node.label) rows.push(["label", node.label]);
    const detail = nodeDetail(node);
    if (detail) rows.push([t("wf.insp.detail"), detail]);
    switch (node.type) {
      case "tool":
        rows.push([t("wf.insp.tool"), node.tool]);
        if (node.account) rows.push([t("wf.insp.account"), node.account]);
        rows.push(["args", prettyJson(node.args)]);
        if (node.paginate) rows.push(["paginate", prettyJson(node.paginate)]);
        break;
      case "call":
        rows.push([t("wf.insp.workflow"), node.workflow]);
        if (node.output) rows.push([t("wf.insp.output"), node.output]);
        rows.push(["with", prettyJson(node.with ?? {})]);
        break;
      case "if":
        break;
      case "for":
        rows.push(["path", node.path ?? "—"]);
        break;
      case "dataview":
        rows.push(["query", node.query]);
        rows.push(["limit", String(node.limit)]);
        if (node.origin) rows.push(["origin", node.origin]);
        break;
      case "templater":
        rows.push(["template", node.template]);
        if (node.folder) rows.push(["folder", node.folder]);
        if (node.name) rows.push(["name", node.name]);
        if (node.open) rows.push(["open", "true"]);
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
      case "event":
        rows.push(["event", node.event]);
        if (node.name) rows.push(["name", node.name]);
        if (node.workflow) rows.push(["workflow", node.workflow]);
        rows.push(["value", asText(node.value)]);
        if (node.inputs) rows.push(["inputs", Object.keys(node.inputs).join(", ")]);
        if (node.legacyStart) rows.push(["formato", t("wf.event.legacy")]);
        break;
    }
    const table = box.createEl("table", { cls: "composio-workflow-inspector-table" });
    for (const [key, text] of rows) {
      const row = table.createEl("tr");
      row.createEl("th", { text: key });
      row.createEl("td", { text });
    }
    if (node.type === "if") this.renderIfForm(box, node);
    if (node.type === "dataview") this.renderDataviewForm(box, node);
    if (node.type === "event") this.renderEventForm(box, node);
  }

  private renderEventForm(parent: HTMLElement, node: WorkflowNode & { type: "event" }): void {
    const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
    const line = (title: string) => {
      const row = form.createDiv({ cls: "composio-workflow-inspector-row" });
      const name = row.createDiv({ cls: "composio-workflow-inspector-label", text: title });
      return { row, name };
    };

    const event = line("event").row.createEl("select");
    for (const kind of ["manual", "page-open", "custom"] as const) {
      const option = event.createEl("option", {
        text: kind === "manual"
          ? t("wf.event.manual")
          : kind === "page-open" ? t("wf.event.pageOpen") : t("wf.event.custom"),
        value: kind,
      });
      option.selected = node.event === kind;
    }

    const name = line("name").row.createEl("input", {
      type: "text",
      placeholder: "mi-evento",
    });
    name.value = node.name ?? "";

    const workflow = line("workflow").row.createEl("input", {
      type: "text",
      placeholder: "mi.workflow",
    });
    workflow.value = node.workflow ?? "";

    const value = line("value").row.createEl("textarea");
    value.value = asText(node.value);
    value.placeholder = t("wf.event.valuePlaceholder");
    value.rows = 3;

    if (node.inputs) {
      form.createEl("p", { text: t("wf.event.inputsReadOnly"), cls: "composio-hint" });
    }

    const actions = form.createDiv({ cls: "composio-workflow-inspector-actions" });
    if (node.legacyStart) {
      const migrate = actions.createEl("button", { text: t("wf.event.migrate") });
      migrate.onclick = () => {
        void this.migrateEvent(node, migrate);
      };
    }
    const save = actions.createEl("button", { text: t("wf.insp.save"), cls: "mod-cta" });
    const status = form.createDiv({ cls: "composio-workflow-status" });
    if (this.path && this.plugin.workflows.snapshot(this.path)?.status === "running") {
      save.disabled = true;
      status.setText(t("wf.insp.waitRun"));
    }
    save.onclick = () => {
      void this.saveEventSettings(node, {
        event: event.value,
        workflow: workflow.value,
        value: value.value,
        name: name.value,
      }, status, save);
    };
  }

  private async saveEventSettings(
    node: WorkflowNode & { type: "event" },
    fields: { event: string; workflow: string; value: string; name: string },
    status: HTMLElement,
    button: HTMLButtonElement,
  ): Promise<void> {
    const path = this.path;
    if (!path) return;
    button.disabled = true;
    status.setText(t("wf.insp.saving"));
    try {
      const raw = fields.value.trim();
      const patch: Record<string, unknown> = {
        type: "event",
        event: fields.event,
        workflow: fields.workflow.trim() || undefined,
        value: raw ? parseYaml(raw) : undefined,
        name: fields.name.trim() || undefined,
      };
      parseWorkflowNode({ id: node.id, ...patch });
      await updateCanvasNode(this.app, path, node.id, patch);
      await this.loadGraph(path);
      new Notice(t("wf.insp.nodeUpdated", { id: node.id }));
      this.render();
    } catch (error) {
      status.setText(errorMessage(error));
      button.disabled = false;
    }
  }

  private async migrateEvent(
    node: WorkflowNode & { type: "event" },
    button: HTMLButtonElement,
  ): Promise<void> {
    const path = this.path;
    if (!path) return;
    button.disabled = true;
    try {
      await updateCanvasNode(this.app, path, node.id, { type: "event", event: "manual" });
      await this.loadGraph(path);
      new Notice(t("wf.event.migrated"));
      this.render();
    } catch (error) {
      new Notice(errorMessage(error));
      button.disabled = false;
    }
  }

  private renderIfForm(parent: HTMLElement, node: WorkflowNode & { type: "if" }): void {
    const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
    const line = (title: string) => {
      const row = form.createDiv({ cls: "composio-workflow-inspector-row" });
      const name = row.createDiv({ cls: "composio-workflow-inspector-label", text: title });
      return { row, name };
    };

    const path = line("path").row.createEl("input", { type: "text", placeholder: t("wf.insp.pathPlaceholder") });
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
      valueLine.name.setText(current === "older-than-days" ? t("wf.insp.days") : "value");
      if (current === "older-than-days") value.placeholder = t("wf.insp.daysPlaceholder");
      else if (current === "exists") value.placeholder = t("wf.insp.notNeeded");
      else value.placeholder = t("wf.insp.valuePlaceholder");
    };
    op.onchange = syncValue;
    syncValue();

    const actions = form.createDiv({ cls: "composio-workflow-inspector-actions" });
    const save = actions.createEl("button", { text: t("wf.insp.save"), cls: "mod-cta" });
    const status = form.createDiv({ cls: "composio-workflow-status" });
    if (this.path && this.plugin.workflows.snapshot(this.path)?.status === "running") {
      save.disabled = true;
      status.setText(t("wf.insp.waitRun"));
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
    status.setText(t("wf.insp.saving"));
    try {
      const patch: Record<string, unknown> = {
        path: fields.path.trim() || undefined,
        op: fields.op,
        value: ifValueFromText(fields.op, fields.text),
      };
      parseIfSettings(patch, node.id);
      await updateCanvasNode(this.app, path, node.id, patch);
      await this.loadGraph(path);
      new Notice(t("wf.insp.nodeUpdated", { id: node.id }));
      this.render();
    } catch (error) {
      status.setText(errorMessage(error));
      button.disabled = false;
    }
  }

  private renderDataviewForm(parent: HTMLElement, node: WorkflowNode & { type: "dataview" }): void {
    const form = parent.createDiv({ cls: "composio-workflow-inspector-form" });
    const line = (title: string) => {
      const row = form.createDiv({ cls: "composio-workflow-inspector-row" });
      const name = row.createDiv({ cls: "composio-workflow-inspector-label", text: title });
      return { row, name };
    };

    const query = line("query").row.createEl("textarea");
    query.value = node.query;
    query.placeholder = t("wf.insp.queryPlaceholder");
    query.rows = 4;

    const limit = line("limit").row.createEl("input", {
      type: "number",
      attr: { min: "1", max: "2000" },
    });
    limit.value = String(node.limit ?? DEFAULT_DATAVIEW_LIMIT);

    const origin = line("origin").row.createEl("input", {
      type: "text",
      placeholder: t("wf.insp.originPlaceholder"),
    });
    origin.value = node.origin ?? "";

    const preview = form.createDiv({ cls: "composio-workflow-dataview-preview" });
    const actions = form.createDiv({ cls: "composio-workflow-inspector-actions" });
    const test = actions.createEl("button", { text: t("wf.insp.testQuery") });
    const save = actions.createEl("button", { text: t("wf.insp.save"), cls: "mod-cta" });
    const status = form.createDiv({ cls: "composio-workflow-status" });
    if (this.path && this.plugin.workflows.snapshot(this.path)?.status === "running") {
      save.disabled = true;
      status.setText(t("wf.insp.waitRun"));
    }
    test.onclick = () => {
      void this.testDataviewQuery(node, {
        query: query.value,
        limit: limit.value,
        origin: origin.value,
      }, status, test, preview);
    };
    save.onclick = () => {
      void this.saveDataviewSettings(node, {
        query: query.value,
        limit: limit.value,
        origin: origin.value,
      }, status, save);
    };
  }

  private async testDataviewQuery(
    node: WorkflowNode & { type: "dataview" },
    fields: { query: string; limit: string; origin: string },
    status: HTMLElement,
    button: HTMLButtonElement,
    preview: HTMLElement,
  ): Promise<void> {
    button.disabled = true;
    status.setText(t("wf.insp.testing"));
    preview.empty();
    try {
      const settings = parseDataviewSettings({
        query: fields.query.trim(),
        limit: Number(fields.limit),
        origin: fields.origin.trim() || undefined,
      }, node.id);
      const start = this.graph
        ? [...this.graph.nodes.values()].find((item) => item.type === "event")
        : undefined;
      const inputs = start?.type === "event" ? resolveInputs(start, {}) : {};
      const query = interpolateInputs(settings.query, inputs);
      const origin = settings.origin ? interpolateInputs(settings.origin, inputs) : this.path;
      const rows = await runDataviewQuery(
        this.plugin.app,
        this.plugin.settings,
        query,
        { limit: settings.limit, origin },
      );
      const output = new WorkflowOutput();
      const paint = (): void => {
        preview.empty();
        output.renderValue(preview, rows, paint);
      };
      paint();
      status.setText(t("wf.insp.testOk", { count: rows.length }));
    } catch (error) {
      status.setText(errorMessage(error));
    } finally {
      button.disabled = false;
    }
  }

  private async saveDataviewSettings(
    node: WorkflowNode & { type: "dataview" },
    fields: { query: string; limit: string; origin: string },
    status: HTMLElement,
    button: HTMLButtonElement,
  ): Promise<void> {
    const path = this.path;
    if (!path) return;
    button.disabled = true;
    status.setText(t("wf.insp.saving"));
    try {
      const patch: Record<string, unknown> = {
        query: fields.query.trim(),
        limit: Number(fields.limit),
        origin: fields.origin.trim() || undefined,
      };
      const settings = parseDataviewSettings(patch, node.id);
      await updateCanvasNode(this.app, path, node.id, {
        query: settings.query,
        limit: settings.limit,
        origin: settings.origin,
      });
      await this.loadGraph(path);
      new Notice(t("wf.insp.nodeUpdated", { id: node.id }));
      this.render();
    } catch (error) {
      status.setText(errorMessage(error));
      button.disabled = false;
    }
  }

  private renderTrace(parent: HTMLElement, trace: WorkflowTrace, depth: number): void {
    const meta = parent.createDiv({ cls: "composio-workflow-footer" });
    meta.createSpan({ text: `${trace.ms} ms` });
    if (trace.truncated) meta.createSpan({ text: t("wf.insp.truncated") });
    parent.createDiv({ cls: "composio-workflow-detail", text: t("wf.insp.input") });
    renderPreview(parent, trace.input);
    for (const output of trace.outputs) {
      parent.createDiv({
        cls: "composio-workflow-detail",
        text:
          output.size !== undefined
            ? t("wf.insp.outputSized", { port: output.port, size: output.size })
            : t("wf.insp.outputPort", { port: output.port }),
      });
      renderPreview(parent, output.preview);
    }
    if (depth >= 3 || !trace.nested?.length) return;
    const box = this.section(parent, t("wf.insp.nested", { count: trace.nested.length }));
    for (const nested of trace.nested) this.renderNested(box, nested, depth + 1);
  }

  private renderNested(parent: HTMLElement, nested: NestedTrace, depth: number): void {
    const card = parent.createDiv({ cls: "composio-workflow-inspector-nested" });
    card.createEl("h6", { text: nested.workflow });
    if (nested.error) card.createDiv({ cls: "composio-workflow-inspector-error", text: nested.error });
    card.createDiv({ cls: "composio-workflow-detail", text: t("wf.insp.params") });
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
