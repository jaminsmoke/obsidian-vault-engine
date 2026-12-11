import { errorMessage } from "../../../../../core/runtime/errors";
import { defaultValue, patchForKey } from "../../nodes/defaults";
import type { Control } from "../ui/controls";
import { el } from "../ui/dom";
import { detailRow, type DetailRow } from "../ui/row";
import type { PropertyContext } from "./context";

export type PropertySpec<T> = {
  /** Clave del YAML; con punto (`paginate.pageSize`) reescribe solo ese campo. */
  key: string;
  label?: string;
  help?: string;
  wide?: boolean;
  /** Pinta el control en la celda; `commit` guarda el valor actual. */
  control: (cell: HTMLElement, commit: () => void) => Control<T>;
  /**
   * Valor del editor → valor del YAML. Puede lanzar (YAML mal escrito) o
   * validar contra otros archivos. Por defecto: texto recortado, vacío = sin clave.
   */
  toYaml?: (value: T) => unknown;
  /** Patch propio cuando el campo toca varias claves (p. ej. cambiar de subtipo). */
  patch?: (value: T) => Record<string, unknown>;
  /** Sin `↩` (campos obligatorios sin defecto). */
  noReset?: boolean;
};

export type Property<T> = { row: DetailRow; control: Control<T> };

function plainYaml(value: unknown): unknown {
  return typeof value === "string" ? value.trim() || undefined : value;
}

/**
 * Fila de propiedad que se guarda sola (P249): al confirmar el control (blur,
 * Enter, cambio) valida el nodo y escribe solo ese campo. Los errores salen
 * en línea bajo el control y no se guarda nada.
 */
export function property<T>(parent: HTMLElement, context: PropertyContext, spec: PropertySpec<T>): Property<T> {
  const holder: { control?: Control<T> } = {};
  const fallback = defaultValue(context.node, spec.key);
  const save = async (patch: () => Promise<Record<string, unknown>> | Record<string, unknown>) => {
    row.setError();
    try {
      await context.commit(await patch());
    } catch (error) {
      row.setError(errorMessage(error));
    } finally {
      row.refresh();
    }
  };
  const row = detailRow(parent, {
    key: spec.key, label: spec.label, help: spec.help, wide: spec.wide, fallback,
    read: () => holder.control?.get(),
    onReset: spec.noReset ? undefined : () => void save(() => patchForKey(context.raw, spec.key, fallback)),
  });
  const control = spec.control(row.value, () => {
    void save(async () => {
      if (spec.patch) return spec.patch(control.get());
      const value = await (spec.toYaml ?? plainYaml)(control.get());
      return patchForKey(context.raw, spec.key, value);
    });
  });
  holder.control = control;
  row.refresh();
  context.lockable.push(control);
  return { row, control };
}

/** Texto de ayuda bajo una sección (no es una propiedad: el filtro no lo cuenta). */
export function hint(parent: HTMLElement, text: string, warning = false): HTMLElement {
  return el(parent, "p", { cls: warning ? "ve-details-hint mod-warning" : "ve-details-hint", text });
}

/** Botón de acción dentro de una sección (probar consulta, migrar…). */
export function sectionButton(parent: HTMLElement, context: PropertyContext, label: string, onClick: () => void): HTMLButtonElement {
  const button = el(parent, "button", { cls: "ve-details-inline-action", text: label, attr: { type: "button" } });
  button.addEventListener("click", onClick);
  context.lockable.push({ setDisabled: (disabled) => { button.disabled = disabled; } });
  return button;
}
