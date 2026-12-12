import { t } from "../../../../../core/i18n";
import { declaredVariables } from "../../document/variables";
import { formatPinType } from "../../nodes/pin-types";
import { codeControl, selectControl } from "../ui/controls";
import { detailInfo } from "../ui/row";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property } from "./field";

/**
 * Familia Variable (P254, orden canónico; P257): «Asignación» de `set` con
 * Variable y Valor, o «Lectura» de `get` con Variable y su tipo. Las variables
 * salen del documento y de las `vars` de los eventos; las notas, al final.
 */
export function variableProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  if (node.type !== "set" && node.type !== "get") return;
  const variables = declaredVariables(context.draft.graph);
  const section = detailSection(parent, { key: sectionKey(context, "variable"), title: t("wf.details.section.variable"), memory: context.memory });
  const declared = Object.keys(variables);
  const names = declared.includes(node.name) ? declared : [node.name, ...declared];
  property<string>(section.body, context, {
    key: "name", label: t("wf.field.variable"), noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: node.name, onCommit: commit, choices: names.map((name) => [name, name] as const),
    }),
    toYaml: (name) => {
      if (declared.length && !declared.includes(name)) throw new Error(t("wfe.varUndeclared", { name }));
      return name;
    },
  });
  const variable = variables[node.name];
  if (variable) {
    detailInfo(section.body, { key: "variable.type", label: t("wf.details.variableType"), text: formatPinType(variable.type) });
  }
  if (node.type === "set") {
    // Con cable al pin `value` (P257) el valor escrito puede quedar vacío.
    const wired = context.draft.graph.data.some((edge) => edge.to === node.id && edge.toPin === "value");
    property(section.body, context, {
      key: "value", label: t("wf.details.setValue"), tall: true, noReset: true,
      control: (cell, commit) => codeControl(cell, {
        value: node.value === undefined ? "" : context.stringifyYaml(node.value).trimEnd(), rows: 3, onCommit: commit,
      }),
      toYaml: (text) => {
        const value = text.trim() ? context.parseYaml(text) : undefined;
        if ((value === undefined || value === null) && !wired) throw new Error(t("wfe.setValue", { id: node.id }));
        return value ?? undefined;
      },
    });
  }
  if (!declared.length) hint(section.body, t("wf.details.varsHint"));
  hint(section.body, t(node.type === "set" ? "wf.summary.setNext" : "wf.node.get.help"));
}
