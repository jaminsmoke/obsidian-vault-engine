import { getByPath, resolveCollection } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { MAX_WORKFLOW_ITEMS, DEFAULT_DATAVIEW_LIMIT } from "../../../../core/runtime/time/limits";
import type { WorkflowEdge, WorkflowGraph, WorkflowPort } from "../document/graph";
import type { CallNode, PrintNode, ReturnNode, TemplaterNode, ToolNode } from "../nodes/types";
import {
  resolveInputs, validateWorkflowInput, type WorkflowInputs, type WorkflowVars,
} from "./inputs";
import {
  NestedCallError, preview, type NestedTrace, type TraceOutput, type WorkflowTrace,
} from "./trace";
import { bindings, interpolateInputs, matches, printData } from "./values";

type Value = { kind: "value"; data: unknown } | { kind: "items"; data: unknown[] };
type Outputs = Partial<Record<WorkflowPort, Value>>;
export type WorkflowResult = { node: ReturnNode; data: unknown };

/** Consultas de una ejecución completa, contando también las de los workflows llamados. */
export const requestLimit = 50;
export type RequestBudget = { used: number; max: number };

/** Lo que devuelve un flujo llamado: sus salidas y la traza de lo que hizo. */
export type CallOutcome = { results: Map<string, WorkflowResult>; trace?: NestedTrace };

/** Error de un nodo concreto: guarda qué nodo falló para poder anidar el camino. */
export class WorkflowNodeError extends Error {
  constructor(message: string, readonly node: string) {
    super(message);
    this.name = "WorkflowNodeError";
  }
}

export type WorkflowNodeState =
  | { status: "running" | "skipped" }
  | { status: "error"; message: string; trace?: WorkflowTrace }
  | { status: "done"; count?: number; result?: { node: PrintNode; data: unknown }; trace?: WorkflowTrace };

export type WorkflowRuntime = {
  execute: (node: ToolNode, args: Record<string, unknown>) => Promise<unknown>;
  update: (id: string, state: WorkflowNodeState) => void;
  transition?: (edge: WorkflowEdge) => void;
  call?: (workflow: string, params: Record<string, unknown>) => Promise<CallOutcome>;
  dataview?: (query: string, limit: number, origin?: string) => Promise<unknown[]>;
  templater?: (node: TemplaterNode, item: unknown, inputs: WorkflowInputs) => Promise<unknown>;
  budget?: RequestBudget;
  now?: () => number;
};

function value(data: unknown): Value {
  return { kind: "value", data };
}

function items(data: unknown[]): Value {
  if (data.length > MAX_WORKFLOW_ITEMS) throw new Error(t("wfe.maxItems", { max: MAX_WORKFLOW_ITEMS }));
  return { kind: "items", data };
}

export async function runWorkflow(
  graph: WorkflowGraph, eventId: string, runtime: WorkflowRuntime,
  params?: Record<string, unknown>,
): Promise<Map<string, WorkflowResult>> {
  const event = graph.nodes.get(eventId);
  if (event?.type !== "event") throw new Error(t("wfe.noEventNode", { id: eventId }));
  const inputs = resolveInputs(event, params);
  const declaredVars = event.vars ?? {};
  const vars: WorkflowVars = {};
  for (const [name, spec] of Object.entries(declaredVars)) {
    if (spec.default !== undefined) vars[name] = spec.default;
  }
  const ran = new Set<string>();
  const results = new Map<string, WorkflowResult>();
  const clock = runtime.now ?? Date.now;
  const now = clock();
  const budget = runtime.budget ?? { used: 0, max: requestLimit };

  async function request(node: ToolNode, args: Record<string, unknown>): Promise<unknown> {
    if (++budget.used > budget.max) {
      throw new Error(t("wfe.maxRequests", { max: budget.max }));
    }
    return runtime.execute(node, args);
  }

  async function toolValue(
    node: ToolNode, input: unknown, record: (args: Record<string, unknown>) => void,
  ): Promise<unknown> {
    const args = bindings(node.args, input, inputs, vars) as Record<string, unknown>;
    if (!node.paginate) {
      record(args);
      return request(node, args);
    }
    const { path, pageSize, maxPages } = node.paginate;
    const combined: unknown[] = [];
    for (let page = 1; page <= maxPages; page++) {
      const pageArgs = { ...args, page, per_page: pageSize };
      record(pageArgs);
      const result = await request(node, pageArgs);
      const rows = getByPath(result, path);
      if (!Array.isArray(rows)) throw new Error(t("wfe.notList", { tool: node.tool, path }));
      combined.push(...rows as unknown[]);
      if (rows.length < pageSize) return combined;
    }
    throw new Error(t("wfe.maxPages", { node: node.label ?? node.id }));
  }

  async function callValue(node: CallNode, item: unknown, nested: NestedTrace[]): Promise<unknown> {
    if (!runtime.call) throw new Error(t("wfe.noCalls"));
    const args = bindings(node.with ?? {}, item, inputs, vars) as Record<string, unknown>;
    let called: CallOutcome;
    try {
      called = await runtime.call(node.workflow, args);
    } catch (error) {
      if (error instanceof NestedCallError) nested.push(error.trace);
      const inner = error instanceof WorkflowNodeError ? `${error.node}: ${error.message}` : errorMessage(error);
      throw new Error(`${node.label ?? node.id} › ${inner}`, { cause: error });
    }
    if (called.trace) nested.push(called.trace);
    if (!node.output) {
      return Object.fromEntries([...called.results].map(([name, result]) => [name, result.data]));
    }
    const chosen = called.results.get(node.output);
    if (!chosen) {
      const names = [...called.results.keys()];
      throw new Error(names.length
        ? t("wfe.outputMissing", { workflow: node.workflow, output: node.output, names: names.join(", ") })
        : t("wfe.outputNone", { workflow: node.workflow }));
    }
    return chosen.data;
  }

  async function visit(id: string, input: Value): Promise<void> {
    const node = graph.nodes.get(id);
    if (!node) throw new Error(t("wfe.nodeMissing", { id }));
    ran.add(id);
    runtime.update(id, { status: "running" });
    const started = clock();
    const shownInput = preview(input.data);
    const nested: NestedTrace[] = [];
    const outputs: Outputs = {};
    const toolArgs: Record<string, unknown>[] = [];
    let count: number | undefined;
    let result: { node: PrintNode; data: unknown } | undefined;
    const trace = (): WorkflowTrace => {
      const list: TraceOutput[] = [];
      let truncated = shownInput.truncated;
      const shownArgs = toolArgs.length
        ? preview(toolArgs.length === 1 ? toolArgs[0] : toolArgs)
        : undefined;
      if (shownArgs) truncated = truncated || shownArgs.truncated;
      const shownVars = node.type === "set" ? preview(vars) : undefined;
      if (shownVars) truncated = truncated || shownVars.truncated;
      for (const port of Object.keys(outputs) as WorkflowPort[]) {
        const output = outputs[port];
        if (!output) continue;
        const shown = preview(output.data);
        truncated = truncated || shown.truncated;
        list.push({
          port,
          size: Array.isArray(output.data) ? output.data.length : undefined,
          preview: shown.value,
        });
      }
      return {
        input: shownInput.value, args: shownArgs?.value, vars: shownVars?.value, outputs: list,
        ms: clock() - started, truncated, nested: nested.length ? nested : undefined,
      };
    };
    try {
      switch (node.type) {
        case "event":
          outputs.next = value(node.value);
          break;
        case "tool": {
          const record = (args: Record<string, unknown>): void => { toolArgs.push(args); };
          if (input.kind === "items") {
            const batch: unknown[] = [];
            for (const entry of input.data) batch.push(await toolValue(node, entry, record));
            outputs.next = items(batch);
          } else {
            outputs.next = value(await toolValue(node, input.data, record));
          }
          if (Array.isArray(outputs.next.data)) count = outputs.next.data.length;
          break;
        }
        case "dataview": {
          if (!runtime.dataview) throw new Error(t("wfe.dataviewMissing"));
          const query = interpolateInputs(node.query, inputs, vars);
          const origin = node.origin ? interpolateInputs(node.origin, inputs, vars) : undefined;
          const rows = await runtime.dataview(query, node.limit ?? DEFAULT_DATAVIEW_LIMIT, origin);
          outputs.next = items(rows);
          count = rows.length;
          break;
        }
        case "templater": {
          if (!runtime.templater) throw new Error(t("wfe.templaterMissing"));
          const batch = input.kind === "items"
            ? input.data
            : Array.isArray(input.data) ? input.data : undefined;
          if (batch) {
            const paths: unknown[] = [];
            for (const entry of batch) paths.push(await runtime.templater(node, entry, inputs));
            outputs.next = items(paths);
            count = paths.length;
          } else {
            outputs.next = value(await runtime.templater(node, input.data, inputs));
            count = 1;
          }
          break;
        }
        case "call": {
          if (input.kind === "items") {
            const batch: unknown[] = [];
            for (const entry of input.data) batch.push(await callValue(node, entry, nested));
            outputs.next = items(batch);
          } else {
            outputs.next = value(await callValue(node, input.data, nested));
          }
          if (Array.isArray(outputs.next.data)) count = outputs.next.data.length;
          break;
        }
        case "for": {
          const sources = input.kind === "items" ? input.data : [input.data];
          const batch: unknown[] = [];
          for (const source of sources) {
            const list = resolveCollection(source, node.path);
            if (!list) throw new Error(t("wfe.forNoList", { node: node.label ?? id }));
            batch.push(...list.items);
          }
          outputs.next = items(batch);
          count = batch.length;
          break;
        }
        case "set": {
          const spec = declaredVars[node.name];
          if (!spec) throw new Error(t("wfe.varUndeclared", { name: node.name }));
          const assigned = bindings(node.value, input.data, inputs, vars);
          vars[node.name] = validateWorkflowInput(node.name, spec, assigned);
          outputs.next = value(vars[node.name]);
          count = 1;
          break;
        }
        case "if": {
          if (input.kind === "items") {
            const yes: unknown[] = [];
            const no: unknown[] = [];
            for (const entry of input.data) (matches(node, entry, now, inputs, vars) ? yes : no).push(entry);
            outputs.true = items(yes);
            outputs.false = items(no);
            count = yes.length;
          } else {
            const yes = matches(node, input.data, now, inputs, vars);
            outputs[yes ? "true" : "false"] = input;
            count = yes ? 1 : 0;
          }
          break;
        }
        case "print":
          result = { node, data: printData(node, input.data) };
          if (Array.isArray(result.data)) count = result.data.length;
          break;
        case "return":
          results.set(node.name, { node, data: input.data });
          outputs.next = input;
          if (Array.isArray(input.data)) count = input.data.length;
          break;
      }
    } catch (error) {
      runtime.update(id, { status: "error", message: errorMessage(error), trace: trace() });
      throw new WorkflowNodeError(errorMessage(error), node.label ?? node.id);
    }
    runtime.update(id, { status: "done", count, result, trace: trace() });
    for (const edge of graph.outgoing.get(id) ?? []) {
      const output = outputs[edge.port];
      if (!output) continue;
      runtime.transition?.(edge);
      await visit(edge.to, output);
    }
  }

  await visit(eventId, value(undefined));
  for (const id of graph.nodes.keys()) {
    if (!ran.has(id)) runtime.update(id, { status: "skipped" });
  }
  return results;
}
