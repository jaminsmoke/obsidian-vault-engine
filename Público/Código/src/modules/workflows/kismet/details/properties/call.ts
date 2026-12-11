import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { runDataviewQuery } from "../../../../../integrations/obsidian/dataview";
import { resolveInputs } from "../../../engine/run/inputs";
import { interpolateInputs } from "../../../engine/run/values";
import { WorkflowOutput } from "../../../panels/card/output";
import { formatInputSpec, validateCallContract, type CallContract } from "../../nodes/families/call/contract";
import { parseDataviewSettings } from "../../nodes/families/call/parse";
import { isWorkflowWriteTool, workflowSelectableTools } from "../../nodes/families/call/read-tools";
import type { CallNode, DataviewNode, TemplaterNode, ToolNode } from "../../nodes/types";
import {
  codeControl, numberControl, pathControl, selectControl, textControl, toggleControl,
} from "../ui/controls";
import { el } from "../ui/dom";
import { detailSection } from "../ui/section";
import { callDestinationProperty } from "./call-destination";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property, sectionButton } from "./field";
import { yamlObject } from "./patch";
import { patchForKey } from "../../nodes/defaults";

function yamlText(context: PropertyContext, value: unknown): string {
  return value === undefined || (typeof value === "object" && value !== null && !Object.keys(value).length)
    ? "" : context.stringifyYaml(value).trimEnd();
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
    key: "tool", noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: node.tool, onCommit: commit, choices: [...tools].sort((a, b) => a[1].localeCompare(b[1])),
    }),
  });
  if (plugin.tools.length === 0) hint(body, t("wf.details.toolsHint"));
  property(body, context, {
    key: "account", label: t("wf.details.account"),
    control: (cell, commit) => textControl(cell, { value: node.account, onCommit: commit }),
  });
  property(body, context, {
    key: "args", wide: true, noReset: true,
    control: (cell, commit) => codeControl(cell, { value: yamlText(context, node.args), rows: 4, onCommit: commit }),
    toYaml: (text) => yamlObject(text, context.parseYaml, t("wfe.argsObject", { id: node.id })) ?? {},
  });

  const paging = detailSection(parent, {
    key: sectionKey(context, "paginate"), title: t("wf.details.section.paginate"), open: Boolean(node.paginate), memory: context.memory,
  });
  // Sin `path` no hay paginación: vaciarlo quita el bloque entero.
  property<string>(paging.body, context, {
    key: "paginate.path", label: t("wf.details.paginate"), help: t("wf.details.paginateHelp"),
    control: (cell, commit) => textControl(cell, { value: node.paginate?.path, placeholder: t("wf.details.paginatePath"), onCommit: commit }),
    patch: (text) => text.trim()
      ? patchForKey(context.raw, "paginate.path", text.trim())
      : { paginate: undefined },
  });
  if (!node.paginate) return;
  property(paging.body, context, {
    key: "paginate.pageSize", label: t("wf.field.pageSize"),
    control: (cell, commit) => numberControl(cell, { value: node.paginate?.pageSize, min: 1, max: 100, onCommit: commit }),
  });
  property(paging.body, context, {
    key: "paginate.maxPages", label: t("wf.field.maxPages"),
    control: (cell, commit) => numberControl(cell, { value: node.paginate?.maxPages, min: 1, max: 20, onCommit: commit }),
  });
}

function contractPanel(parent: HTMLElement, contract: CallContract): void {
  parent.replaceChildren();
  const line = (text: string) => el(parent, "div", { cls: "ve-details-note", text });
  if (contract.status !== "ok") {
    line(contract.message ?? t("wf.details.contractMissing"));
    line(t("wf.details.contractKeepRef"));
    return;
  }
  if (contract.path) line(`${contract.path}${contract.event ? ` · ${contract.event}` : ""}`);
  const inputs = Object.keys(contract.inputs);
  line(`${t("wf.details.contractInputs")}: ${inputs.length
    ? inputs.map((name) => `${name}: ${formatInputSpec(contract.inputs[name])}`).join(" · ")
    : t("wf.details.contractNoInputs")}`);
  line(`${t("wf.details.contractOutputs")}: ${contract.outputs.length ? contract.outputs.join(" · ") : t("wf.details.contractNoOutputs")}`);
  if (contract.unnamedReturns > 0) line(t("wf.details.contractUnnamed", { count: String(contract.unnamedReturns) }));
  line(t("wf.details.contractEmptyOutput"));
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
  property(body, context, {
    key: "with", wide: true,
    control: (cell, commit) => codeControl(cell, { value: yamlText(context, node.with), rows: 3, onCommit: commit }),
    toYaml: async (text) => {
      const values = yamlObject(text, context.parseYaml, t("wfe.withObject", { id: node.id }));
      await checked(node.workflow, values, node.output);
      return values;
    },
  });
  const contract = detailSection(parent, { key: sectionKey(context, "contract"), title: t("wf.details.contract"), memory: context.memory });
  void plugin.workflows.resolveCallContract(node.workflow).then((found) => contractPanel(contract.body, found));
}

function dataviewProperties(body: HTMLElement, context: PropertyContext & { node: DataviewNode }): void {
  const { node, plugin } = context;
  property(body, context, {
    key: "query", label: t("wf.details.query"), wide: true, noReset: true,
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
  const status = el(body, "div", { cls: "ve-details-note", attr: { role: "status" } });
  const preview = el(body, "div", { cls: "ve-workflow-dataview-preview" });
  const test = sectionButton(body, context, t("wf.details.testQuery"), () => {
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
  });
  body.insertBefore(test, status);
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

/** Familia Llamada (P249): destino común y los campos de cada destino. */
export function callProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  const section = detailSection(parent, { key: "call:target", title: t("wf.details.section.call"), memory: context.memory });
  callDestinationProperty(section.body, context);
  switch (node.type) {
    case "tool": return toolProperties(section.body, parent, { ...context, node });
    case "call": return workflowCallProperties(section.body, parent, { ...context, node });
    case "dataview": return dataviewProperties(section.body, { ...context, node });
    case "templater": return templaterProperties(section.body, { ...context, node });
    default: return undefined;
  }
}
