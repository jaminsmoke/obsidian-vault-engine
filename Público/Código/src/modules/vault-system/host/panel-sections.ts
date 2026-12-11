import { setIcon } from "obsidian";
import { t } from "../../../core/i18n";
import type { VaultTreeRole } from "../model/tree";
import type { VaultType } from "../model/types";

/** Identificador estable de las secciones del visor (P200; sidebar en P213,sin Contenido ni fijas separadas). */
export type PanelSectionId =
  | "issues"
  | "health"
  | "details"
  | "userRules"
  | "inheritance"
  | "advanced";

/** Nombre del ámbito («Proyecto», «Zona», «SubVault») para títulos y herencia. */
export function panelScopeLabel(role: VaultTreeRole): string {
  switch (role) {
    case "project":
      return t("vs.panel.scope.project");
    case "zone":
      return t("vs.panel.scope.zone");
    case "subvault":
      return t("vs.panel.scope.subvault");
    default: {
      const _exhaustive: never = role;
      return _exhaustive;
    }
  }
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
  titleEl.createSpan({ cls: "ve-vault-title-text", text: `${label} · ${scope}` });
}
