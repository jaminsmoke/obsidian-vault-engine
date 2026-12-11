import {
  optionalLayersForTarget,
  resolveOptionalRules,
  type RuleLayer,
} from "../protocol/rules";
import type { DashboardTarget } from "./dashboard";
import { findSubvault, type VaultTreeRole } from "./tree";
import type { PublicAccess, ProjectVaultSnapshot } from "./types";

export type CascadeField = "title" | "publicAccess";

export type CascadeRow = {
  field: CascadeField;
  /** Valor propio de cada nivel (sin resolver). */
  levels: {
    project?: string;
    zone?: string;
    subvault?: string;
  };
  /** Valor efectivo y de dónde viene. */
  effective?: string;
  source?: VaultTreeRole;
};

/** Filas campo × Project/Zona/SubVault de la cascada del nodo. */
export function cascadeRows(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): CascadeRow[] {
  const sub =
    target.kind === "subvault" ? findSubvault(target.path, snapshot) : undefined;
  const zone =
    target.kind === "zone"
      ? target.zone
      : sub?.protocol.zone;
  const zoneRules = zone ? snapshot.protocol.zoneRules?.[zone] : undefined;
  const layers = optionalLayersForTarget(snapshot, target);
  const resolved = resolveOptionalRules(layers);

  return [
    {
      field: "title",
      levels: {
        project: snapshot.protocol.title,
        zone: zoneRules?.title,
        subvault: sub?.protocol.title,
      },
      effective: resolved.title.value,
      source: resolved.title.source,
    },
    {
      field: "publicAccess",
      levels: {
        project: snapshot.protocol.rules?.publicAccess,
        zone: zoneRules?.publicAccess,
        subvault: sub?.protocol.publicAccess,
      },
      effective: resolved.publicAccess.value,
      source: resolved.publicAccess.source,
    },
  ];
}

/**
 * `publicAccess` efectivo si el nodo actual pasara a `draft`
 * (undefined = heredar). Sirve para confirmar antes de guardar.
 */
export function effectiveAfterDraft(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  draft: PublicAccess | undefined,
): PublicAccess | undefined {
  const role: VaultTreeRole = target.kind;
  const layers: RuleLayer[] = optionalLayersForTarget(snapshot, target).map(
    (layer) => {
      if (layer.scope !== role) return layer;
      const rules = { ...layer.rules };
      if (draft === undefined) {
        delete rules.publicAccess;
      } else {
        rules.publicAccess = draft;
      }
      return { ...layer, rules };
    },
  );
  return resolveOptionalRules(layers).publicAccess.value;
}
