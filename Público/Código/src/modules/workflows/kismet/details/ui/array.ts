import { t } from "../../../../../core/i18n";
import { el } from "./dom";
import { detailSection, type DetailSection } from "./section";
import type { SectionMemory } from "./state";

export type DetailArrayOptions<T> = {
  key: string;
  title: string;
  items: readonly T[];
  /** Elemento nuevo al pulsar `+`. */
  create: () => T;
  /**
   * Pinta un elemento en `row`. Devuelve cómo leerlo. `changed()` avisa de que
   * el usuario confirmó un cambio en ese elemento.
   */
  render: (row: HTMLElement, item: T, index: number, changed: () => void) => () => T;
  /** Lista completa tras añadir, quitar, vaciar o confirmar un elemento. */
  onChange: (items: T[]) => void;
  /** Etiqueta del índice (`[0]`, o la clave en mapas). Por defecto, la posición. */
  indexLabel?: (item: T, index: number) => string;
  open?: boolean;
  memory?: SectionMemory;
  /** Si `+` debe avisar de inmediato (por defecto no: un elemento vacío aún no es válido). */
  commitOnAdd?: boolean;
};

export type DetailArray<T> = {
  section: DetailSection;
  read(): T[];
  size(): number;
};

/**
 * Array tipo Unreal: cabecera `Título · 3 elementos [+] [🗑]` y filas
 * compactas con su índice y su papelera.
 */
export function detailArray<T>(parent: HTMLElement, options: DetailArrayOptions<T>): DetailArray<T> {
  const section = detailSection(parent, {
    key: options.key, title: options.title, open: options.open, memory: options.memory,
  });
  section.root.classList.add("is-array");
  const list = el(section.body, "div", { cls: "ve-details-array" });
  const entries: Array<{ row: HTMLElement; index: HTMLElement; read: () => T }> = [];
  const read = () => entries.map((entry) => entry.read());
  const emit = () => options.onChange(read());

  const renumber = () => {
    entries.forEach((entry, index) => {
      entry.index.textContent = options.indexLabel ? options.indexLabel(entry.read(), index) : `[${index}]`;
    });
    section.setCount(entries.length);
    clear.disabled = entries.length === 0;
  };

  const add = (item: T) => {
    const row = el(list, "div", { cls: "ve-details-array-item" });
    const index = el(row, "span", { cls: "ve-details-array-index" });
    const content = el(row, "div", { cls: "ve-details-array-content" });
    const remove = el(row, "button", {
      cls: "ve-details-icon-button", text: "🗑",
      attr: { type: "button", "aria-label": t("wf.details.removeItem"), title: t("wf.details.removeItem") },
    });
    const entry = { row, index, read: () => item };
    entry.read = options.render(content, item, entries.length, () => { renumber(); emit(); });
    remove.addEventListener("click", () => {
      const at = entries.indexOf(entry);
      if (at >= 0) entries.splice(at, 1);
      row.remove();
      renumber();
      emit();
    });
    entries.push(entry);
  };

  const plus = el(section.actions, "button", {
    cls: "ve-details-icon-button", text: "+",
    attr: { type: "button", "aria-label": t("wf.details.addItem"), title: t("wf.details.addItem") },
  });
  const clear = el(section.actions, "button", {
    cls: "ve-details-icon-button", text: "🗑",
    attr: { type: "button", "aria-label": t("wf.details.clearItems"), title: t("wf.details.clearItems") },
  });
  plus.addEventListener("click", () => {
    add(options.create());
    section.setOpen(true);
    renumber();
    if (options.commitOnAdd) emit();
  });
  clear.addEventListener("click", () => {
    if (!entries.length) return;
    for (const entry of entries) entry.row.remove();
    entries.length = 0;
    renumber();
    emit();
  });

  for (const item of options.items) add(item);
  renumber();
  return { section, read, size: () => entries.length };
}
