import { setIcon } from "obsidian";
import type { VaultType } from "../model/types";

/** Identificador estable de las secciones del panel (P200; Protocolo fuera en P203; Reglas→Herencia y fijas en P205). */
export type PanelSectionId =
  | "issues"
  | "health"
  | "details"
  | "userRules"
  | "inheritance"
  | "fixedRules"
  | "content"
  | "advanced";

export type PanelSectionState = Record<PanelSectionId, boolean>;

/** Estado por defecto por sesión del modal; se conserva entre renders. */
export function defaultPanelSectionState(): PanelSectionState {
  return {
    issues: true,
    health: true,
    details: true,
    userRules: true,
    inheritance: true,
    fixedRules: true,
    content: true,
    advanced: false,
  };
}

export type PanelSectionHandle = {
  details: HTMLDetailsElement;
  body: HTMLElement;
  setSummary: (text: string) => void;
};

/**
 * Sección colapsable con cabecera clicable (`details`/`summary`, foco nativo).
 * El estado abierto/cerrado lo guarda quien renderiza para reaplicarlo.
 */
export function panelSection(
  parent: HTMLElement,
  title: string,
  open: boolean,
  icon?: string,
  summaryText?: string,
): PanelSectionHandle {
  const details = parent.createEl("details", { cls: "ve-vault-section" });
  details.open = open;
  const summary = details.createEl("summary", { cls: "ve-vault-section-head" });
  if (icon) {
    const iconEl = summary.createSpan({ cls: "ve-vault-section-icon" });
    setIcon(iconEl, icon);
  }
  summary.createSpan({ cls: "ve-vault-section-title", text: title });
  const summaryEl = summary.createSpan({ cls: "ve-vault-section-summary" });
  if (summaryText) summaryEl.setText(summaryText);
  const body = details.createDiv({ cls: "ve-vault-section-body" });
  return {
    details,
    body,
    setSummary: (text) => summaryEl.setText(text),
  };
}

/** «Nombre · Ámbito» para el título del modal (P200). */
export function panelModalTitle(label: string, scope: string): string {
  return `${label} · ${scope}`;
}

/** Icono Lucide del nodo abierto. */
export function panelTargetIcon(
  kind: "project" | "zone" | "subvault",
  type?: VaultType,
): string {
  if (kind === "project") return "boxes";
  if (kind === "zone") return "folder";
  switch (type) {
    case "documental":
      return "book-open";
    case "codigo":
      return "code";
    case "logica":
      return "workflow";
    default:
      return "file-text";
  }
}

/** Pinta icono + título en `titleEl` sin tocar el botón de cierre del modal. */
export function renderPanelTitle(
  titleEl: HTMLElement,
  label: string,
  scope: string,
  kind: "project" | "zone" | "subvault",
  type?: VaultType,
): void {
  titleEl.empty();
  const icon = titleEl.createSpan({ cls: "ve-vault-title-icon" });
  setIcon(icon, panelTargetIcon(kind, type));
  titleEl.createSpan({ cls: "ve-vault-title-text", text: panelModalTitle(label, scope) });
}
