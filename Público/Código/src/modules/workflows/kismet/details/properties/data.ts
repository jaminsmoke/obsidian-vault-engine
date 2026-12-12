import { t } from "../../../../../core/i18n";
import { ifOperatorLabels } from "../../nodes/families/control/parse";
import { dataGroupLabel, dataOpHelp, dataOpTitle } from "../../nodes/families/data";
import { compareOps, dataSpec, MAX_DATA_PINS, type DataSetting } from "../../nodes/families/data/ops";
import { parseDataFields } from "../../nodes/families/data/parse";
import { dataPinLabel } from "../../nodes/node-pins";
import { formatPinType, parsePinType, pinTypeNames } from "../../nodes/pin-types";
import type { DataNode } from "../../nodes/types";
import { codeControl, numberControl, selectControl, textControl, toggleControl } from "../ui/controls";
import { detailInfo } from "../ui/row";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property } from "./field";

const label = (setting: DataSetting) => t(`wf.data.setting.${setting}`);

function settingRow(parent: HTMLElement, context: PropertyContext, node: DataNode, setting: DataSetting): void {
  const required = dataSpec(node.op).required?.includes(setting) ?? false;
  switch (setting) {
    case "cmp":
      property(parent, context, {
        key: "cmp", label: label("cmp"),
        control: (cell, commit) => selectControl(cell, {
          value: node.cmp ?? "eq", onCommit: commit, choices: compareOps.map((op) => [op, ifOperatorLabels[op]] as const),
        }),
        toYaml: (value) => value === "eq" ? undefined : value,
      });
      return;
    case "path":
    case "template":
    case "pattern":
      property(parent, context, {
        key: setting, label: label(setting), noReset: required,
        control: (cell, commit) => textControl(cell, { value: node[setting] ?? "", onCommit: commit }),
      });
      return;
    case "fields":
      property(parent, context, {
        key: "fields", label: label("fields"), help: t("wf.data.setting.fieldsHelp"), noReset: true,
        control: (cell, commit) => textControl(cell, {
          value: (node.fields ?? []).map((field) => `${field.name}: ${formatPinType(field.type)}`).join(", "), onCommit: commit,
        }),
        toYaml: (text) => Object.fromEntries(parseDataFields(text, node.id).map((field) => [field.name, formatPinType(field.type)])),
      });
      return;
    case "count":
      property(parent, context, {
        key: "count", label: label("count"),
        control: (cell, commit) => numberControl(cell, { value: node.count, min: 1, max: MAX_DATA_PINS, placeholder: "2", onCommit: commit }),
      });
      return;
    case "element":
      property(parent, context, {
        key: "element", label: label("element"),
        control: (cell, commit) => selectControl(cell, {
          value: node.element ? formatPinType(node.element) : "Any", onCommit: commit,
          choices: pinTypeNames.map((name) => [name, name] as const),
        }),
        toYaml: (value) => value === "Any" || !parsePinType(value) ? undefined : value,
      });
      return;
    case "direction":
      property(parent, context, {
        key: "direction", label: label("direction"),
        control: (cell, commit) => selectControl(cell, {
          value: node.direction ?? "asc", onCommit: commit,
          choices: [["asc", t("wf.data.direction.asc")], ["desc", t("wf.data.direction.desc")]] as const,
        }),
        toYaml: (value) => value === "asc" ? undefined : value,
      });
      return;
    case "sortAs":
      property(parent, context, {
        key: "sortAs", label: label("sortAs"),
        control: (cell, commit) => selectControl(cell, {
          value: node.sortAs ?? "text", onCommit: commit,
          choices: [["text", t("wf.data.sortAs.text")], ["number", t("wf.data.sortAs.number")], ["date", t("wf.data.sortAs.date")]] as const,
        }),
        toYaml: (value) => value === "text" ? undefined : value,
      });
      return;
    case "pretty":
      property(parent, context, {
        key: "pretty", label: label("pretty"),
        control: (cell, commit) => toggleControl(cell, { value: node.pretty, label: label("pretty"), onCommit: commit }),
        toYaml: (value) => value || undefined,
      });
      return;
  }
}

/**
 * Familia Datos (P258): la operación (fija; se cambia creando otro nodo), sus
 * ajustes y un valor escrito por entrada para los pines sin cable.
 */
export function dataProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  if (node.type !== "data") return;
  const spec = dataSpec(node.op);
  const section = detailSection(parent, { key: sectionKey(context, "data"), title: t("wf.details.section.dataOp"), memory: context.memory });
  detailInfo(section.body, {
    key: "op", label: t("wf.details.dataOperation"),
    text: `${dataOpTitle(node.op)} · ${dataGroupLabel(spec.group)}`,
  });
  for (const setting of spec.settings) settingRow(section.body, context, node, setting);
  hint(section.body, dataOpHelp(node.op));
  const inputs = spec.inputs(node);
  if (!inputs.length) return;
  const values = detailSection(parent, {
    key: sectionKey(context, "data-values"), title: t("wf.details.section.dataValues"), memory: context.memory,
  });
  const wired = new Set(context.draft.graph.data.filter((edge) => edge.to === node.id).map((edge) => edge.toPin));
  for (const pin of inputs) {
    const current = node.values?.[pin.key];
    const raw = pin.type.name === "String";
    property(values.body, context, {
      key: `values.${pin.key}`, label: `${dataPinLabel(pin)} (${formatPinType(pin.type)})`, noReset: true,
      control: (cell, commit) => codeControl(cell, {
        value: current === undefined ? "" : raw && typeof current === "string" ? current : context.stringifyYaml(current).trimEnd(),
        rows: 1, onCommit: commit,
      }),
      toYaml: (text) => {
        if (!text.trim()) return undefined;
        return raw ? text : context.parseYaml(text);
      },
    });
    if (wired.has(pin.key)) values.body.lastElementChild?.classList.add("is-wired");
  }
  hint(values.body, t("wf.details.dataValuesHelp"));
}
