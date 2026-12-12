import { el } from "./dom";

export type DetailAction = {
  id: string;
  label: string;
  /** Carácter o símbolo corto delante del texto. */
  glyph?: string;
  onClick: () => void;
  /** Acción destructiva (p. ej. borrar nodo). */
  warning?: boolean;
  /** Acción principal (p. ej. ejecutar). */
  primary?: boolean;
};

export type DetailToolbar = {
  root: HTMLElement;
  setDisabled(id: string, disabled: boolean): void;
};

/** Botones de acción del panel, arriba y sin repetir información. */
export function detailToolbar(parent: HTMLElement, actions: readonly DetailAction[]): DetailToolbar {
  const root = el(parent, "div", { cls: "ve-details-toolbar", attr: { role: "toolbar" } });
  const buttons = new Map<string, HTMLButtonElement>();
  for (const action of actions) {
    const cls = ["ve-details-action", action.warning ? "is-warning" : "", action.primary ? "is-primary" : ""]
      .filter(Boolean).join(" ");
    const button = el(root, "button", { cls, attr: { type: "button", "data-action": action.id } });
    if (action.glyph) el(button, "span", { cls: "ve-details-action-glyph", text: action.glyph, attr: { "aria-hidden": "true" } });
    el(button, "span", { text: action.label });
    button.addEventListener("click", () => action.onClick());
    buttons.set(action.id, button);
  }
  return {
    root,
    setDisabled: (id, disabled) => {
      const button = buttons.get(id);
      if (button) button.disabled = disabled;
    },
  };
}
