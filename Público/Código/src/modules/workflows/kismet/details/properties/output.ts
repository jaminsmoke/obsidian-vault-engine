import type { VeColumn } from "../../../../../core/data";
import { t } from "../../../../../core/i18n";
import { errorMessage } from "../../../../../core/runtime/errors";
import { patchForKey } from "../../nodes/defaults";
import type { NoticeNode, PrintNode, ReturnNode } from "../../nodes/types";
import { detailArray, indexLabel } from "../ui/array";
import { detailBlock } from "../ui/block";
import { selectControl, textControl } from "../ui/controls";
import { detailSection } from "../ui/section";
import { mapArray } from "./collections";
import { sectionKey, type PropertyContext } from "./context";
import { property } from "./field";

const formats = ["auto", "text", "json", "list", "table"] as const;
const directions = ["asc", "desc"] as const;
const sortTypes = ["text", "number", "date"] as const;

function dataSection(parent: HTMLElement, context: PropertyContext): HTMLElement {
  return detailSection(parent, { key: sectionKey(context, "data"), title: t("wf.details.section.data"), memory: context.memory }).body;
}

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

  const data = dataSection(parent, context);
  // Columnas como array tipo Unreal: Ruta y Título por elemento; se conservan `format` y `link`.
  const columns = detailArray<VeColumn>(data, {
    key: sectionKey(context, "columns"), title: t("wf.field.columns"), items: node.columns, memory: context.memory,
    create: () => ({ path: "" }),
    indexLabel: (column, index) => column.label?.trim() || column.path.trim() || indexLabel(index),
    render: (item, column, _index, changed) => {
      const path = textControl(item.field(t("wf.field.path"), "path"), { value: column.path, placeholder: "path", onCommit: changed });
      const label = textControl(item.field(t("wf.details.columnTitle"), "label"), {
        value: column.label, placeholder: t("wf.field.label"), onCommit: changed,
      });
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
      columns.setError();
      const kept = items.filter((column) => column.path);
      void context.commit({ columns: kept.length ? kept : undefined })
        .catch((failure: unknown) => columns.setError(errorMessage(failure)));
    },
  });

  // Orden como struct: Ruta (vacía = sin orden), Dirección y Tipo.
  const sort = detailBlock(data, { key: sectionKey(context, "sort"), label: t("wf.field.sort"), open: Boolean(node.sort), memory: context.memory });
  property<string>(sort.children, context, {
    key: "sort.path", label: t("wf.field.path"),
    control: (cell, commit) => textControl(cell, { value: node.sort?.path, placeholder: "path", onCommit: commit }),
    patch: (text) => text.trim() ? patchForKey(context.raw, "sort.path", text.trim()) : { sort: undefined },
  });
  if (!node.sort) return;
  property<(typeof directions)[number]>(sort.children, context, {
    key: "sort.direction", label: t("wf.details.sortDirection"), noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: node.sort?.direction, onCommit: commit, choices: directions.map((value) => [value, t(`wf.details.sort.${value}`)] as const),
    }),
  });
  property<(typeof sortTypes)[number]>(sort.children, context, {
    key: "sort.as", label: t("wf.details.sortAs"), noReset: true,
    control: (cell, commit) => selectControl(cell, {
      value: node.sort?.as, onCommit: commit, choices: sortTypes.map((value) => [value, t(`wf.details.sort.${value}`)] as const),
    }),
  });
}

function returnProperties(parent: HTMLElement, body: HTMLElement, context: PropertyContext & { node: ReturnNode }): void {
  const { node } = context;
  property(body, context, {
    key: "name", noReset: true,
    control: (cell, commit) => textControl(cell, { value: node.name, onCommit: commit }),
    toYaml: (text) => text.trim(),
  });
  mapArray(dataSection(parent, context), context, {
    key: sectionKey(context, "base"), title: t("wf.details.base"), value: node.base, plain: true,
    save: (base) => context.commit({ base: Object.keys(base).length ? base : undefined }),
  });
}

/** `Notice` (P267): el mensaje del aviso; sin texto, llega por el pin. */
function noticeProperties(parent: HTMLElement, context: PropertyContext & { node: NoticeNode }): void {
  const { node } = context;
  const section = detailSection(parent, {
    key: sectionKey(context, "notice"), title: t("wf.details.section.notice"), memory: context.memory,
  });
  property(section.body, context, {
    key: "message",
    control: (cell, commit) => textControl(cell, {
      value: node.message, placeholder: t("wf.details.noticePlaceholder"), onCommit: commit,
    }),
  });
}

/**
 * Familia Salida (P254, orden canónico): «Presentación» (mostrar: Formato,
 * Elemento, Enlace), «Publicación» (devolver: Nombre) o «Aviso» (Notice).
 * Después «Datos» con columnas y orden, o los campos de `base`.
 */
export function outputProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  if (node.type === "notice") {
    noticeProperties(parent, { ...context, node });
    return;
  }
  if (node.type !== "print" && node.type !== "return") return;
  const section = detailSection(parent, {
    key: sectionKey(context, "output"), memory: context.memory,
    title: t(node.type === "print" ? "wf.details.section.present" : "wf.details.section.publish"),
  });
  if (node.type === "print") printProperties(parent, section.body, { ...context, node });
  else returnProperties(parent, section.body, { ...context, node });
}
