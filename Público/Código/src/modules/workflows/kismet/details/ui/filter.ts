import { t } from "../../../../../core/i18n";
import { el } from "./dom";
import { matchesFilter } from "./state";
import type { DetailSection } from "./section";

/**
 * Filtra las propiedades (`.ve-details-prop`) del contenedor: oculta las que
 * no encajan, despliega las secciones con coincidencias (sin recordarlo) y
 * oculta las que no tienen ninguna. Con la búsqueda vacía lo restaura todo.
 * Devuelve cuántas propiedades quedan visibles.
 */
export function applyDetailFilter(
  root: HTMLElement, query: string, sections: ReadonlyMap<HTMLElement, DetailSection> = new Map(),
): number {
  const active = query.trim() !== "";
  let visible = 0;
  for (const prop of Array.from(root.querySelectorAll<HTMLElement>(".ve-details-prop"))) {
    const match = !active || matchesFilter(query, prop.dataset.detailLabel, prop.dataset.detailKey);
    prop.hidden = !match;
    if (match) visible += 1;
  }
  for (const group of Array.from(root.querySelectorAll<HTMLElement>(".ve-details-group"))) {
    const section = sections.get(group);
    if (!active) {
      group.hidden = false;
      section?.restore();
      continue;
    }
    const title = group.querySelector(".ve-details-group-title")?.textContent ?? "";
    const props = Array.from(group.querySelectorAll<HTMLElement>(".ve-details-prop"));
    const hit = props.some((prop) => !prop.hidden) || matchesFilter(query, title);
    if (hit && matchesFilter(query, title)) for (const prop of props) prop.hidden = false;
    group.hidden = !hit;
    if (hit) section?.setOpen(true, false);
  }
  return visible;
}

/** Caja de búsqueda sobre las propiedades del panel. */
export function detailFilter(
  parent: HTMLElement, target: () => { root: HTMLElement; sections: ReadonlyMap<HTMLElement, DetailSection> },
): HTMLInputElement {
  const box = el(parent, "div", { cls: "ve-details-filter" });
  const input = el(box, "input", {
    attr: { type: "search", placeholder: t("wf.details.filter"), "aria-label": t("wf.details.filter") },
  });
  input.addEventListener("input", () => {
    const { root, sections } = target();
    applyDetailFilter(root, input.value, sections);
  });
  return input;
}
