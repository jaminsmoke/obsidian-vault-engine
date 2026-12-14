import { requestUrl, type App } from "obsidian";
import type { ComposioTool } from "../../../../integrations/others/composio/client";
import { executionErrorMessage, isExecutionFailed } from "../../../../integrations/others/composio/execution/execution";
import { runDataviewQuery } from "../../../../integrations/obsidian/dataview";
import { createNoteFromTemplate } from "../../../../integrations/obsidian/templater";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkpageOpening } from "../../../workpages/open-context";
import type { WorkflowHost } from "../../host";
import type { WorkflowEdge, WorkflowGraph } from "../../kismet/document/graph";
import { isAutomaticEventKind } from "../../kismet/nodes/families/event/presentation";
import { isWorkflowReadTool, isWorkflowWriteTool } from "../../kismet/nodes/families/call/read-tools";
import { resolveComposioAccount, type ConnectedAccountRef } from "../../kismet/nodes/families/call/composio-pins";
import type { EventKind } from "../../kismet/nodes/types";
import type { WorkflowTarget } from "../../registry/entries";
import { allowsPageOpen, assertExplicitTemplateRun } from "../triggers/trigger-policy";
import { sharedAccess, sharedZoneOf, type SharedAccess } from "../shared-variables";
import { HTTP_MAX_TEXT } from "../../kismet/nodes/providers/http";
import { readMcpServers } from "../../kismet/nodes/providers/mcp";
import { enterCall, type CallFrame } from "./calls";
import { assertLogicalCallAllowed } from "./logical-access";
import {
  runWorkflow, type CallOutcome, type RequestBudget, type WorkflowNodeState, type WorkflowResult,
} from "./run";
import { NestedCallError, preview, trimNestedNodes, type NestedTrace } from "./trace";
import { ConfirmMessageModal } from "../../../../ui/modals";
import { vaultBrowseFor } from "./vault/catalog";
import type { VaultBrowse } from "./vault/model";

/** Estado compartido por una ejecución y sus llamadas anidadas. */
export type Execution = {
  path: string;
  origin: string;
  opening?: WorkpageOpening;
  startKind: EventKind;
  /** Aviso de Obsidian del nodo `Notice`; el controlador decide si se muestra (P267). */
  notice?: (text: string) => void;
  confirmWrite: boolean;
  assertScope: () => void;
  budget: RequestBudget;
  stack: CallFrame[];
  tools: Map<string, ComposioTool>;
  graphs: Map<string, WorkflowGraph>;
  update: (id: string, state: WorkflowNodeState) => void;
  transition?: (edge: WorkflowEdge) => void;
  /** Se aborta al detener la ejecución o descargar el plugin (P260). */
  signal?: AbortSignal;
};

/** Lo que la ejecución necesita del controlador: plugin, registro y lectura de grafos. */
export type ExecutionHost = {
  plugin: WorkflowHost;
  locate: (workflow: string) => Promise<WorkflowTarget>;
  readGraph: (path: string) => Promise<WorkflowGraph>;
};

class DeleteConfirm extends ConfirmMessageModal {
  private settled = false;

  constructor(app: App, message: string, private readonly done: (accepted: boolean) => void) {
    super(app, t("wf.vault.deleteTitle"), message, t("wf.vault.deleteConfirm"), () => {
      this.settled = true;
      done(true);
    }, true);
  }

  override onClose(): void {
    super.onClose();
    if (!this.settled) this.done(false);
  }
}

function vaultForRun(plugin: ExecutionHost["plugin"], execution: Execution): VaultBrowse {
  const browse = vaultBrowseFor(plugin.app, execution.path, plugin.projectVault);
  browse.allowWrite = plugin.settings.allowVaultWrite === true;
  // Los eventos automáticos no tienen diálogo: sin `confirm: false` el borrado se niega.
  if (execution.startKind === "manual" && !execution.opening) {
    browse.confirm = (message) => new Promise((resolve) => {
      new DeleteConfirm(plugin.app, message, resolve).open();
    });
  }
  return browse;
}

/** Variables compartidas de la zona del workflow; escribe solo con el ajuste activo (P271). */
function sharedForRun(plugin: ExecutionHost["plugin"], execution: Execution): SharedAccess | undefined {
  const zone = sharedZoneOf(execution.path);
  if (!zone) return undefined;
  return sharedAccess(plugin.app.vault.adapter, zone, plugin.settings.allowVaultWrite === true);
}

/** Ejecuta un grafo conectando tools, Dataview, Templater y llamadas a otros workflows. */
export function runGraph(
  host: ExecutionHost,
  graph: WorkflowGraph,
  startId: string,
  params: Record<string, unknown> | undefined,
  execution: Execution,
): Promise<Map<string, WorkflowResult>> {
  const { plugin } = host;
  const client = plugin.client;
  let accounts: Promise<ConnectedAccountRef[]> | undefined;
  const loadAccounts = (): Promise<ConnectedAccountRef[]> => {
    accounts ??= client.listConnectedAccounts()
      .then((items) => items.map((item) => ({
        id: item.id, toolkit: item.toolkit?.slug, alias: item.alias ?? undefined,
      })))
      .catch(() => []);
    return accounts;
  };
  return runWorkflow(graph, startId, {
    update: execution.update,
    transition: execution.transition,
    budget: execution.budget,
    signal: execution.signal,
    notice: execution.notice,
    execute: async (node, args) => {
      execution.assertScope();
      let tool = execution.tools.get(node.tool);
      if (!tool) {
        tool = await client.getTool(node.tool);
        execution.tools.set(node.tool, tool);
      }
      assertToolAllowed(plugin, tool, node.tool, execution);
      execution.assertScope();
      const known = await loadAccounts();
      const account = known.length || node.account
        ? resolveComposioAccount({
          account: node.account, toolkit: node.toolkit ?? tool.toolkit?.slug, accounts: known,
          aliases: plugin.settings.composioAccountAliases,
        }).accountId
        : node.account;
      const response = await client.execute(node.tool, args, account, {
        origin: "workflow",
        notePath: execution.path,
      });
      execution.assertScope();
      if (isExecutionFailed(response)) throw new Error(executionErrorMessage(response));
      return response.data ?? response;
    },
    call: (workflow, inputs) => callWorkflow(host, workflow, inputs, execution),
    dataview: async (query, limit, origin) => {
      execution.assertScope();
      try {
        const rows = await runDataviewQuery(plugin.app, plugin.settings, query, {
          limit,
          origin: origin ?? execution.origin,
        });
        recordLocal(plugin, "dataview", "ok", execution.path);
        return rows;
      } catch (error) {
        recordLocal(plugin, "dataview", "error", execution.path);
        throw error;
      }
    },
    http: plugin.settings.allowHttp === true
      ? async (request) => {
        const response = await requestUrl({
          url: request.url,
          method: request.method,
          headers: request.headers,
          body: request.body,
          throw: false,
        });
        const text = response.text.length > HTTP_MAX_TEXT
          ? response.text.slice(0, HTTP_MAX_TEXT)
          : response.text;
        return { status: response.status, headers: response.headers, text };
      }
      : undefined,
    httpWrites: plugin.settings.allowHttpWrite === true,
    mcpServers: () => (plugin.settings.allowMcp === true
      ? readMcpServers(plugin.settings.mcpServers, plugin.settings.mcpTokens)
      : []),
    vault: vaultForRun(plugin, execution),
    shared: sharedForRun(plugin, execution),
    toolSchema: (slug) => plugin.tools.find((tool) => tool.slug === slug)?.input_parameters,
    toolOutputSchema: (slug) => plugin.tools.find((tool) => tool.slug === slug)?.output_parameters,
    loadComposioAccounts: loadAccounts,
    composioAliases: plugin.settings.composioAccountAliases,
    templater: async (node, item, inputs) => {
      execution.assertScope();
      assertExplicitTemplateRun(execution.opening, execution.startKind);
      try {
        const path = await createNoteFromTemplate(plugin.app, plugin.settings, {
          template: node.template,
          folder: node.folder,
          name: node.name,
          open: node.open,
          item,
          vars: inputs,
        });
        recordLocal(plugin, "templater", "ok", execution.path, node.label);
        return path;
      } catch (error) {
        recordLocal(plugin, "templater", "error", execution.path, node.label);
        throw error;
      }
    },
  }, params);
}

/** Lectura siempre; escritura solo manual, confirmada y con el ajuste activo (P118). */
function assertToolAllowed(plugin: WorkflowHost, tool: ComposioTool, slug: string, execution: Execution): void {
  if (isWorkflowReadTool(tool)) return;
  if (!isWorkflowWriteTool(tool)) throw new Error(t("wfe.needReadLabel", { tool: slug }));
  if (!plugin.settings.allowWriteActions) {
    throw new Error(t("wfe.writeDisabled", { tool: slug }));
  }
  if (execution.opening || isAutomaticEventKind(execution.startKind)) {
    throw new Error(t("wfe.writeNoPageOpen", { tool: slug }));
  }
  if (execution.startKind !== "manual") {
    throw new Error(t("wfe.writeManualOnly", { tool: slug }));
  }
  if (!execution.confirmWrite) {
    throw new Error(t("wfe.writeNeedsConfirm", { tool: slug }));
  }
}

/** Registra un nodo local (Dataview/Templater); sin consultas ni rutas en el texto copiado. */
function recordLocal(
  plugin: WorkflowHost,
  kind: "dataview" | "templater",
  status: "ok" | "error",
  notePath: string,
  label?: string,
): void {
  plugin.executionLog.record({
    tool: label?.trim() || kind,
    kind,
    status,
    origin: "workflow",
    notePath,
  });
}

/** Nodo `call`: ejecuta otro workflow y devuelve sus resultados con una traza resumida. */
async function callWorkflow(
  host: ExecutionHost, workflow: string, params: Record<string, unknown>, execution: Execution,
): Promise<CallOutcome> {
  execution.assertScope();
  const target = await host.locate(workflow);
  assertLogicalCallAllowed(execution.path, target.path, host.plugin.projectVault);
  if (execution.opening && !allowsPageOpen(execution.opening, target.path, host.plugin.settings)) {
    throw new Error(t("wfe.pageOpenDenied"));
  }
  const stack = enterCall(execution.stack, { key: `${target.path}#${target.event}`, name: workflow });
  let graph = execution.graphs.get(target.path);
  if (!graph) {
    graph = await host.readGraph(target.path);
    execution.graphs.set(target.path, graph);
  }
  execution.assertScope();
  // Un flujo llamado no publica Base; su traza sí se guarda para el panel Details.
  const states = new Map<string, WorkflowNodeState>();
  const describe = (error?: string): NestedTrace => {
    const nodes = [...states].flatMap(([id, state]) => {
      const node = graph.nodes.get(id);
      if (!node) return [];
      return [{
        id, label: node.label, type: node.type,
        error: state.status === "error" ? state.message : undefined,
        trace: state.status === "done" || state.status === "error" ? state.trace : undefined,
      }];
    });
    const visible = trimNestedNodes(nodes);
    return {
      workflow,
      params: preview(params).value,
      error,
      nodes: visible.nodes,
      totalNodes: visible.totalNodes,
    };
  };
  try {
    const results = await runGraph(host, graph, target.event, params, {
      ...execution, stack, transition: undefined, update: (id, state) => { states.set(id, state); },
    });
    return { results, trace: describe() };
  } catch (error) {
    throw new NestedCallError(errorMessage(error), describe(errorMessage(error)));
  }
}
