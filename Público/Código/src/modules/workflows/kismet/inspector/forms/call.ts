import { parseYaml, stringifyYaml } from "obsidian";
import { isRecord } from "../../../../../core/data/guards";
import { t } from "../../../../../core/i18n";
import {
  formatInputSpec,
  validateCallContract,
  type CallContract,
} from "../../nodes/call-contract";
import { parseWorkflowNode } from "../../nodes/parse";
import type { CallNode } from "../../nodes/types";
import type { WorkflowHost } from "../../../host";
import { formActions, formRow, type SaveNode } from "./form";

function renderContractPanel(parent: HTMLElement, contract: CallContract): void {
  const box = parent.createDiv({ cls: "ve-workflow-inspector-contract" });
  box.createDiv({ cls: "ve-workflow-inspector-contract-title", text: t("wf.insp.contract") });

  if (contract.status !== "ok") {
    box.createDiv({
      cls: "ve-workflow-detail",
      text: contract.message ?? t("wf.insp.contractMissing"),
    });
    box.createDiv({ cls: "ve-workflow-detail", text: t("wf.insp.contractKeepRef") });
    return;
  }

  if (contract.path) {
    box.createDiv({
      cls: "ve-workflow-detail",
      text: `${contract.path}${contract.event ? ` · ${contract.event}` : ""}`,
    });
  }

  const inputsTitle = box.createDiv({ text: t("wf.insp.contractInputs") });
  inputsTitle.addClass("ve-workflow-inspector-contract-section");
  const inputNames = Object.keys(contract.inputs);
  if (!inputNames.length) {
    box.createDiv({ cls: "ve-workflow-detail", text: t("wf.insp.contractNoInputs") });
  } else {
    for (const name of inputNames) {
      const spec = contract.inputs[name];
      box.createDiv({
        cls: "ve-workflow-detail",
        text: `${name}: ${formatInputSpec(spec)}`,
      });
    }
  }

  const outputsTitle = box.createDiv({ text: t("wf.insp.contractOutputs") });
  outputsTitle.addClass("ve-workflow-inspector-contract-section");
  if (!contract.outputs.length) {
    box.createDiv({ cls: "ve-workflow-detail", text: t("wf.insp.contractNoOutputs") });
  } else {
    box.createDiv({
      cls: "ve-workflow-detail",
      text: contract.outputs.join(" · "),
    });
  }
  if (contract.unnamedReturns > 0) {
    box.createDiv({
      cls: "ve-workflow-detail",
      text: t("wf.insp.contractUnnamed", { count: String(contract.unnamedReturns) }),
    });
  }
  box.createDiv({
    cls: "ve-workflow-detail",
    text: t("wf.insp.contractEmptyOutput"),
  });
}

export function renderCallForm(
  parent: HTMLElement,
  node: CallNode,
  save: SaveNode,
  plugin: WorkflowHost,
) {
  const form = parent.createDiv({ cls: "ve-workflow-inspector-form" });
  const contractHost = form.createDiv();

  const workflow = formRow(form, t("wf.insp.workflow")).row.createEl("input", {
    type: "text", placeholder: t("wf.insp.workflowIdPlaceholder"),
  });
  workflow.value = node.workflow;
  const output = formRow(form, t("wf.insp.output")).row.createEl("input", {
    type: "text", placeholder: t("wf.insp.outputPlaceholder"),
  });
  output.value = node.output ?? "";
  const withValues = formRow(form, "with").row.createEl("textarea");
  withValues.value = stringifyYaml(node.with ?? {});
  withValues.rows = 5;
  withValues.spellcheck = false;

  let contract: CallContract = {
    status: "missing",
    workflow: node.workflow,
    inputs: {},
    outputs: [],
    unnamedReturns: 0,
  };

  const refreshContract = async (): Promise<void> => {
    contractHost.empty();
    contract = await plugin.workflows.resolveCallContract(workflow.value);
    renderContractPanel(contractHost, contract);
  };
  void refreshContract();
  workflow.addEventListener("change", () => { void refreshContract(); });

  const editor = formActions(form);
  editor.addSave(t("wf.insp.save"), async () => {
    const raw = withValues.value.trim();
    const parsed: unknown = raw ? parseYaml(raw) : undefined;
    if (parsed !== undefined && !isRecord(parsed)) throw new Error(t("wfe.withObject", { id: node.id }));
    const withKeys = parsed ? Object.keys(parsed) : [];
    const outputValue = output.value.trim() || undefined;
    contract = await plugin.workflows.resolveCallContract(workflow.value.trim());
    const issues = validateCallContract(contract, withKeys, outputValue);
    if (issues.unknownWith.length) {
      throw new Error(t("wf.insp.contractUnknownWith", {
        key: issues.unknownWith[0],
        workflow: workflow.value.trim() || node.workflow,
        id: node.id,
      }));
    }
    if (issues.unknownOutput) {
      throw new Error(t("wf.insp.contractUnknownOutput", {
        output: issues.unknownOutput,
        workflow: workflow.value.trim() || node.workflow,
        id: node.id,
      }));
    }
    const patch = {
      type: "call",
      workflow: workflow.value.trim(),
      output: outputValue,
      with: parsed,
    };
    parseWorkflowNode({ id: node.id, ...patch });
    await save(patch);
  });
  return editor;
}
