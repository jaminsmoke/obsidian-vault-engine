import { t } from "../../../core/i18n";
import { findSubvault, subvaultTypeDisplay } from "./tree";
import type { ProjectVaultSnapshot, VaultZone } from "./types";
import type { DashboardTarget } from "./dashboard";

/** Tono del valor de una regla fija: permitido, bloqueado o fijo. */
export type FixedRuleValueKind = "allowed" | "blocked" | "fixed";

export type FixedRuleRow = {
  id: string;
  label: string;
  valueLabel: string;
  valueKind: FixedRuleValueKind;
  why: string;
};

function zoneWord(zone: VaultZone): string {
  return zone === "private" ? t("vs.panel.zonePrivate") : t("vs.panel.zonePublic");
}

/**
 * Reglas fijas del protocolo visibles por ámbito (P205): una fila por
 * concepto con su valor resuelto, nunca pares permite/prohíbe duplicados.
 */
export function fixedRuleRows(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): FixedRuleRow[] {
  const zone: VaultZone | undefined =
    target.kind === "zone"
      ? target.zone
      : target.kind === "subvault"
        ? findSubvault(target.path, snapshot)?.protocol.zone
        : undefined;

  const remoteValue: Pick<FixedRuleRow, "valueLabel" | "valueKind"> =
    target.kind === "project"
      ? {
          valueLabel: `${zoneWord("private")}: ${t("vs.fixed.blocked")} · ${zoneWord("public")}: ${t("vs.fixed.allowed")}`,
          valueKind: "fixed",
        }
      : zone === "private"
        ? { valueLabel: t("vs.fixed.blocked"), valueKind: "blocked" }
        : { valueLabel: t("vs.fixed.allowed"), valueKind: "allowed" };

  const rows: FixedRuleRow[] = [
    {
      id: "remote",
      label: t("vs.fixed.remote"),
      ...remoteValue,
      why: t("vs.fixed.remoteWhy"),
    },
    {
      id: "zone-names",
      label: t("vs.fixed.zoneNames"),
      valueLabel: `${snapshot.protocol.zones.private}, ${snapshot.protocol.zones.public}`,
      valueKind: "fixed",
      why: t("vs.fixed.zoneNamesWhy"),
    },
    {
      id: "containment",
      label: t("vs.fixed.containment"),
      valueLabel: t("vs.fixed.fixedValue"),
      valueKind: "fixed",
      why: t("vs.fixed.containmentWhy"),
    },
  ];

  if (target.kind === "project" || zone === "private") {
    rows.push({
      id: "private-publication",
      label: t("vs.fixed.privatePublication"),
      valueLabel: t("vs.fixed.privatePublicationValue"),
      valueKind: "fixed",
      why: t("vs.fixed.privatePublicationWhy"),
    });
  }

  if (target.kind === "project") {
    rows.push({
      id: "project-id",
      label: t("vs.fixed.projectId"),
      valueLabel: snapshot.protocol.id,
      valueKind: "fixed",
      why: t("vs.fixed.projectIdWhy"),
    });
  }

  if (target.kind === "subvault") {
    const sub = findSubvault(target.path, snapshot);
    rows.push({
      id: "subvault-type-zone",
      label: t("vs.fixed.subvaultTypeZone"),
      valueLabel: sub
        ? `${subvaultTypeDisplay(sub.protocol.type)} · ${zoneWord(sub.protocol.zone)}`
        : "—",
      valueKind: "fixed",
      why: t("vs.fixed.subvaultTypeZoneWhy"),
    });
  }

  return rows;
}
