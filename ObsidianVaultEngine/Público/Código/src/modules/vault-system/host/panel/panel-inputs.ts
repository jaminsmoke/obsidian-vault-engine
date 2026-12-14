import { setIcon } from "obsidian";
import { PANEL_CLASS } from "./panel-classes";

/** Campo con etiqueta en línea (contenedor común de los inputs de reglas). */
export function labeledField(parent: HTMLElement, label: string): HTMLElement {
  const wrap = parent.createSpan({ cls: PANEL_CLASS.field });
  wrap.createSpan({ cls: PANEL_CLASS.fieldLabel, text: label });
  return wrap;
}

/** Input numérico de regla: confirma solo enteros válidos al cambiar. */
export function numberInput(
  parent: HTMLElement,
  label: string,
  value: number | undefined,
  max: number | undefined,
  onCommit: (value: number) => void,
): HTMLInputElement {
  const input = labeledField(parent, label).createEl("input", {
    cls: PANEL_CLASS.inputInline,
    type: "number",
  });
  input.value = value === undefined ? "" : String(value);
  if (max !== undefined) input.max = String(max);
  input.setAttribute("aria-label", label);
  input.addEventListener("change", () => {
    const parsed = Number.parseInt(input.value, 10);
    if (Number.isFinite(parsed)) onCommit(parsed);
  });
  return input;
}

/** Input de texto de regla (mismo aspecto que `numberInput`). */
export function textInput(
  parent: HTMLElement,
  label: string,
  value: string,
  onCommit?: (value: string) => void,
): HTMLInputElement {
  const input = labeledField(parent, label).createEl("input", {
    cls: PANEL_CLASS.inputInline,
    type: "text",
  });
  input.value = value;
  input.setAttribute("aria-label", label);
  if (onCommit) {
    input.addEventListener("change", () => {
      onCommit(input.value);
    });
  }
  return input;
}

export function actionButton(
  parent: HTMLElement,
  icon: string,
  label: string,
  onClick: () => void,
): HTMLButtonElement {
  const button = parent.createEl("button", {
    cls: "ve-vault-rule-action-btn",
    type: "button",
  });
  const iconEl = button.createSpan({ cls: "ve-vault-rule-action-icon" });
  setIcon(iconEl, icon);
  button.createSpan({ text: label });
  button.addEventListener("click", onClick);
  return button;
}

/** Icono Lucide de cabecera de regla o grupo. */
export function ruleIcon(parent: HTMLElement, icon: string): HTMLElement {
  const iconEl = parent.createSpan({ cls: PANEL_CLASS.ruleIcon });
  setIcon(iconEl, icon);
  return iconEl;
}

/** Fila «etiqueta · valor» de los detalles (valor en mono si `mono`). */
export function detailRow(
  parent: HTMLElement,
  label: string,
  value: string,
  mono = false,
): void {
  const line = parent.createDiv({ cls: PANEL_CLASS.detailRow });
  line.createSpan({ cls: PANEL_CLASS.detailLabel, text: label });
  line.createSpan({
    cls: mono ? `${PANEL_CLASS.detailValue} ${PANEL_CLASS.mono}` : PANEL_CLASS.detailValue,
    text: value,
  });
}
