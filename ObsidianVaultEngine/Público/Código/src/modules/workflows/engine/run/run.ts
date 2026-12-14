import { getByPath, resolveCollection } from "../../../../core/data";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { MAX_WORKFLOW_ITEMS, DEFAULT_DATAVIEW_LIMIT } from "../../../../core/runtime/time/limits";
import type { WorkflowDataEdge, WorkflowEdge, WorkflowGraph, WorkflowPort } from "../../kismet/document/graph";
import { DATA_INPUT, dataPins, isPureNode } from "../../kismet/nodes/node-pins";
import { formatPinType, pinType, type PinType } from "../../kismet/nodes/pin-types";
import { coercePinValue, pinValueMatches } from "../../kismet/nodes/pin-values";
import { declaredVariables, variableTypes } from "../../kismet/document/variables";
import type { CallNode, SwitchNode, TemplaterNode, ToolNode, WorkflowNode } from "../../kismet/nodes/types";
import type { WorkflowNodeState, WorkflowResult } from "../../run-types";
import {
  resolveInputs, validateWorkflowInput, type WorkflowInputs, type WorkflowVars,
} from "./inputs";
import {
  NestedCallError, preview, type NestedTrace, type TraceOutput, type WorkflowTrace,
} from "./trace";

export type { WorkflowNodeState, WorkflowResult } from "../../run-types";
import { evaluateDataNode } from "./data/evaluate";
import { evaluateVaultNode } from "./vault/evaluate";
import type { VaultBrowse } from "./vault/model";
import type { SharedAccess } from "../shared-variables";
import {
  composioInputPins, outputMismatch, resolveComposioAccount, toolOutputFields, toolOutputType,
  type ConnectedAccountRef,
} from "../../kismet/nodes/families/call/composio-pins";
import { vaultPinLabel } from "../../kismet/nodes/families/vault";
import type {
  ProviderRequest, ProviderResponse, ProviderServer,
} from "../../kismet/nodes/providers/types";
import { providerNodeFor } from "../../kismet/nodes/providers/registry";
import { vaultSpec } from "../../kismet/nodes/families/vault/ops";
import { performVaultWrite } from "./vault/write";
import type { JsonSchema } from "../../../../integrations/others/composio/client";
import { cancelled, FatalRunError, isFatal, wait } from "./wait";
import { flowOutputs } from "../../kismet/nodes/flow-ports";
import { DEFAULT_DELAY_MS, delayMs } from "../../kismet/nodes/families/control/parse";
import { createPureEvaluator, type PureOutputs } from "./pure";
import { bindings, interpolateInputs, matches, printData } from "./values";

type Value = { kind: "value"; data: unknown } | { kind: "items"; data: unknown[] };
type Outputs = Partial<Record<WorkflowPort, Value>>;

/** Pasos (visitas a nodos) de una ejecución: corta bucles demasiado grandes (P260). */
export const MAX_WORKFLOW_STEPS = 10_000;

/** `Break` / `Continue` (P260): sube hasta el `ForEach` más cercano. */
class LoopSignal extends Error {
  constructor(readonly kind: "break" | "continue") {
    super(kind);
    this.name = "LoopSignal";
  }
}

/** Consultas de una ejecución completa, contando también las de los workflows llamados. */
export const requestLimit = 50;
export type RequestBudget = { used: number; max: number };

/** Lo que devuelve un flujo llamado: sus salidas y la traza de lo que hizo. */
export type CallOutcome = { results: Map<string, WorkflowResult>; trace?: NestedTrace };

/** Error de un nodo concreto: guarda qué nodo falló para poder anidar el camino. */
class WorkflowNodeError extends Error {
  constructor(message: string, readonly node: string, readonly fatal = false) {
    super(message);
    this.name = "WorkflowNodeError";
  }
}


export type WorkflowRuntime = {
  execute: (node: ToolNode, args: Record<string, unknown>) => Promise<unknown>;
  update: (id: string, state: WorkflowNodeState) => void;
  transition?: (edge: WorkflowEdge) => void;
  call?: (workflow: string, params: Record<string, unknown>) => Promise<CallOutcome>;
  dataview?: (query: string, limit: number, origin?: string) => Promise<unknown[]>;
  /** Transporte HTTP de los nodos de proveedor (P277). */
  http?: (request: ProviderRequest) => Promise<ProviderResponse>;
  /** Permiso de las peticiones HTTP que modifican (P277). */
  httpWrites?: boolean;
  /** Servidores MCP de Ajustes (P278). */
  mcpServers?: () => ProviderServer[];
  templater?: (node: TemplaterNode, item: unknown, inputs: WorkflowInputs) => Promise<unknown>;
  budget?: RequestBudget;
  now?: () => number;
  /** Detener la ejecución (P260): corta `Delay` y los pasos siguientes. */
  signal?: AbortSignal;
  /** Espera de `Delay`; por defecto `setTimeout` cancelable. */
  wait?: (ms: number, signal?: AbortSignal) => Promise<void>;
  /** Instantánea del Project Vault para los nodos de navegación (P261). */
  vault?: VaultBrowse;
  /** Variables de `variables.json` de la zona del workflow (P271). */
  shared?: SharedAccess;
  /**
   * Aviso de Obsidian del nodo `Notice` (P267). Sin él, o en disparos
   * automáticos, el texto solo queda en el resultado del nodo.
   */
  notice?: (text: string) => void;
  /** Esquema de una acción de Composio, si el catálogo lo tiene (P264). */
  toolSchema?: (slug: string) => JsonSchema | undefined;
  /** Contrato de salida de la acción, para los pines de campo (P268). */
  toolOutputSchema?: (slug: string) => JsonSchema | undefined;
  /** Cuentas y alias para resolver `Account` sin guardar secretos. */
  composioAccounts?: readonly ConnectedAccountRef[];
  loadComposioAccounts?: () => Promise<readonly ConnectedAccountRef[]>;
  composioAliases?: Readonly<Record<string, string>>;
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
  // Variables del documento (P257) y `vars` del evento; si coinciden, manda el evento.
  const declaredVars = declaredVariables(graph, event);
  const variableContext = { variables: variableTypes(declaredVars) };
  const vars: WorkflowVars = {};
  for (const [name, spec] of Object.entries(declaredVars)) {
    if (spec.default !== undefined) vars[name] = spec.default;
  }
  const ran = new Set<string>();
  const results = new Map<string, WorkflowResult>();
  const clock = runtime.now ?? Date.now;
  const now = clock();
  const budget = runtime.budget ?? { used: 0, max: requestLimit };
  // Cables de datos explícitos (P256): salidas producidas y cable de cada entrada.
  const produced = new Map<string, Outputs>();
  // Pines de datos de ramas (P260): `item`/`index` del ForEach y `error` del Try.
  const branchData = new Map<string, Record<string, Value>>();
  let loops = 0;
  let steps = 0;
  const wiredInputs = new Map<string, WorkflowDataEdge>(graph.data.map((edge) => [`${edge.to}:${edge.toPin}`, edge]));
  const pure = createPureEvaluator({
    graph,
    compute: pureOutputs,
    input: async (id, pin) => {
      const edge = wiredInputs.get(`${id}:${pin}`);
      return edge ? (await wiredValue(edge)).data : undefined;
    },
    evaluated: (id, outputs) => {
      ran.add(id);
      runtime.update(id, { status: "done", count: 1, trace: {
        input: undefined, outputs: [{ port: "next", preview: preview(outputs).value }], ms: 0, truncated: false,
      } });
    },
  });

  async function pureOutputs(node: WorkflowNode, read: (pin: string) => Promise<unknown>): Promise<PureOutputs> {
    switch (node.type) {
      case "data":
        return evaluateDataNode(node, read, { now, clock });
      case "get": {
        if (node.shared) {
          if (!runtime.shared) throw new Error(t("wfe.sharedZone"));
          const shared = await runtime.shared.read(node.name);
          if (shared === undefined) throw new Error(t("wfe.varNotAssigned", { name: node.name }));
          return { value: shared };
        }
        if (!declaredVars[node.name]) throw new Error(t("wfe.varUndeclared", { name: node.name }));
        if (!(node.name in vars)) throw new Error(t("wfe.varNotAssigned", { name: node.name }));
        return { value: vars[node.name] };
      }
      case "vault": {
        if (!runtime.vault) throw new Error(t("wfe.vault.unavailable"));
        return evaluateVaultNode(node, read, runtime.vault);
      }
      case "account": {
        const accounts = runtime.loadComposioAccounts
          ? await runtime.loadComposioAccounts()
          : runtime.composioAccounts ?? [];
        const resolved = resolveComposioAccount({
          account: node.alias, toolkit: node.toolkit,
          accounts, aliases: runtime.composioAliases,
        });
        const accountId = resolved.accountId ?? node.alias ?? "";
        if (!accountId) throw new Error(t("wfe.composio.chooseAccount", { toolkit: node.toolkit }));
        return { account: accountId };
      }
      default:
        throw new Error(t("wfe.pureNoFlow", { id: node.id }));
    }
  }

  function pinTypeOf(node: WorkflowNode | undefined, key: string, direction: "input" | "output"): PinType {
    if (!node || key === DATA_INPUT) return pinType("Any");
    return dataPins(node, variableContext).find((pin) => pin.key === key && pin.direction === direction)?.type ?? pinType("Any");
  }

  /** Valor que llega por un cable de datos, ya convertido al tipo del pin de destino. */
  async function wiredValue(edge: WorkflowDataEdge): Promise<Value> {
    const source = graph.nodes.get(edge.from);
    const target = graph.nodes.get(edge.to);
    let read: Value | undefined;
    if (source && isPureNode(source)) {
      read = value(await pure.read(edge.from, edge.fromPin, edge.to));
    } else {
      const port = edge.fromPin.replace(/^data-/, "") as WorkflowPort;
      read = branchData.get(edge.from)?.[edge.fromPin] ?? produced.get(edge.from)?.[port];
    }
    if (!read) throw new Error(t("wfe.dataNotReady", { id: edge.to, pin: edge.toPin, source: source?.label ?? edge.from }));
    if (read.kind === "items") return read;
    const from = pinTypeOf(source, edge.fromPin, "output");
    const to = pinTypeOf(target, edge.toPin, "input");
    return value(coercePinValue(read.data, from, to, edge.toPin));
  }

  async function request(node: ToolNode, args: Record<string, unknown>): Promise<unknown> {
    if (++budget.used > budget.max) {
      throw new FatalRunError(t("wfe.maxRequests", { max: budget.max }));
    }
    return runtime.execute(node, args);
  }

  async function toolArgsFor(node: ToolNode, id: string, input: unknown): Promise<Record<string, unknown>> {
    const args = bindings(node.args, input, inputs, vars) as Record<string, unknown>;
    for (const pin of composioInputPins(runtime.toolSchema?.(node.tool), node.promoted)) {
      const edge = wiredInputs.get(`${id}:${pin.key}`);
      if (edge) args[pin.key] = (await wiredValue(edge)).data;
    }
    return args;
  }

  async function toolValue(
    node: ToolNode, id: string, input: unknown, record: (args: Record<string, unknown>) => void,
  ): Promise<unknown> {
    const args = await toolArgsFor(node, id, input);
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

  async function callValue(node: CallNode, item: unknown, nested: NestedTrace[], workflowId: string): Promise<unknown> {
    if (!runtime.call) throw new Error(t("wfe.noCalls"));
    const args = bindings(node.with ?? {}, item, inputs, vars) as Record<string, unknown>;
    let called: CallOutcome;
    try {
      called = await runtime.call(workflowId, args);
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
        ? t("wfe.outputMissing", { workflow: workflowId, output: node.output, names: names.join(", ") })
        : t("wfe.outputNone", { workflow: workflowId }));
    }
    return chosen.data;
  }

  /** Visita los nodos conectados a un puerto de flujo, en el orden del archivo. */
  async function visitPort(id: string, port: WorkflowPort, input: Value): Promise<void> {
    for (const edge of graph.outgoing.get(id) ?? []) {
      if (edge.port !== port) continue;
      runtime.transition?.(edge);
      await visit(edge.to, input);
    }
  }

  /** Cuerpo del ForEach explícito (P260): una pasada por elemento; `Break`/`Continue` paran o saltan. */
  async function runLoop(id: string, list: readonly unknown[]): Promise<void> {
    loops++;
    try {
      for (const [index, item] of list.entries()) {
        // Lo que dependa del elemento se recalcula en cada pasada.
        pure.reset();
        branchData.set(id, { item: value(item), index: value(index) });
        try {
          await visitPort(id, "body", value(item));
        } catch (error) {
          if (!(error instanceof LoopSignal)) throw error;
          if (error.kind === "break") break;
        }
      }
    } finally {
      loops--;
    }
  }

  /** Try / Catch (P260): un fallo de `try` sigue por `catch` con el mensaje; los límites no se capturan. */
  async function runTry(id: string, input: Value): Promise<void> {
    try {
      await visitPort(id, "try", input);
    } catch (error) {
      if (error instanceof LoopSignal || isFatal(error) || runtime.signal?.aborted) throw error;
      const message = error instanceof WorkflowNodeError ? `${error.node}: ${error.message}` : errorMessage(error);
      branchData.set(id, { error: value(message) });
      await visitPort(id, "catch", input);
    }
  }

  function loopList(node: WorkflowNode, data: unknown): unknown[] {
    if (!Array.isArray(data)) throw new Error(t("wfe.forNoList", { node: node.label ?? node.id }));
    if (data.length > MAX_WORKFLOW_ITEMS) throw new Error(t("wfe.maxItems", { max: MAX_WORKFLOW_ITEMS }));
    return data as unknown[];
  }

  /** Puerto de `Switch` para un valor: el caso igual (como texto) o `default`. */
  function switchPort(node: SwitchNode, data: unknown): WorkflowPort {
    if (data === undefined || data === null) return "default";
    if (typeof data !== "string" && typeof data !== "number") throw new Error(t("wfe.switchValue", { node: node.label ?? node.id }));
    const index = node.cases.findIndex((entry) => String(entry) === String(data));
    return index < 0 ? "default" : `case-${index}`;
  }

  async function visit(id: string, flowInput: Value): Promise<void> {
    const node = graph.nodes.get(id);
    if (!node) throw new Error(t("wfe.nodeMissing", { id }));
    ran.add(id);
    runtime.update(id, { status: "running" });
    const started = clock();
    let input = flowInput;
    let shownInput = preview(input.data);
    const nested: NestedTrace[] = [];
    const outputs: Outputs = {};
    const toolArgs: Record<string, unknown>[] = [];
    let count: number | undefined;
    let result: { node: WorkflowNode; data: unknown } | undefined;
    // Aviso que no corta la ejecución (P268: la salida no encaja con su tipo).
    let warning: string | undefined;
    // Ramas que se recorren tras marcar el nodo como hecho (ForEach, Try).
    let control: (() => Promise<void>) | undefined;
    let signal: LoopSignal | undefined;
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
      if (runtime.signal?.aborted) throw cancelled();
      if (++steps > MAX_WORKFLOW_STEPS) throw new FatalRunError(t("wfe.maxSteps", { max: MAX_WORKFLOW_STEPS }));
      // Un cable explícito a `data-in` sustituye al dato implícito del flujo.
      const wiredInput = wiredInputs.get(`${id}:${DATA_INPUT}`);
      if (wiredInput) {
        input = await wiredValue(wiredInput);
        shownInput = preview(input.data);
      }
      switch (node.type) {
        case "event":
          outputs.next = value(node.value);
          break;
        case "vault": {
          if (vaultSpec(node.op).pure || !runtime.vault) {
            if (!runtime.vault) throw new Error(t("wfe.vault.unavailable"));
            break;
          }
          const args: Record<string, unknown> = {};
          for (const pin of vaultSpec(node.op).inputs(node)) {
            const edge = wiredInputs.get(`${id}:${pin.key}`);
            const wired = edge ? (await wiredValue(edge)).data : undefined;
            const literal = wired !== undefined ? wired : node.values?.[pin.key] ?? pin.fallback;
            if (literal === undefined && !pin.optional) {
              throw new Error(t("wfe.vault.missingInput", { pin: vaultPinLabel(pin) }));
            }
            args[pin.key] = literal;
          }
          const written = await performVaultWrite(node, args, runtime.vault);
          outputs.next = value(written.flow ?? input.data);
          if (written.file) branchData.set(id, { file: value(written.file) });
          count = 1;
          break;
        }
        case "tool": {
          const record = (args: Record<string, unknown>): void => { toolArgs.push(args); };
          const wiredAccount = wiredInputs.get(`${id}:account`);
          const accountValue = wiredAccount ? (await wiredValue(wiredAccount)).data : node.account;
          const account = typeof accountValue === "string" ? accountValue : node.account;
          const running = account === node.account ? node : { ...node, account };
          if (input.kind === "items") {
            const batch: unknown[] = [];
            for (const entry of input.data) batch.push(await toolValue(running, id, entry, record));
            outputs.next = items(batch);
          } else {
            outputs.next = value(await toolValue(running, id, input.data, record));
          }
          branchData.set(id, {
            success: value(true),
            result: outputs.next ?? value(undefined),
            // Pines de campo del contrato (P268): `result.<campo>`.
            ...Object.fromEntries(toolOutputFields(runtime.toolOutputSchema?.(node.tool), Boolean(node.paginate))
              .map((field) => [`result.${field.key}`, value(getByPath(outputs.next?.data, field.key))])),
          });
          if (Array.isArray(outputs.next.data)) count = outputs.next.data.length;
          {
            const expected = toolOutputType(Boolean(node.paginate), runtime.toolOutputSchema?.(node.tool), node.output);
            if (outputMismatch(expected, outputs.next?.data)) {
              warning = t("wfe.outputTypeMismatch", { id: node.label ?? node.id, type: formatPinType(expected) });
            }
          }
          break;
        }
        case "provider": {
          // P272: el proveedor ejecuta; el núcleo solo resuelve sus pines.
          const spec = providerNodeFor(node.provider, node.op);
          if (!spec?.run) {
            throw new Error(t("wfe.providerNodeUnavailable", { provider: node.provider, op: node.op }));
          }
          const values: Record<string, unknown> = { ...node.values };
          for (const pin of spec.pins?.(node) ?? []) {
            if (pin.direction !== "input") continue;
            const edge = wiredInputs.get(`${id}:${pin.key}`);
            if (edge) values[pin.key] = (await wiredValue(edge)).data;
          }
          outputs.next = value(await spec.run(node, {
            values, item: input.data, request: runtime.http, allowWrites: runtime.httpWrites === true,
            mcpServers: runtime.mcpServers,
          }));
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
          // El pin Workflow manda si está cableado; si no, el id escrito (P262).
          const wiredWorkflow = wiredInputs.get(`${id}:workflow`);
          const chosen = wiredWorkflow ? (await wiredValue(wiredWorkflow)).data : node.workflow;
          if (typeof chosen !== "string" || !chosen.trim()) throw new Error(t("wfe.vault.workflowMissing", { id: node.label ?? id }));
          const workflowId = chosen.trim();
          if (input.kind === "items") {
            const batch: unknown[] = [];
            for (const entry of input.data) batch.push(await callValue(node, entry, nested, workflowId));
            outputs.next = items(batch);
          } else {
            outputs.next = value(await callValue(node, input.data, nested, workflowId));
          }
          if (Array.isArray(outputs.next.data)) count = outputs.next.data.length;
          break;
        }
        case "for": {
          if (node.mode === "each") {
            // ForEach explícito (P260): pin `list`, el lote que llega o la ruta sobre el dato.
            const wiredList = wiredInputs.get(`${id}:list`);
            let list: unknown[];
            if (wiredList) list = loopList(node, (await wiredValue(wiredList)).data);
            else if (input.kind === "items") list = loopList(node, input.data);
            else {
              const found = resolveCollection(input.data, node.path);
              if (!found) throw new Error(t("wfe.forNoList", { node: node.label ?? id }));
              list = loopList(node, found.items);
            }
            count = list.length;
            control = async () => {
              await runLoop(id, list);
              outputs.completed = value(list);
            };
            break;
          }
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
          // Valor por cable (P257) o escrito en `value` (con `{{item}}`, `{{vars.x}}`…).
          const wiredSet = wiredInputs.get(`${id}:value`);
          const assigned = wiredSet
            ? (await wiredValue(wiredSet)).data
            : bindings(node.value, input.data, inputs, vars);
          if (node.shared) {
            if (!runtime.shared) throw new Error(t("wfe.sharedZone"));
            await runtime.shared.write(node.name, assigned);
            outputs.next = value(assigned);
            count = 1;
            break;
          }
          const spec = declaredVars[node.name];
          if (!spec) throw new Error(t("wfe.varUndeclared", { name: node.name }));
          if (spec.legacy) vars[node.name] = validateWorkflowInput(node.name, spec.legacy, assigned);
          else if (pinValueMatches(spec.type, assigned)) vars[node.name] = assigned;
          else throw new Error(t("wfe.varType", { name: node.name, type: formatPinType(spec.type) }));
          outputs.next = value(vars[node.name]);
          count = 1;
          break;
        }
        case "if": {
          // P260: un `Boolean` conectado al pin `condition` decide la rama.
          const wiredCondition = wiredInputs.get(`${id}:condition`);
          if (wiredCondition) {
            const decided = (await wiredValue(wiredCondition)).data;
            if (typeof decided !== "boolean") throw new Error(t("wfe.ifCondition", { node: node.label ?? id }));
            outputs[decided ? "true" : "false"] = input;
            const size = input.kind === "items" ? input.data.length : 1;
            count = decided ? size : 0;
            break;
          }
          const wiredThreshold = wiredInputs.get(`${id}:threshold`);
          const condition = wiredThreshold ? { ...node, value: (await wiredValue(wiredThreshold)).data } : node;
          if (input.kind === "items") {
            const yes: unknown[] = [];
            const no: unknown[] = [];
            for (const entry of input.data) (matches(condition, entry, now, inputs, vars) ? yes : no).push(entry);
            outputs.true = items(yes);
            outputs.false = items(no);
            count = yes.length;
          } else {
            const yes = matches(condition, input.data, now, inputs, vars);
            outputs[yes ? "true" : "false"] = input;
            count = yes ? 1 : 0;
          }
          break;
        }
        case "switch": {
          const wiredSwitch = wiredInputs.get(`${id}:value`);
          if (wiredSwitch) {
            outputs[switchPort(node, (await wiredValue(wiredSwitch)).data)] = input;
          } else if (input.kind === "items") {
            // Lote: cada elemento va a su caso, como el `if` reparte entre Sí y No.
            const groups = new Map<WorkflowPort, unknown[]>(flowOutputs(node).map((output) => [output.port, []]));
            for (const entry of input.data) groups.get(switchPort(node, getByPath(entry, node.path)))?.push(entry);
            for (const [port, group] of groups) outputs[port] = items(group);
          } else {
            outputs[switchPort(node, getByPath(input.data, node.path))] = input;
          }
          count = 1;
          break;
        }
        case "sequence":
          for (const output of flowOutputs(node)) outputs[output.port] = input;
          count = node.count;
          break;
        case "delay": {
          const wiredMs = wiredInputs.get(`${id}:ms`);
          const ms = wiredMs ? delayMs((await wiredValue(wiredMs)).data, node.label ?? id) : node.ms ?? DEFAULT_DELAY_MS;
          await (runtime.wait ?? wait)(ms, runtime.signal);
          outputs.next = input;
          count = 1;
          break;
        }
        case "break":
        case "continue":
          if (!loops) throw new Error(t("wfe.loopOnly", { id: node.label ?? id }));
          signal = new LoopSignal(node.type);
          break;
        case "try":
          control = async () => {
            await runTry(id, input);
            outputs.completed = input;
          };
          break;
        case "print":
          result = { node, data: printData(node, input.data) };
          if (Array.isArray(result.data)) count = result.data.length;
          break;
        case "notice": {
          const wiredMessage = wiredInputs.get(`${id}:message`);
          const text = wiredMessage ? (await wiredValue(wiredMessage)).data : node.message;
          const message = typeof text === "string" ? text
            : text === undefined || text === null ? "" : JSON.stringify(text) ?? "";
          runtime.notice?.(message);
          result = { node, data: message };
          outputs.next = input;
          count = 1;
          break;
        }
        case "return":
          results.set(node.name, { node, data: input.data });
          outputs.next = input;
          if (Array.isArray(input.data)) count = input.data.length;
          break;
      }
    } catch (error) {
      runtime.update(id, { status: "error", message: errorMessage(error), trace: trace() });
      throw new WorkflowNodeError(errorMessage(error), node.label ?? node.id, isFatal(error));
    }
    runtime.update(id, { status: "done", count, result, trace: trace(), ...(warning ? { warning } : {}) });
    produced.set(id, outputs);
    if (signal) throw signal;
    if (control) await control();
    // Salidas en el orden del nodo (Sequence: paso 1, 2…); dentro de cada una, el del archivo.
    const order = flowOutputs(node).map((output) => output.port);
    const edges = [...graph.outgoing.get(id) ?? []].sort((a, b) => order.indexOf(a.port) - order.indexOf(b.port));
    for (const edge of edges) {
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
