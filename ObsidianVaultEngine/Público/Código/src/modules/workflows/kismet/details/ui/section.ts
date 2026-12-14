import { t } from "../../../../../core/i18n";
import { el, uniqueId } from "./dom";
import { sectionMemory, type SectionMemory } from "./state";

export type DetailSectionOptions = {
  /** Clave estable para recordar si está plegada (`familia:sección`). */
  key: string;
  title: string;
  count?: number;
  /** Abierta por defecto si no hay estado recordado (por defecto, sí). */
  open?: boolean;
  memory?: SectionMemory;
};

export type DetailSection = {
  root: HTMLElement;
  toggle: HTMLButtonElement;
  /** Botones a la derecha de la cabecera (p. ej. `+` y papelera de un array). */
  actions: HTMLElement;
  body: HTMLElement;
  isOpen(): boolean;
  /** `remember` = cambio del usuario (se guarda); el filtro abre sin recordar. */
  setOpen(open: boolean, remember?: boolean): void;
  /** Vuelve al estado elegido por el usuario (al vaciar el filtro). */
  restore(): void;
  setCount(count?: number): void;
};

/** Lo que el filtro necesita de una sección o de un bloque plegable. */
export type Collapsible = {
  /** Título con el que también se busca. */
  title: string;
  setOpen(open: boolean, remember?: boolean): void;
  restore(): void;
};

const registered = new WeakMap<HTMLElement, Collapsible>();

/** Registra un plegable (sección o bloque de array/struct) para el filtro. */
export function registerCollapsible(root: HTMLElement, collapsible: Collapsible): void {
  registered.set(root, collapsible);
}

/** Plegable pintado en ese elemento (el filtro lo abre y lo restaura). */
export function collapsibleOf(root: HTMLElement): Collapsible | undefined {
  return registered.get(root);
}

/** Texto del contador: «1 elemento» / «3 elementos». */
export function countLabel(count: number): string {
  return t(count === 1 ? "wf.details.itemsOne" : "wf.details.itemsMany", { count });
}

/**
 * Sección plegable tipo Unreal (`▼ Título` / `▶ Título`). La cabecera es un
 * botón con `aria-expanded`; Enter/Espacio alternan y ←/→ pliegan o despliegan.
 */
export function detailSection(parent: HTMLElement, options: DetailSectionOptions): DetailSection {
  const memory = options.memory ?? sectionMemory;
  const root = el(parent, "section", { cls: "ve-details-group", attr: { "data-detail-section": options.key } });
  const header = el(root, "div", { cls: "ve-details-group-header" });
  const bodyId = uniqueId("ve-details-group");
  const toggle = el(header, "button", {
    cls: "ve-details-group-toggle", attr: { type: "button", "aria-controls": bodyId },
  });
  const caret = el(toggle, "span", { cls: "ve-details-caret", attr: { "aria-hidden": "true" } });
  el(toggle, "span", { cls: "ve-details-group-title", text: options.title });
  const count = el(header, "span", { cls: "ve-details-group-count" });
  const actions = el(header, "div", { cls: "ve-details-group-actions" });
  const body = el(root, "div", { cls: "ve-details-group-body", attr: { id: bodyId, role: "group" } });

  let open = false;
  const apply = (next: boolean) => {
    open = next;
    caret.textContent = next ? "▼" : "▶";
    toggle.setAttribute("aria-expanded", String(next));
    root.classList.toggle("is-collapsed", !next);
    body.hidden = !next;
  };
  const setOpen = (next: boolean, remember = true) => {
    if (remember) memory.remember(options.key, next);
    apply(next);
  };
  apply(memory.isOpen(options.key, options.open ?? true));

  toggle.addEventListener("click", () => setOpen(!open));
  toggle.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" && !open) { setOpen(true); event.preventDefault(); }
    if (event.key === "ArrowLeft" && open) { setOpen(false); event.preventDefault(); }
  });

  const setCount = (value?: number) => {
    count.textContent = value === undefined ? "" : countLabel(value);
    count.hidden = value === undefined;
  };
  setCount(options.count);

  const restore = () => apply(memory.isOpen(options.key, options.open ?? true));
  const section: DetailSection = {
    root, toggle, actions, body, setCount, setOpen, restore,
    isOpen: () => open,
  };
  registerCollapsible(root, { title: options.title, setOpen, restore });
  return section;
}
