import type { VeColumn } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import type { PrintNode, ReturnNode } from "../../nodes/types";
import { detailArray } from "../ui/array";
import { codeControl, selectControl, textControl } from "../ui/controls";
import { el } from "../ui/dom";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { property } from "./field";
import { yamlObject } from "./patch";

const formats = ["auto", "text", "json", "list", "table"] as const;

function printProperties(parent: HTMLElement, body: HTMLElement, context: PropertyContext & { node: PrintNode }): void {
  const { node } = context;
  property<PrintNode["format"]>(body, context, {
    key: "format",
    control: (cell, commit) => selectControl(cell, {
      value: node.format, onCommit: commit, choices: formats.map((value) => [value, t(`wf.summary.format.${value}`)] as const),
    }),
  });
  property(body, context, {
    key: "item", control: (cell, commit) => textControl(cell, { value: node.item, placeholder: t("wf.details.itemPlaceholder"), onCommit: commit }),
  });
  property(body, context, {
    key: "link", control: (cell, commit) => textControl(cell, { value: node.link, placeholder: t("wf.details.linkPlaceholder"), onCommit: commit }),
  });
  property(body, context, {
    key: "sort", wide: true,
    control: (cell, commit) => codeControl(cell, {
      value: node.sort ? context.stringifyYaml(node.sort).trimEnd() : "", placeholder: t("wf.details.sortPlaceholder"), rows: 2, onCommit: commit,
    }),
    toYaml: (text) => yamlObject(text, context.parseYaml, t("wfe.sortPath", { id: node.id })),
  });

  const error = (box: HTMLElement) => box.querySelector<HTMLElement>(".ve-details-array-error")
    ?? el(box, "div", { cls: "ve-details-prop-error ve-details-array-error", attr: { role: "alert" } });
  // Columnas como array tipo Unreal: ruta y título por fila; se conservan `format` y `link`.
  const columns = detailArray<VeColumn>(parent, {
    key: sectionKey(context, "columns"), title: t("wf.field.columns"), items: node.columns, memory: context.memory,
    create: () => ({ path: "" }),
    render: (row, column, _index, changed) => {
      row.classList.add("ve-details-column");
      const path = textControl(row, { value: column.path, placeholder: "path", onCommit: changed });
      const label = textControl(row, { value: column.label, placeholder: t("wf.field.label"), onCommit: changed });
      context.lockable.push(path, label);
      return () => {
        const next: VeColumn = { ...column, path: path.get().trim() };
        const title = label.get().trim();
        if (title) next.label = title;
        else delete next.label;
        return next;
      };
    },
    onChange: (items) => {
      const box = error(columns.section.body);
      box.hidden = true;
      const kept = items.filter((column) => column.path);
      void context.commit({ columns: kept.length ? kept : undefined }).catch((failure: unknown) => {
        box.textContent = errorMessage(failure);
        box.hidden = false;
      });
    },
  });
}

function returnProperties(body: HTMLElement, context: PropertyContext & { node: ReturnNode }): void {
  const { node } = context;
  property(body, context, {
    key: "name", noReset: true,
    control: (cell, commit) => textControl(cell, { value: node.name, onCommit: commit }),
    toYaml: (text) => text.trim(),
  });
  property(body, context, {
    key: "base", label: t("wf.details.base"), wide: true,
    control: (cell, commit) => codeControl(cell, {
      value: node.base ? context.stringifyYaml(node.base).trimEnd() : "", placeholder: t("wf.details.basePlaceholder"), rows: 3, onCommit: commit,
    }),
    toYaml: (text) => yamlObject(text, context.parseYaml, t("wfe.baseColumns", { id: node.id })),
  });
}

/** Familia Salida (P249): mostrar resultados y devolver una salida con nombre. */
export function outputProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  if (node.type !== "print" && node.type !== "return") return;
  const section = detailSection(parent, { key: sectionKey(context, "output"), title: t("wf.details.section.output"), memory: context.memory });
  if (node.type === "print") printProperties(parent, section.body, { ...context, node });
  else returnProperties(section.body, { ...context, node });
}
