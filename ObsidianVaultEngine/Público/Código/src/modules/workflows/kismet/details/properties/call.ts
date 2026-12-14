import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { runDataviewQuery } from "../../../../../integrations/obsidian/dataview";
import { resolveInputs } from "../../../engine/run/inputs";
import { interpolateInputs } from "../../../engine/run/values";
import { WorkflowOutput } from "../../../cards/card/output";
import { formatInputSpec, validateCallContract, type CallContract } from "../../nodes/families/call/contract";
import { parseDataviewSettings } from "../../nodes/families/call/parse";
import { composioOptionalKeys, inferOutputType, staleArgKeys } from "../../nodes/families/call/composio-pins";
import { isWorkflowWriteTool, workflowSelectableTools } from "../../nodes/families/call/read-tools";
import type { CallNode, DataviewNode, TemplaterNode, ToolNode } from "../../nodes/types";
import {
  codeControl, numberControl, pathControl, selectControl, textControl, toggleControl,
} from "../ui/controls";
import { el } from "../ui/dom";
import { detailBlock } from "../ui/block";
import { detailInfo } from "../ui/row";
import { detailSection } from "../ui/section";
import { callDestinationProperty } from "./call-destination";
import { sectionKey, type PropertyContext } from "./context";
import { mapArray } from "./collections";
import { actionRow, hint, property } from "./field";
import { patchForKey } from "../../nodes/defaults";

function dataSection(parent: HTMLElement, context: PropertyContext): HTMLElement {
  return detailSection(parent, { key: sectionKey(context, "data"), title: t("wf.details.section.data"), memory: context.memory }).body;
}

function toolProperties(body: HTMLElement, parent: HTMLElement, context: PropertyContext & { node: ToolNode }): void {
  const { node, plugin } = context;
  const tools = new Map<string, string>();
  for (const tool of workflowSelectableTools(plugin.tools, plugin.settings.allowWriteActions)) {
    const base = tool.name && tool.name !== tool.slug ? `${tool.name} (${tool.slug})` : tool.slug;
    tools.set(tool.slug, isWorkflowWriteTool(tool) ? `${base} · ${t("wf.toolWrites")}` : base);
  }
  if (!tools.has(node.tool)) tools.set(node.tool, node.tool);
  property<string>(body, context, {
    key: "tool", label: t("wf.details.tool"), noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: node.tool, onCommit: commit, choices: [...tools].sort((a, b) => a[1].localeCompare(b[1])),
    }),
  });
  property(body, context, {
    key: "account", label: t("wf.details.account"),
    control: (cell, commit) => textControl(cell, { value: node.account, onCommit: commit }),
  });
  if (plugin.tools.length === 0) hint(body, t("wf.details.toolsHint"));
  const catalog = plugin.tools.find((tool) => tool.slug === node.tool);
  if (!catalog) hint(body, t("wf.composio.schemaMissing"));
  else if (isWorkflowWriteTool(catalog)) hint(body, t("wf.composio.writes"));
  const stale = staleArgKeys(node.args, catalog?.input_parameters);
  if (stale.length) hint(body, t("wf.composio.schemaStale", { keys: stale.join(", ") }));
  property(body, context, {
    key: "toolkit", label: t("wf.details.toolkit"),
    control: (cell, commit) => textControl(cell, { value: node.toolkit ?? catalog?.toolkit?.slug ?? "", onCommit: commit }),
    toYaml: (value) => value.trim() || undefined,
  });
  // Salida (P268): tipo del pin `result`; vacío deja el contrato de la acción.
  property<string>(body, context, {
    key: "output", label: t("wf.field.output"), help: t("wf.details.outputHelp"),
    control: (cell, commit) => textControl(cell, {
      value: node.output, placeholder: "Object", onCommit: commit,
    }),
    toYaml: (text) => text.trim() || undefined,
  });
  // Inferencia (P268): la salida de la última ejecución se guarda con un clic.
  const inferred = inferOutputType(context.lastData);
  if (inferred) {
    actionRow(body, context, {
      key: "output.infer", label: t("wf.details.outputInfer"),
      button: t("wf.details.outputInferButton", { type: inferred }),
      onClick: () => { void context.commit({ output: inferred }); },
    });
  }
  for (const key of composioOptionalKeys(catalog?.input_parameters)) {
    property<boolean>(body, context, {
      key: `promoted.${key}`, label: `${key} · ${t("wf.composio.promote")}`,
      control: (cell, commit) => toggleControl(cell, { value: node.promoted?.includes(key) === true, onCommit: commit }),
      patch: (on) => {
        const next = new Set(node.promoted ?? []);
        if (on) next.add(key);
        else next.delete(key);
        return { promoted: next.size ? [...next] : undefined };
      },
    });
  }

  const data = dataSection(parent, context);
  mapArray(data, context, {
    key: sectionKey(context, "args"), title: t("wf.details.args"), value: node.args,
    save: (args) => context.commit({ args }),
  });
  const paging = detailBlock(data, {
    key: sectionKey(context, "paginate"), label: t("wf.details.section.paginate"), open: false, memory: context.memory,
  });
  // Sin `path` no hay paginación: vaciarlo quita el bloque entero.
  property<string>(paging.children, context, {
    key: "paginate.path", label: t("wf.field.path"), help: t("wf.details.paginateHelp"),
    control: (cell, commit) => textControl(cell, { value: node.paginate?.path, placeholder: t("wf.details.paginatePath"), onCommit: commit }),
    patch: (text) => text.trim()
      ? patchForKey(context.raw, "paginate.path", text.trim())
      : { paginate: undefined },
  });
  if (!node.paginate) return;
  property(paging.children, context, {
    key: "paginate.pageSize", label: t("wf.field.pageSize"),
    control: (cell, commit) => numberControl(cell, { value: node.paginate?.pageSize, min: 1, max: 100, onCommit: commit }),
  });
  property(paging.children, context, {
    key: "paginate.maxPages", label: t("wf.field.maxPages"),
    control: (cell, commit) => numberControl(cell, { value: node.paginate?.maxPages, min: 1, max: 20, onCommit: commit }),
  });
}

/** Contrato del workflow destino como filas de solo lectura `Nombre | valor`. */
function contractRows(parent: HTMLElement, contract: CallContract): void {
  parent.replaceChildren();
  const row = (key: string, label: string, text: string) => detailInfo(parent, { key: `contract.${key}`, label, text });
  if (contract.status !== "ok") {
    row("status", t("wf.details.contractStatus"), contract.message ?? t("wf.details.contractMissing"));
    hint(parent, t("wf.details.contractKeepRef"));
    return;
  }
  if (contract.path) row("file", t("wf.details.file"), `${contract.path}${contract.event ? ` · ${contract.event}` : ""}`);
  const inputs = Object.keys(contract.inputs);
  row("inputs", t("wf.details.contractInputs"), inputs.length
    ? inputs.map((name) => `${name}: ${formatInputSpec(contract.inputs[name])}`).join(" · ")
    : t("wf.details.contractNoInputs"));
  row("outputs", t("wf.details.contractOutputs"), contract.outputs.length ? contract.outputs.join(" · ") : t("wf.details.contractNoOutputs"));
  if (contract.unnamedReturns > 0) hint(parent, t("wf.details.contractUnnamed", { count: String(contract.unnamedReturns) }));
  hint(parent, t("wf.details.contractEmptyOutput"));
}

function workflowCallProperties(body: HTMLElement, parent: HTMLElement, context: PropertyContext & { node: CallNode }): void {
  const { node, plugin } = context;
  /** Valida `with` y `output` contra el contrato del workflow destino. */
  const checked = async (workflow: string, withValues: Record<string, unknown> | undefined, output: string | undefined) => {
    const contract = await plugin.workflows.resolveCallContract(workflow);
    const issues = validateCallContract(contract, Object.keys(withValues ?? {}), output);
    if (issues.unknownWith.length) {
      throw new Error(t("wf.details.contractUnknownWith", { key: issues.unknownWith[0], workflow, id: node.id }));
    }
    if (issues.unknownOutput) {
      throw new Error(t("wf.details.contractUnknownOutput", { output: issues.unknownOutput, workflow, id: node.id }));
    }
  };
  property(body, context, {
    key: "workflow", noReset: true,
    control: (cell, commit) => textControl(cell, { value: node.workflow, placeholder: t("wf.details.workflowIdPlaceholder"), onCommit: commit }),
    toYaml: async (text) => {
      const workflow = text.trim();
      await checked(workflow, node.with, node.output);
      return workflow;
    },
  });
  property(body, context, {
    key: "output", label: t("wf.details.output"),
    control: (cell, commit) => textControl(cell, { value: node.output, placeholder: t("wf.details.outputPlaceholder"), onCommit: commit }),
    toYaml: async (text) => {
      const output = text.trim() || undefined;
      await checked(node.workflow, node.with, output);
      return output;
    },
  });

  const data = dataSection(parent, context);
  mapArray(data, context, {
    key: sectionKey(context, "with"), title: t("wf.details.with"), value: node.with,
    save: async (values) => {
      const next = Object.keys(values).length ? values : undefined;
      await checked(node.workflow, next, node.output);
      await context.commit({ with: next });
    },
  });
  const contract = detailBlock(data, {
    key: sectionKey(context, "contract"), label: t("wf.details.contract"), open: false, memory: context.memory,
  });
  void plugin.workflows.resolveCallContract(node.workflow).then((found) => contractRows(contract.children, found));
}

function dataviewProperties(body: HTMLElement, context: PropertyContext & { node: DataviewNode }): void {
  const { node, plugin } = context;
  property(body, context, {
    key: "query", label: t("wf.details.query"), tall: true, noReset: true,
    control: (cell, commit) => codeControl(cell, { value: node.query, placeholder: t("wf.details.queryPlaceholder"), rows: 4, onCommit: commit }),
  });
  property(body, context, {
    key: "limit", label: t("wf.details.limit"),
    control: (cell, commit) => numberControl(cell, { value: node.limit, min: 1, max: 2000, onCommit: commit }),
  });
  property(body, context, {
    key: "origin", label: t("wf.details.origin"),
    control: (cell, commit) => textControl(cell, { value: node.origin, placeholder: t("wf.details.originPlaceholder"), onCommit: commit }),
  });
  const { row, button: test } = actionRow(body, context, {
    key: "test", label: t("wf.details.testLabel"), button: t("wf.details.testQuery"),
    onClick: () => {
      void (async () => {
        test.disabled = true;
        status.textContent = t("wf.details.testing");
        preview.replaceChildren();
        try {
          const settings = parseDataviewSettings({ query: node.query, limit: node.limit, origin: node.origin }, node.id);
          const inputs = context.start ? resolveInputs(context.start, {}) : {};
          const rows = await runDataviewQuery(plugin.app, plugin.settings, interpolateInputs(settings.query, inputs), {
            limit: settings.limit,
            origin: settings.origin ? interpolateInputs(settings.origin, inputs) : context.path,
          });
          new WorkflowOutput().renderValue(preview, rows);
          status.textContent = t("wf.details.testOk", { count: rows.length });
        } catch (error) {
          status.textContent = errorMessage(error);
        } finally {
          test.disabled = false;
        }
      })();
    },
  });
  const status = el(row.value, "span", { cls: "ve-details-note", attr: { role: "status" } });
  const preview = el(detailInfo(body, { key: "preview", label: t("wf.details.preview") }).value, "div", { cls: "ve-workflow-dataview-preview" });
}

function templaterProperties(body: HTMLElement, context: PropertyContext & { node: TemplaterNode }): void {
  const { node, plugin } = context;
  const notes = plugin.app.vault.getMarkdownFiles().map((file) => file.path).sort().slice(0, 500);
  const folders = plugin.app.vault.getAllFolders().map((folder) => folder.path).sort().slice(0, 500);
  property(body, context, {
    key: "template", noReset: true,
    control: (cell, commit) => pathControl(cell, {
      value: node.template, placeholder: t("wf.details.templatePlaceholder"), suggestions: notes, onCommit: commit,
    }),
  });
  property(body, context, {
    key: "folder", control: (cell, commit) => pathControl(cell, { value: node.folder, suggestions: folders, onCommit: commit }),
  });
  property(body, context, {
    key: "name", control: (cell, commit) => textControl(cell, { value: node.name, onCommit: commit }),
  });
  property<boolean>(body, context, {
    key: "open", label: t("wf.details.openAfterCreate"),
    control: (cell, commit) => toggleControl(cell, { value: Boolean(node.open), label: t("wf.details.openAfterCreate"), onCommit: commit }),
    toYaml: (on) => on ? true : undefined,
  });
}

/**
 * Propiedades del proveedor (P263): el recurso del nodo y, después, «Datos»
 * con argumentos, paginación, entradas y contrato. Cambiar de destino queda
 * en una sección plegada de migración.
 */
function providerSection(type: PropertyContext["node"]["type"]): string {
  switch (type) {
    case "tool":
    case "account": return t("wf.family.composio");
    case "dataview": return t("wf.family.dataview");
    case "templater": return t("wf.family.templater");
    case "call": return t("wf.family.vault");
    default: return t("wf.details.section.call");
  }
}

export function callProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  const section = detailSection(parent, { key: "call:target", title: providerSection(node.type), memory: context.memory });
  switch (node.type) {
    case "tool":
      toolProperties(section.body, parent, { ...context, node });
      break;
    case "account":
      property(section.body, context, {
        key: "toolkit", label: t("wf.details.toolkit"), noReset: true,
        control: (cell, commit) => textControl(cell, { value: node.type === "account" ? node.toolkit : "", onCommit: commit }),
      });
      property(section.body, context, {
        key: "alias", label: t("wf.composio.pin.account"),
        control: (cell, commit) => textControl(cell, { value: node.type === "account" ? node.alias ?? "" : "", onCommit: commit }),
        toYaml: (value) => value.trim() || undefined,
      });
      break;
    case "call":
      workflowCallProperties(section.body, parent, { ...context, node });
      break;
    case "dataview":
      dataviewProperties(section.body, { ...context, node });
      break;
    case "templater":
      templaterProperties(section.body, { ...context, node });
      break;
    default:
      break;
  }
  // Plegado: no es el flujo principal. Conserva id, etiqueta y posición al migrar (P263).
  const migration = detailSection(parent, {
    key: "call:migration", title: t("wf.details.section.migration"), open: false, memory: context.memory,
  });
  callDestinationProperty(migration.body, context);
}
