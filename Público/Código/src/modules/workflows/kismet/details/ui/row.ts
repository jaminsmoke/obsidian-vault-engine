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
  /** Al pulsar `↩`. Sin él no hay botón. */
  onReset?: () => void;
  /** Fila a todo el ancho (arrays, código largo): etiqueta encima. */
  wide?: boolean;
};

export type DetailRow = {
  root: HTMLElement;
  label: HTMLElement;
  /** Columna derecha: aquí va el control. */
  value: HTMLElement;
  /** Recalcula si se ve `↩` (tras guardar o cambiar el valor). */
  refresh(): void;
  /** Error de validación en línea bajo el control; sin texto, lo quita. */
  setError(message?: string): void;
};

/**
 * Fila de propiedad tipo Unreal: `etiqueta | control` en dos columnas, con
 * divisoria sutil y `↩` a la derecha solo si el valor difiere del defecto.
 */
export function detailRow(parent: HTMLElement, options: DetailRowOptions): DetailRow {
  const field = detailsFieldLabel(options.key);
  const text = options.label ?? field.text;
  const root = el(parent, "div", {
    cls: options.wide ? "ve-details-prop is-wide" : "ve-details-prop",
    attr: { "data-detail-key": options.key, "data-detail-label": text },
  });
  const label = el(root, "div", { cls: "ve-details-prop-label", text });
  const tip = [options.help, field.title ?? (options.label ? options.key : undefined)].filter(Boolean).join(" · ");
  if (tip) label.title = tip;
  const value = el(root, "div", { cls: "ve-details-prop-value" });
  const reset = el(root, "button", {
    cls: "ve-details-reset", text: "↩",
    attr: { type: "button", "aria-label": t("wf.details.reset", { field: text }), title: t("wf.details.reset", { field: text }) },
  });
  const error = el(root, "div", { cls: "ve-details-prop-error", attr: { role: "alert" } });
  error.hidden = true;

  const refresh = () => {
    reset.hidden = !options.onReset || !options.read || !differsFromDefault(options.read(), options.fallback);
  };
  reset.addEventListener("click", () => options.onReset?.());
  refresh();

  return {
    root, label, value, refresh,
    setError: (message?: string) => {
      error.textContent = message ?? "";
      error.hidden = !message;
      root.classList.toggle("has-error", Boolean(message));
    },
  };
}
