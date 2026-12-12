import { t } from "../../../../../core/i18n";
import { detailsFieldLabel } from "../../../../../ui/field-label";
import { el } from "./dom";
import { differsFromDefault } from "./state";

export type DetailRowOptions = {
  /** Clave técnica (`limit`, `paginate.pageSize`…): etiqueta, filtro y `title`. */
  key: string;
  /** Etiqueta visible; sin ella sale de `detailsFieldLabel(key)`. */
  label?: string;
  help?: string;
  /** Valor por defecto para `↩` (`undefined` = vaciar el campo). */
  fallback?: unknown;
  /** Valor actual en forma de editor; decide si se ve `↩`. */
  read?: () => unknown;
  /** Al pulsar `↩`. Sin él no hay botón (la celda sigue ahí). */
  onReset?: () => void;
  /** Control alto (código, chips): alinea la fila arriba. */
  tall?: boolean;
};

export type DetailRow = {
  root: HTMLElement;
  label: HTMLElement;
  /** Carril central: aquí va el control. */
  value: HTMLElement;
  /** Carril derecho (siempre presente): `↩`. */
  reset: HTMLElement;
  /** Recalcula si se ve `↩` (tras guardar o cambiar el valor). */
  refresh(): void;
  /** Error de validación en línea bajo el control; sin texto, lo quita. */
  setError(message?: string): void;
};

/**
 * Esqueleto de fila de la rejilla Details (P254): tres carriles fijos
 * `Nombre | Valor | ↩`. Todas las filas del panel lo usan, también las de
 * solo lectura, notas, cabeceras de array y subfilas.
 */
export function detailCells(parent: HTMLElement, cls: string): { root: HTMLElement; label: HTMLElement; value: HTMLElement; reset: HTMLElement } {
  const root = el(parent, "div", { cls: `ve-details-row ${cls}` });
  const label = el(root, "div", { cls: "ve-details-prop-label" });
  const value = el(root, "div", { cls: "ve-details-prop-value" });
  const reset = el(root, "div", { cls: "ve-details-prop-reset" });
  return { root, label, value, reset };
}

/**
 * Fila de propiedad tipo Unreal: `etiqueta | control | ↩` en la rejilla,
 * con divisoria continua y `↩` solo si el valor difiere del defecto.
 */
export function detailRow(parent: HTMLElement, options: DetailRowOptions): DetailRow {
  const field = detailsFieldLabel(options.key);
  const text = options.label ?? field.text;
  const cells = detailCells(parent, options.tall ? "ve-details-prop is-tall" : "ve-details-prop");
  const { root, label, value } = cells;
  root.setAttribute("data-detail-key", options.key);
  root.setAttribute("data-detail-label", text);
  label.textContent = text;
  const tip = [text, options.help, field.title ?? (options.label ? options.key : undefined)].filter(Boolean).join(" · ");
  label.title = tip;
  const reset = el(cells.reset, "button", {
    cls: "ve-details-reset", text: "↩",
    attr: { type: "button", "aria-label": t("wf.details.reset", { field: text }), title: t("wf.details.reset", { field: text }) },
  });
  const error = el(value, "div", { cls: "ve-details-prop-error", attr: { role: "alert" } });
  error.hidden = true;

  const refresh = () => {
    reset.hidden = !options.onReset || !options.read || !differsFromDefault(options.read(), options.fallback);
  };
  reset.addEventListener("click", () => options.onReset?.());
  refresh();

  return {
    root, label, reset: cells.reset, refresh,
    value,
    setError: (message?: string) => {
      error.textContent = message ?? "";
      error.hidden = !message;
      // El error va siempre detrás del control, debajo en el carril de valor.
      if (error !== value.lastElementChild) value.appendChild(error);
      root.classList.toggle("has-error", Boolean(message));
    },
  };
}

/** Fila de solo lectura: `Nombre | texto`. */
export function detailInfo(parent: HTMLElement, options: { key: string; label: string; text?: string; help?: string }): DetailRow {
  const row = detailRow(parent, { key: options.key, label: options.label, help: options.help });
  row.root.classList.add("is-readonly");
  if (options.text !== undefined) el(row.value, "span", { cls: "ve-details-readonly", text: options.text });
  return row;
}

/**
 * Nota o aviso dentro de la rejilla: carril de nombre vacío y texto en el de
 * valor (no es una propiedad: el filtro la oculta mientras busca).
 */
export function detailNote(parent: HTMLElement, text: string, warning = false): HTMLElement {
  const cells = detailCells(parent, "ve-details-note-row");
  el(cells.value, "span", { cls: warning ? "ve-details-hint mod-warning" : "ve-details-hint", text });
  return cells.root;
}
