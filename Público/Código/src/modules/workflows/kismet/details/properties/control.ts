import { asText } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import type { MessageKey } from "../../../../../core/i18n";
import {
  DEFAULT_DELAY_MS, ifOperatorLabels, ifOperators, ifValueFromText, MAX_DELAY_MS, type IfOperator,
} from "../../nodes/families/control/parse";
import { MAX_FLOW_BRANCHES } from "../../nodes/flow-ports";
import { formatPinType, pinTypeNames } from "../../nodes/pin-types";
import type { ForNode, IfNode, SwitchNode, WorkflowNode } from "../../nodes/types";
import { numberControl, selectControl, textControl } from "../ui/controls";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property } from "./field";

function conditionProperties(body: HTMLElement, context: PropertyContext & { node: IfNode }): void {
  const { node } = context;
  property(body, context, {
    key: "path", control: (cell, commit) => textControl(cell, { value: node.path, placeholder: t("wf.details.pathPlaceholder"), onCommit: commit }),
  });
  property<IfOperator>(body, context, {
    key: "op", label: t("wf.details.operator"), noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: node.op, onCommit: commit, choices: ifOperators.map((value) => [value, ifOperatorLabels[value]] as const),
    }),
    // `exists` no usa valor: se quita para que el YAML no guarde restos.
    patch: (op) => op === "exists" ? { op, value: undefined } : { op },
  });
  if (node.op === "exists") return;
  const days = node.op === "older-than-days";
  property(body, context, {
    key: "value", label: days ? t("wf.details.days") : undefined,
    control: (cell, commit) => textControl(cell, {
      value: asText(node.value), onCommit: commit,
      placeholder: days ? t("wf.details.daysPlaceholder") : t("wf.details.valuePlaceholder"),
    }),
    toYaml: (text) => ifValueFromText(node.op, text),
  });
}

/** ForEach (P260): modo (explícito o lote), ruta de la lista y tipo de elemento. */
function loopProperties(body: HTMLElement, context: PropertyContext & { node: ForNode }): void {
  const { node } = context;
  const each = node.mode === "each";
  property<"each" | "batch">(body, context, {
    key: "mode", label: t("wf.details.forMode"), noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: each ? "each" : "batch", onCommit: commit,
      choices: [["each", t("wf.details.forModeEach")], ["batch", t("wf.details.forModeBatch")]] as const,
    }),
    // Volver a lote quita lo que solo usa el ForEach explícito.
    patch: (mode) => mode === "each" ? { mode } : { mode: undefined, element: undefined },
  });
  property(body, context, {
    key: "path", help: t("wf.details.loopHelp"),
    control: (cell, commit) => textControl(cell, { value: node.path, placeholder: t("wf.details.pathPlaceholder"), onCommit: commit }),
  });
  if (!each) return;
  property(body, context, {
    key: "element", label: t("wf.details.forElement"),
    control: (cell, commit) => selectControl(cell, {
      value: node.element ? formatPinType(node.element) : "Any", onCommit: commit,
      choices: pinTypeNames.map((name) => [name, name] as const),
    }),
    toYaml: (value) => value === "Any" ? undefined : value,
  });
}

function switchProperties(body: HTMLElement, context: PropertyContext & { node: SwitchNode }): void {
  const { node } = context;
  property(body, context, {
    key: "path", label: t("wf.details.switchPath"),
    control: (cell, commit) => textControl(cell, { value: node.path, placeholder: t("wf.details.pathPlaceholder"), onCommit: commit }),
  });
  property(body, context, {
    key: "cases", label: t("wf.details.switchCases"), help: t("wf.details.switchCasesHelp"), noReset: true,
    control: (cell, commit) => textControl(cell, { value: node.cases.map(String).join(", "), onCommit: commit }),
    toYaml: (text) => text.split(",").map((part) => part.trim()).filter(Boolean)
      .map((part) => /^-?\d+(?:\.\d+)?$/.test(part) ? Number(part) : part),
  });
}

/** Familia Control (P254, orden canónico; P260): condición, recorrido, casos, pasos y espera. */
export function controlProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  const titles: Partial<Record<WorkflowNode["type"], MessageKey>> = {
    if: "wf.details.section.condition", for: "wf.details.section.loop", switch: "wf.details.section.switch",
    sequence: "wf.details.section.sequence", delay: "wf.details.section.delay", try: "wf.details.section.try",
    break: "wf.details.section.loopControl", continue: "wf.details.section.loopControl",
  };
  const title = titles[node.type];
  if (!title) return;
  const section = detailSection(parent, { key: sectionKey(context, "control"), memory: context.memory, title: t(title) });
  switch (node.type) {
    case "if": {
      const wired = context.draft.graph.data.some((edge) => edge.to === node.id && edge.toPin === "condition");
      if (wired) hint(section.body, t("wf.details.conditionWired"));
      conditionProperties(section.body, { ...context, node });
      return;
    }
    case "for": return loopProperties(section.body, { ...context, node });
    case "switch":
      switchProperties(section.body, { ...context, node });
      hint(section.body, t("wf.node.switch.help"));
      return;
    case "sequence":
      property(section.body, context, {
        key: "count", label: t("wf.details.sequenceCount"),
        control: (cell, commit) => numberControl(cell, { value: node.count, min: 2, max: MAX_FLOW_BRANCHES, onCommit: commit }),
      });
      hint(section.body, t("wf.node.sequence.help"));
      return;
    case "delay":
      property(section.body, context, {
        key: "ms", label: t("wf.details.delayMs"),
        control: (cell, commit) => numberControl(cell, { value: node.ms ?? DEFAULT_DELAY_MS, min: 0, max: MAX_DELAY_MS, onCommit: commit }),
      });
      hint(section.body, t("wf.node.delay.help", { max: MAX_DELAY_MS }));
      return;
    case "try":
    case "break":
    case "continue":
      hint(section.body, t(`wf.node.${node.type}.help`));
      return;
    default:
      return;
  }
}
