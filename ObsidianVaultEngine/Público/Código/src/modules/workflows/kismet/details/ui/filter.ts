import { t } from "../../../../../core/i18n";
import { el } from "./dom";
import { matchesFilter } from "./state";
import { collapsibleOf } from "./section";

const collapsibles = ".ve-details-group, .ve-details-block";

/** ¿Se ve la propiedad dentro de `group`? (no cuenta si un plegable interior quedó oculto). */
function shown(prop: HTMLElement, group: HTMLElement): boolean {
  for (let node: HTMLElement | null = prop; node && node !== group; node = node.parentElement) {
    if (node.hidden && (node === prop || node.matches(collapsibles))) return false;
  }
  return true;
}

/**
 * Filtra las propiedades (`.ve-details-prop`) del contenedor: oculta las que
 * no encajan, despliega las secciones y bloques (arrays, structs) con
 * coincidencias (sin recordarlo) y oculta los que no tienen ninguna; un
 * título que encaja enseña todo lo suyo. Las notas se ocultan mientras se
 * busca. Con la búsqueda vacía lo restaura todo. Devuelve cuántas
 * propiedades quedan visibles.
 */
export function applyDetailFilter(root: HTMLElement, query: string): number {
  const active = query.trim() !== "";
  for (const prop of Array.from(root.querySelectorAll<HTMLElement>(".ve-details-prop"))) {
    prop.hidden = active && !matchesFilter(query, prop.dataset.detailLabel, prop.dataset.detailKey);
  }
  for (const note of Array.from(root.querySelectorAll<HTMLElement>(".ve-details-note-row"))) note.hidden = active;
  // De dentro afuera: un bloque anidado decide antes que su sección.
  for (const group of Array.from(root.querySelectorAll<HTMLElement>(collapsibles)).reverse()) {
    const collapsible = collapsibleOf(group);
    if (!active) {
      group.hidden = false;
      collapsible?.restore();
      continue;
    }
    const titled = matchesFilter(query, collapsible?.title ?? "");
    if (titled) {
      for (const inner of Array.from(group.querySelectorAll<HTMLElement>(`.ve-details-prop, ${collapsibles}`))) inner.hidden = false;
    }
    const hit = titled || Array.from(group.querySelectorAll<HTMLElement>(".ve-details-prop")).some((prop) => shown(prop, group));
    group.hidden = !hit;
    if (hit) collapsible?.setOpen(true, false);
  }
  return Array.from(root.querySelectorAll<HTMLElement>(".ve-details-prop")).filter((prop) => !prop.hidden).length;
}

/** Caja de búsqueda sobre las propiedades del panel. */
export function detailFilter(parent: HTMLElement, target: () => HTMLElement): HTMLInputElement {
  const box = el(parent, "div", { cls: "ve-details-filter" });
  const input = el(box, "input", {
    attr: { type: "search", placeholder: t("wf.details.filter"), "aria-label": t("wf.details.filter") },
  });
  input.addEventListener("input", () => {
    applyDetailFilter(target(), input.value);
  });
  return input;
}
