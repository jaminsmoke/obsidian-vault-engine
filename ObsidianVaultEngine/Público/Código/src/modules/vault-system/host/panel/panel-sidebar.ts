import { setIcon } from "obsidian";
import { t } from "../../../../core/i18n";
import {
  dashboardChildren,
  dashboardLabel,
  type DashboardTarget,
} from "../../model/dashboard";
import { findSubvault } from "../../model/tree";
import type { ProjectVaultSnapshot } from "../../model/types";
import { issuesForTarget } from "../../model/issues";
import { panelTargetIcon, type PanelSectionId } from "./panel-sections";

function sameDashboardTarget(a: DashboardTarget, b: DashboardTarget): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === "project") return true;
  if (a.kind === "zone" && b.kind === "zone") return a.zone === b.zone && a.path === b.path;
  if (a.kind === "subvault" && b.kind === "subvault") return a.path === b.path;
  return false;
}

type TreeNode = { target: DashboardTarget; depth: number };

function flattenTree(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  depth: number,
  out: TreeNode[],
): void {
  out.push({ target, depth });
  for (const child of dashboardChildren(snapshot, target)) {
    flattenTree(snapshot, child, depth + 1, out);
  }
}

/** Árbol de nodos Proyecto → Zonas → SubVaults del sidebar (P213). */
export function renderPanelSidebar(
  parent: HTMLElement,
  options: {
    snapshot: ProjectVaultSnapshot;
    selected: DashboardTarget;
    onSelect: (target: DashboardTarget) => void;
  },
): void {
  const { snapshot, selected } = options;
  const tree = parent.createDiv({ cls: "ve-vault-tree" });
  tree.createDiv({ cls: "ve-vault-sidebar-heading", text: t("vs.panel.sidebarScopes") });
  const nodes: TreeNode[] = [];
  flattenTree(snapshot, { kind: "project" }, 0, nodes);

  for (const node of nodes) {
    const row = tree.createEl("button", {
      cls: "ve-vault-tree-row",
      type: "button",
    });
    row.dataset.depth = String(node.depth);
    row.dataset.kind = node.target.kind;
    row.setAttribute("title", node.target.kind === "project" ? snapshot.root || "/" : node.target.path);
    if (sameDashboardTarget(node.target, selected)) row.dataset.current = "true";
    row.setAttribute(
      "aria-current",
      sameDashboardTarget(node.target, selected) ? "true" : "false",
    );

    const sub =
      node.target.kind === "subvault" ? findSubvault(node.target.path, snapshot) : undefined;
    const icon = row.createSpan({ cls: "ve-vault-tree-icon" });
    setIcon(icon, panelTargetIcon(node.target.kind, sub?.protocol.type));
    row.createSpan({
      cls: "ve-vault-tree-label",
      text: dashboardLabel(snapshot, node.target),
    });

    const count = issuesForTarget(snapshot, node.target).length;
    if (count > 0) {
      row.createSpan({ cls: "ve-vault-tree-badge", text: String(count) });
    }
    row.addEventListener("click", () => options.onSelect(node.target));
  }
}

/** Secciones del menú para un nodo (P213): Alertas con badge, Detalles segunda. */
export function panelSectionsForNode(
  snapshot: ProjectVaultSnapshot,
  node: DashboardTarget,
  showsHealth: boolean,
): PanelSectionMenuItem[] {
  const issues = issuesForTarget(snapshot, node).length;
  const sections: PanelSectionMenuItem[] = [
    {
      id: "issues",
      label: t("vs.panel.issues"),
      icon: "shield-alert",
      ...(issues > 0 ? { badge: issues } : {}),
    },
    { id: "details", label: t("vs.panel.details"), icon: "info" },
  ];
  if (showsHealth) {
    sections.push({ id: "health", label: t("vs.panel.health"), icon: "heart-pulse" });
  }
  sections.push(
    { id: "userRules", label: t("vs.panel.rules"), icon: "list-checks" },
    { id: "inheritance", label: t("vs.panel.inheritance"), icon: "corner-up-left" },
    { id: "advanced", label: t("vs.panel.advanced"), icon: "settings" },
  );
  return sections;
}

export type PanelSectionMenuItem = {
  id: PanelSectionId;
  label: string;
  icon: string;
  badge?: number;
};

/** Menú de secciones del nodo seleccionado (P213), estilo Ajustes. */
export function renderPanelSectionMenu(
  parent: HTMLElement,
  options: {
    sections: PanelSectionMenuItem[];
    active: PanelSectionId;
    onSelect: (id: PanelSectionId) => void;
  },
): void {
  const menu = parent.createDiv({ cls: "ve-vault-section-menu" });
  menu.createDiv({ cls: "ve-vault-sidebar-heading", text: t("vs.panel.sidebarSections") });
  for (const section of options.sections) {
    const item = menu.createEl("button", {
      cls: "ve-vault-section-menu-item",
      type: "button",
    });
    item.dataset.section = section.id;
    if (section.id === options.active) item.dataset.active = "true";
    item.setAttribute("aria-current", section.id === options.active ? "true" : "false");
    const icon = item.createSpan({ cls: "ve-vault-section-menu-icon" });
    setIcon(icon, section.icon);
    item.createSpan({ text: section.label });
    if (section.badge && section.badge > 0) {
      item.createSpan({ cls: "ve-vault-section-badge", text: String(section.badge) });
    }
    item.addEventListener("click", () => options.onSelect(section.id));
  }
}
