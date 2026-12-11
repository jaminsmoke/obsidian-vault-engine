import { findSubvault } from "./tree";
import type { ProjectVaultSnapshot, VaultZone } from "./types";

/** Nodo navegable del dashboard del Vault System (P196). */
export type DashboardTarget =
  | { kind: "project" }
  | { kind: "zone"; zone: VaultZone; path: string }
  | { kind: "subvault"; path: string };

/** Hijos clicables de un nodo, en orden estable. */
export function dashboardChildren(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): DashboardTarget[] {
  if (target.kind === "project") {
    return (["private", "public"] as const).map((zone) => ({
      kind: "zone" as const,
      zone,
      path: snapshot.protocol.zones[zone],
    }));
  }
  if (target.kind === "zone") {
    return snapshot.subvaults
      .filter((sub) => sub.protocol.zone === target.zone)
      .map((sub) => ({ kind: "subvault" as const, path: sub.path }));
  }
  return [];
}

/** Ruta Project → Zona → SubVault que corresponde al nodo. */
export function dashboardTrail(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): DashboardTarget[] {
  const project: DashboardTarget = { kind: "project" };
  if (target.kind === "project") return [project];
  if (target.kind === "zone") return [project, target];
  const sub = findSubvault(target.path, snapshot);
  if (!sub) return [project];
  return [
    project,
    {
      kind: "zone",
      zone: sub.protocol.zone,
      path: snapshot.protocol.zones[sub.protocol.zone],
    },
    target,
  ];
}

/** Etiqueta legible del nodo (título real o ruta). */
export function dashboardLabel(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): string {
  if (target.kind === "project") {
    return snapshot.protocol.title || snapshot.protocol.id;
  }
  if (target.kind === "zone") {
    return snapshot.protocol.zones[target.zone];
  }
  const sub = findSubvault(target.path, snapshot);
  return sub?.protocol.title || target.path;
}

/** Subbóvedas totales y visibles de una zona. */
export function zoneSubvaultCounts(
  snapshot: ProjectVaultSnapshot,
  zone: VaultZone,
): { total: number; visible: number } {
  return {
    total: snapshot.subvaults.filter((sub) => sub.protocol.zone === zone).length,
    visible: snapshot.visible.filter((sub) => sub.protocol.zone === zone).length,
  };
}
