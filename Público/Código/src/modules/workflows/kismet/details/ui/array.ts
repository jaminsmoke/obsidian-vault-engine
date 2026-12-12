import { t } from "../../../../../core/i18n";
import { detailBlock, detailChildren, type DetailBlock } from "./block";
import { el } from "./dom";
import { detailCells } from "./row";
import { countLabel } from "./section";
import type { SectionMemory } from "./state";

/** Celdas de un elemento del array: su fila `Index [ n ] | valor` y subfilas. */
type DetailArrayItem = {
  /** Carril de valor de la fila del elemento (controles de una lista simple). */
  value: HTMLElement;
  /** Subfila `Nombre | Valor` del elemento (structs y mapas); devuelve el carril de valor. */
  field(label: string, key: string): HTMLElement;
};

export type DetailArrayOptions<T> = {
  key: string;
  title: string;
  help?: string;
  items: readonly T[];
  /** Elemento nuevo al pulsar `+`. */
  create: () => T;
  /**
   * Pinta un elemento. Devuelve cómo leerlo. `changed()` avisa de que el
   * usuario confirmó un cambio en ese elemento.
   */
  render: (item: DetailArrayItem, value: T, index: number, changed: () => void) => () => T;
  /** Lista completa tras añadir, quitar, vaciar o confirmar un elemento. */
  onChange: (items: T[]) => void;
  /** Etiqueta del elemento (la clave en mapas). Por defecto, `Index [ n ]`. */
  indexLabel?: (item: T, index: number) => string;
  open?: boolean;
  memory?: SectionMemory;
  /** Si `+` debe avisar de inmediato (por defecto no: un elemento vacío aún no es válido). */
  commitOnAdd?: boolean;
};

export type DetailArray<T> = {
  block: DetailBlock;
  read(): T[];
  size(): number;
  /** Error de la lista (validación al guardar), en la fila de cabecera. */
  setError(message?: string): void;
};

/** `Index [ 0 ]`, como en Unreal. */
export function indexLabel(index: number): string {
  return t("wf.details.index", { index });
}

/**
 * Array tipo Unreal (P254): cabecera en la rejilla
 * `▼ Nombre | 3 elementos [+] [🗑] | ↩` y, debajo, un elemento por fila
 * `Index [ n ] | valor [🗑]`; los structs añaden subfilas `Nombre | Valor`.
 */
export function detailArray<T>(parent: HTMLElement, options: DetailArrayOptions<T>): DetailArray<T> {
  const block = detailBlock(parent, {
    key: options.key, label: options.title, help: options.help, open: options.open, memory: options.memory,
  });
  block.root.classList.add("is-array");
  const summary = el(block.header.value, "div", { cls: "ve-details-array-summary" });
  const count = el(summary, "span", { cls: "ve-details-array-count" });
  const actions = el(summary, "div", { cls: "ve-details-array-actions" });
  const entries: Array<{ root: HTMLElement; index: HTMLElement; read: () => T }> = [];
  const read = () => entries.map((entry) => entry.read());
  const emit = () => options.onChange(read());

  const renumber = () => {
    entries.forEach((entry, index) => {
      const text = options.indexLabel ? options.indexLabel(entry.read(), index) : indexLabel(index);
      entry.index.textContent = text;
      entry.index.title = text;
    });
    count.textContent = countLabel(entries.length);
    clear.disabled = entries.length === 0;
  };

  const add = (value: T) => {
    const root = el(block.children, "div", { cls: "ve-details-array-item" });
    const row = detailCells(root, "ve-details-array-row");
    row.label.classList.add("ve-details-array-index");
    const content = el(row.value, "div", { cls: "ve-details-array-content" });
    const remove = el(row.value, "button", {
      cls: "ve-details-icon-button", text: "🗑",
      attr: { type: "button", "aria-label": t("wf.details.removeItem"), title: t("wf.details.removeItem") },
    });
    let fields: HTMLElement | undefined;
    const item: DetailArrayItem = {
      value: content,
      field: (label, key) => {
        fields ??= detailChildren(root);
        const sub = detailCells(fields, "ve-details-prop ve-details-array-field");
        sub.root.setAttribute("data-detail-key", `${options.key}.${key}`);
        sub.root.setAttribute("data-detail-label", label);
        sub.label.textContent = label;
        sub.label.title = label;
        return sub.value;
      },
    };
    const entry = { root, index: row.label, read: () => value };
    entry.read = options.render(item, value, entries.length, () => { renumber(); emit(); });
    remove.addEventListener("click", () => {
      const at = entries.indexOf(entry);
      if (at >= 0) entries.splice(at, 1);
      root.remove();
      renumber();
      emit();
    });
    entries.push(entry);
  };

  const plus = el(actions, "button", {
    cls: "ve-details-icon-button", text: "+",
    attr: { type: "button", "data-array-action": "add", "aria-label": t("wf.details.addItem"), title: t("wf.details.addItem") },
  });
  const clear = el(actions, "button", {
    cls: "ve-details-icon-button", text: "🗑",
    attr: { type: "button", "data-array-action": "clear", "aria-label": t("wf.details.clearItems"), title: t("wf.details.clearItems") },
  });
  plus.addEventListener("click", () => {
    add(options.create());
    block.setOpen(true);
    renumber();
    if (options.commitOnAdd) emit();
  });
  clear.addEventListener("click", () => {
    if (!entries.length) return;
    for (const entry of entries) entry.root.remove();
    entries.length = 0;
    renumber();
    emit();
  });

  for (const item of options.items) add(item);
  renumber();
  return { block, read, size: () => entries.length, setError: (message) => block.header.setError(message) };
}
