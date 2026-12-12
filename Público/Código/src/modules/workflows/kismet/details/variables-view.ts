import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import type { WorkflowGraph } from "../document/graph";
import {
  legacyVariableType, variableDefaultText, variableRows, variablesFromRows, type VariableRow,
} from "../document/variables";
import { formatPinType, pinType, pinTypeLabel, pinTypeNames, parsePinType } from "../nodes/pin-types";
import { detailArray } from "./ui/array";
import { selectControl, textControl } from "./ui/controls";
import { detailInfo } from "./ui/row";
import { detailSection } from "./ui/section";
import type { SectionMemory } from "./ui/state";

type Lockable = { setDisabled(disabled: boolean): void };

/** Tipos que se pueden elegir para una variable: todos menos `Any` (y el que ya tenga, p. ej. `Array<File>`). */
function typeChoices(current?: string): Array<readonly [string, string]> {
  const names = pinTypeNames.filter((name) => name !== "Any").map((name) => name as string);
  if (current && !names.includes(current)) names.push(current);
  return names.map((name) => [name, pinTypeLabel(parsePinType(name) ?? pinType("Any"))] as const);
}

/**
 * Sección «Variables» de la vista de workflow (P257). Las variables del
 * documento se editan como array tipo Unreal (`Nombre`, `Tipo`,
 * `Predeterminado`); las `vars` heredadas de los eventos se muestran aparte,
 * de solo lectura, con su evento. Devuelve los controles bloqueables.
 */
export function renderVariables(
  parent: HTMLElement, graph: WorkflowGraph, memory: SectionMemory,
  save: (variables: Record<string, unknown>) => Promise<void>,
): Lockable[] {
  const lockable: Lockable[] = [];
  const legacy = [...graph.nodes.values()].flatMap((node) => node.type === "event"
    ? Object.entries(node.vars ?? {}).map(([name, spec]) => ({ event: node.label ?? node.id, name, spec }))
    : []);
  const total = Object.keys(graph.variables).length + legacy.length;
  const section = detailSection(parent, {
    key: "workflow:variables", title: t("wf.details.section.variables"), count: total, open: total > 0, memory,
  });
  const reserved = legacy.map((entry) => entry.name);
  const list = detailArray<VariableRow>(section.body, {
    key: "workflow:variables:list", title: t("wf.details.section.variables"), help: t("wf.details.variablesHelp"), memory,
    items: variableRows(graph.variables),
    create: () => ({ name: t("wf.details.newVariableName"), type: "String", fallback: "" }),
    indexLabel: (row, index) => row.name.trim() || String(index),
    render: (item, row, _index, changed) => {
      const name = textControl(item.field(t("wf.details.variableName"), "name"), {
        value: row.name, placeholder: t("wf.details.newVariableName"), onCommit: changed,
      });
      const type = selectControl(item.field(t("wf.details.variableType"), "type"), {
        value: row.type, onCommit: changed, choices: typeChoices(row.type),
      });
      const fallback = textControl(item.field(t("wf.details.variableDefault"), "default"), {
        value: row.fallback, placeholder: t("wf.details.variableDefaultPlaceholder"), onCommit: changed,
      });
      lockable.push(name, type, fallback);
      return () => ({ name: name.get(), type: type.get(), fallback: fallback.get() });
    },
    onChange: (rows) => {
      list.setError();
      try {
        const variables = variablesFromRows(rows, reserved);
        void save(variables).catch((failure: unknown) => list.setError(errorMessage(failure)));
      } catch (failure) {
        list.setError(errorMessage(failure));
      }
    },
  });
  for (const entry of legacy) {
    const type = formatPinType(legacyVariableType(entry.spec));
    const fallback = variableDefaultText(entry.spec.default);
    detailInfo(section.body, {
      key: `workflow:variables:legacy:${entry.name}`, label: entry.name,
      text: [type, fallback].filter(Boolean).join(" · "), help: t("wf.details.legacyVariable", { event: entry.event }),
    });
  }
  return lockable;
}
