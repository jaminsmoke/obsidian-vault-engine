import { t } from "../../../../../core/i18n";
import { codeControl, selectControl } from "../ui/controls";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property } from "./field";

/** Familia Variable (P254, orden canónico): «Asignación» con Variable y Valor; las notas, al final. */
export function variableProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node, start } = context;
  if (node.type !== "set") return;
  const section = detailSection(parent, { key: sectionKey(context, "variable"), title: t("wf.details.section.variable"), memory: context.memory });
  const declared = Object.keys(start?.vars ?? {});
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
  property(section.body, context, {
    key: "value", label: t("wf.details.setValue"), tall: true, noReset: true,
    control: (cell, commit) => codeControl(cell, {
      value: node.value === undefined ? "" : context.stringifyYaml(node.value).trimEnd(), rows: 3, onCommit: commit,
    }),
    toYaml: (text) => {
      const value = text.trim() ? context.parseYaml(text) : undefined;
      if (value === undefined || value === null) throw new Error(t("wfe.setValue", { id: node.id }));
      return value;
    },
  });
  if (!declared.length) hint(section.body, t("wf.details.varsHint"));
  hint(section.body, t("wf.summary.setNext"));
}
