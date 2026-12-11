import { setIcon } from "obsidian";
import type { VaultType } from "../model/types";

/** Identificador estable de las secciones del visor (P200; sidebar en P213,sin Contenido ni fijas separadas). */
export type PanelSectionId =
  | "issues"
  | "health"
  | "details"
  | "userRules"
  | "inheritance"
  | "advanced";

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
