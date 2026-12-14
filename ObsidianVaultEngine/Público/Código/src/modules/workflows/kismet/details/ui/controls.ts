import { t } from "../../../../../core/i18n";
import { weekdayDisplayOrder } from "../../nodes/families/event/schedule";
import type { Weekday } from "../../nodes/types";
import { el, uniqueId } from "./dom";

/**
 * Control tipado del panel Details (P248). `onCommit` se llama cuando el
 * usuario confirma (blur, Enter, cambio de casilla o de select) y el valor
 * cambió desde la última confirmación. Escape deshace lo escrito.
 */
export type Control<T> = {
  el: HTMLElement;
  get(): T;
  /** Fija el valor sin disparar `onCommit` (tras guardar o al hacer reset). */
  set(value: T): void;
  setDisabled(disabled: boolean): void;
  focus(): void;
};

type Commit = () => void;

function bindTextCommit(
  input: HTMLInputElement | HTMLTextAreaElement, onCommit: Commit | undefined, multiline: boolean,
): { mark(): void } {
  let committed = input.value;
  const commit = () => {
    if (input.value === committed) return;
    committed = input.value;
    onCommit?.();
  };
  input.addEventListener("change", commit);
  input.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      input.value = committed;
      event.preventDefault();
      return;
    }
    const enter = event.key === "Enter" && (!multiline || event.ctrlKey || event.metaKey);
    if (enter) {
      event.preventDefault();
      commit();
    }
  });
  return { mark: () => { committed = input.value; } };
}

function textLike(
  parent: HTMLElement,
  options: { value?: string; placeholder?: string; onCommit?: Commit; type?: string; cls?: string; list?: string },
): Control<string> & { input: HTMLInputElement } {
  const input = el(parent, "input", {
    cls: options.cls ?? "ve-details-input",
    attr: { type: options.type ?? "text", spellcheck: "false" },
  });
  if (options.placeholder) input.placeholder = options.placeholder;
  if (options.list) input.setAttribute("list", options.list);
  input.value = options.value ?? "";
  const binding = bindTextCommit(input, options.onCommit, false);
  return {
    el: input, input,
    get: () => input.value,
    set: (value) => { input.value = value; binding.mark(); },
    setDisabled: (disabled) => { input.disabled = disabled; },
    focus: () => input.focus(),
  };
}

export function textControl(
  parent: HTMLElement, options: { value?: string; placeholder?: string; onCommit?: Commit },
): Control<string> {
  return textLike(parent, options);
}

/** Ruta, glob o etiqueta con sugerencias opcionales (`<datalist>`). */
export function pathControl(
  parent: HTMLElement, options: { value?: string; placeholder?: string; suggestions?: string[]; onCommit?: Commit },
): Control<string> {
  let list: string | undefined;
  if (options.suggestions?.length) {
    list = uniqueId("ve-details-paths");
    const data = el(parent, "datalist", { attr: { id: list } });
    for (const suggestion of options.suggestions) el(data, "option", { attr: { value: suggestion } });
  }
  return textLike(parent, { ...options, list, cls: "ve-details-input is-path" });
}

/** Duración escrita (`3s`, `15m`, `2h`); el parseo lo hace quien guarda. */
export function durationControl(
  parent: HTMLElement, options: { value?: string; placeholder?: string; onCommit?: Commit },
): Control<string> {
  return textLike(parent, { ...options, cls: "ve-details-input is-short" });
}

/** Hora local `HH:MM`. */
export function timeControl(
  parent: HTMLElement, options: { value?: string; onCommit?: Commit },
): Control<string> {
  return textLike(parent, { ...options, placeholder: "HH:MM", cls: "ve-details-input is-short" });
}

/** Número; vacío = `undefined`. */
export function numberControl(
  parent: HTMLElement, options: { value?: number; min?: number; max?: number; placeholder?: string; onCommit?: Commit },
): Control<number | undefined> {
  const base = textLike(parent, {
    value: options.value === undefined ? "" : String(options.value),
    placeholder: options.placeholder, onCommit: options.onCommit, type: "number", cls: "ve-details-input is-short",
  });
  if (options.min !== undefined) base.input.min = String(options.min);
  if (options.max !== undefined) base.input.max = String(options.max);
  return {
    ...base,
    get: () => {
      const raw = base.input.value.trim();
      return raw === "" ? undefined : Number(raw);
    },
    set: (value) => base.set(value === undefined ? "" : String(value)),
  };
}

/** Casilla compacta alineada a la derecha de la etiqueta. */
export function toggleControl(
  parent: HTMLElement, options: { value?: boolean; label?: string; onCommit?: Commit },
): Control<boolean> {
  const input = el(parent, "input", { cls: "ve-details-toggle", attr: { type: "checkbox" } });
  if (options.label) input.setAttribute("aria-label", options.label);
  input.checked = Boolean(options.value);
  input.addEventListener("change", () => options.onCommit?.());
  return {
    el: input,
    get: () => input.checked,
    set: (value) => { input.checked = value; },
    setDisabled: (disabled) => { input.disabled = disabled; },
    focus: () => input.focus(),
  };
}

export function selectControl<T extends string>(
  parent: HTMLElement, options: { value?: T; choices: ReadonlyArray<readonly [T, string]>; onCommit?: Commit },
): Control<T> {
  const select = el(parent, "select", { cls: "ve-details-select dropdown" });
  for (const [value, label] of options.choices) {
    const option = el(select, "option", { text: label, attr: { value } });
    option.selected = value === options.value;
  }
  select.addEventListener("change", () => options.onCommit?.());
  return {
    el: select,
    get: () => select.value as T,
    set: (value) => { select.value = value; },
    setDisabled: (disabled) => { select.disabled = disabled; },
    focus: () => select.focus(),
  };
}

/** Siete chips (L…D) con `aria-pressed`; sin ninguno = todos los días. */
export function weekdaysControl(
  parent: HTMLElement, options: { value?: readonly Weekday[]; onCommit?: Commit },
): Control<Weekday[]> {
  const box = el(parent, "div", { cls: "ve-details-chips", attr: { role: "group" } });
  const chips = weekdayDisplayOrder.map((day) => {
    const chip = el(box, "button", {
      cls: "ve-details-chip", text: t(`wf.day.${day}`), attr: { type: "button", "data-day": day },
    });
    return { day, chip };
  });
  const set = (days: readonly Weekday[]) => {
    for (const { day, chip } of chips) chip.setAttribute("aria-pressed", String(days.includes(day)));
  };
  set(options.value ?? []);
  for (const { chip } of chips) {
    chip.addEventListener("click", () => {
      chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
      options.onCommit?.();
    });
  }
  return {
    el: box,
    get: () => chips.filter(({ chip }) => chip.getAttribute("aria-pressed") === "true").map(({ day }) => day),
    set,
    setDisabled: (disabled) => { for (const { chip } of chips) chip.disabled = disabled; },
    focus: () => chips[0]?.chip.focus(),
  };
}

/** Texto largo monoespaciado (DQL, YAML, JSON). Ctrl/⌘+Enter o blur confirman. */
export function codeControl(
  parent: HTMLElement, options: { value?: string; placeholder?: string; rows?: number; onCommit?: Commit },
): Control<string> {
  const area = el(parent, "textarea", { cls: "ve-details-code", attr: { spellcheck: "false" } });
  area.rows = options.rows ?? 3;
  if (options.placeholder) area.placeholder = options.placeholder;
  area.value = options.value ?? "";
  const binding = bindTextCommit(area, options.onCommit, true);
  return {
    el: area,
    get: () => area.value,
    set: (value) => { area.value = value; binding.mark(); },
    setDisabled: (disabled) => { area.disabled = disabled; },
    focus: () => area.focus(),
  };
}
