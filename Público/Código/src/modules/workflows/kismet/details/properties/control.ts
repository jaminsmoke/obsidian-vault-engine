import { asText } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { ifOperatorLabels, ifOperators, ifValueFromText, type IfOperator } from "../../nodes/families/control/parse";
import type { IfNode } from "../../nodes/types";
import { selectControl, textControl } from "../ui/controls";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { property } from "./field";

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

/** Familia Control (P254, orden canónico): Ruta, Operador y Valor (condición) o Ruta (recorrido). */
export function controlProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  if (node.type !== "if" && node.type !== "for") return;
  const section = detailSection(parent, {
    key: sectionKey(context, "control"), memory: context.memory,
    title: t(node.type === "if" ? "wf.details.section.condition" : "wf.details.section.loop"),
  });
  if (node.type === "if") {
    conditionProperties(section.body, { ...context, node });
    return;
  }
  property(section.body, context, {
    key: "path", help: t("wf.details.loopHelp"),
    control: (cell, commit) => textControl(cell, { value: node.path, placeholder: t("wf.details.pathPlaceholder"), onCommit: commit }),
  });
}
