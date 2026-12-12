import { el, uniqueId } from "./dom";
import { detailRow, type DetailRow } from "./row";
import { registerCollapsible } from "./section";
import { sectionMemory, type SectionMemory } from "./state";

export type DetailBlockOptions = {
  /** Clave estable (filtro, foco y memoria de plegado). */
  key: string;
  label: string;
  help?: string;
  /** Desplegado por defecto si no hay estado recordado (por defecto, sí). */
  open?: boolean;
  memory?: SectionMemory;
};

export type DetailBlock = {
  root: HTMLElement;
  /** Fila de cabecera en la rejilla: `▼ Nombre | resumen y acciones | ↩`. */
  header: DetailRow;
  /** Filas hijas, sangradas un nivel y con línea guía. */
  children: HTMLElement;
  isOpen(): boolean;
  setOpen(open: boolean, remember?: boolean): void;
};

/** Contenedor de filas hijas un nivel por debajo de `parent`. */
export function detailChildren(parent: HTMLElement): HTMLElement {
  const depth = Number(parent.closest<HTMLElement>(".ve-details-children")?.dataset.depth ?? 0) + 1;
  const children = el(parent, "div", {
    cls: "ve-details-children", attr: { role: "group", "data-depth": String(depth) },
  });
  children.style.setProperty("--ve-details-depth", String(depth));
  return children;
}

/**
 * Bloque plegable dentro de la rejilla (P254), como los structs y arrays de
 * Unreal: la cabecera es una fila más (`▼ Nombre | … | ↩`) y sus hijos van
 * debajo con sangría y línea guía, sin salir de los tres carriles.
 */
export function detailBlock(parent: HTMLElement, options: DetailBlockOptions): DetailBlock {
  const memory = options.memory ?? sectionMemory;
  const root = el(parent, "div", { cls: "ve-details-block", attr: { "data-detail-block": options.key } });
  const header = detailRow(root, { key: options.key, label: options.label, help: options.help });
  header.root.classList.remove("ve-details-prop");
  header.root.classList.add("ve-details-block-header");
  header.label.textContent = "";
  const childrenId = uniqueId("ve-details-block");
  const toggle = el(header.label, "button", {
    cls: "ve-details-block-toggle", attr: { type: "button", "aria-controls": childrenId },
  });
  const caret = el(toggle, "span", { cls: "ve-details-caret", attr: { "aria-hidden": "true" } });
  el(toggle, "span", { cls: "ve-details-block-title", text: options.label });
  const children = detailChildren(root);
  children.id = childrenId;

  let open = false;
  const apply = (next: boolean) => {
    open = next;
    caret.textContent = next ? "▼" : "▶";
    toggle.setAttribute("aria-expanded", String(next));
    root.classList.toggle("is-collapsed", !next);
    children.hidden = !next;
  };
  const setOpen = (next: boolean, remember = true) => {
    if (remember) memory.remember(options.key, next);
    apply(next);
  };
  const restore = () => apply(memory.isOpen(options.key, options.open ?? true));
  restore();
  toggle.addEventListener("click", () => setOpen(!open));
  toggle.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" && !open) { setOpen(true); event.preventDefault(); }
    if (event.key === "ArrowLeft" && open) { setOpen(false); event.preventDefault(); }
  });
  registerCollapsible(root, { title: options.label, setOpen, restore });
  return { root, header, children, setOpen, isOpen: () => open };
}
