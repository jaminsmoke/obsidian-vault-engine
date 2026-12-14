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
  /** Columna de valor: aquí va el control (y, a su derecha, `↩` cuando aplica). */
  value: HTMLElement;
  /** Recalcula si se monta `↩` (tras guardar o cambiar el valor). */
  refresh(): void;
  /** Error de validación en línea bajo el control; sin texto, lo quita. */
  setError(message?: string): void;
};

/**
 * Esqueleto de fila de la rejilla Details (P255): exactamente dos columnas,
 * `Nombre | Valor`. Todas las filas del panel lo usan, también las de solo
 * lectura, notas, cabeceras de array y subfilas. No hay tercera columna:
 * `↩` vive dentro del valor.
 */
export function detailCells(parent: HTMLElement, cls: string): { root: HTMLElement; label: HTMLElement; value: HTMLElement } {
  const root = el(parent, "div", { cls: `ve-details-row ${cls}` });
  const label = el(root, "div", { cls: "ve-details-prop-label" });
  const value = el(root, "div", { cls: "ve-details-prop-value" });
  return { root, label, value };
}

/**
 * Fila de propiedad tipo Unreal: `etiqueta | control`, con divisoria
 * continua. `↩` solo se monta, al final de la celda de valor, cuando el
 * valor difiere del defecto; en reposo la fila son dos columnas puras.
 */
export function detailRow(parent: HTMLElement, options: DetailRowOptions): DetailRow {
  const field = detailsFieldLabel(options.key);
  const text = options.label ?? field.text;
  const { root, label, value } = detailCells(parent, options.tall ? "ve-details-prop is-tall" : "ve-details-prop");
  root.setAttribute("data-detail-key", options.key);
  root.setAttribute("data-detail-label", text);
  label.textContent = text;
  label.title = [text, options.help, field.title ?? (options.label ? options.key : undefined)].filter(Boolean).join(" · ");
  const reset = parent.ownerDocument.createElement("button");
  reset.className = "ve-details-reset";
  reset.textContent = "↩";
  reset.type = "button";
  reset.setAttribute("aria-label", t("wf.details.reset", { field: text }));
  reset.title = t("wf.details.reset", { field: text });
  reset.addEventListener("click", () => options.onReset?.());
  const error = parent.ownerDocument.createElement("div");
  error.className = "ve-details-prop-error";
  error.setAttribute("role", "alert");

  const refresh = () => {
    const dirty = Boolean(options.onReset && options.read && differsFromDefault(options.read(), options.fallback));
    if (!dirty) {
      reset.remove();
      return;
    }
    // Siempre a la derecha del control y antes del error.
    if (error.parentElement === value) value.insertBefore(reset, error);
    else value.appendChild(reset);
  };
  refresh();

  return {
    root, label, value, refresh,
    setError: (message?: string) => {
      error.textContent = message ?? "";
      if (message) value.appendChild(error);
      else error.remove();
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
 * Nota o aviso (P255): una sola celda a todo el ancho de la fila, sin carril
 * de nombre vacío (no es una propiedad: el filtro la oculta mientras busca).
 */
export function detailNote(parent: HTMLElement, text: string, warning = false): HTMLElement {
  const root = el(parent, "div", { cls: "ve-details-note-row" });
  el(root, "span", { cls: warning ? "ve-details-hint is-warning" : "ve-details-hint", text });
  return root;
}
