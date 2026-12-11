import {
  optionalLayersForTarget,
  resolveOptionalRules,
  type RuleLayer,
} from "../protocol/rules";
import type { DashboardTarget } from "./dashboard";
import type { VaultTreeRole } from "./tree";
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

/** Borrador del nodo abierto; `publicAccess` presente = se aplica (undefined = heredar). */
export type CascadeDraft = {
  title?: string;
  publicAccess?: PublicAccess;
};

function buildRows(layers: RuleLayer[]): CascadeRow[] {
  const resolved = resolveOptionalRules(layers);
  const rulesAt = (role: VaultTreeRole) =>
    layers.find((layer) => layer.scope === role)?.rules;
  const project = rulesAt("project");
  const zone = rulesAt("zone");
  const subvault = rulesAt("subvault");

  return [
    {
      field: "title",
      levels: {
        project: project?.title,
        zone: zone?.title,
        subvault: subvault?.title,
      },
      effective: resolved.title.value,
      source: resolved.title.source,
    },
    {
      field: "publicAccess",
      levels: {
        project: project?.publicAccess,
        zone: zone?.publicAccess,
        subvault: subvault?.publicAccess,
      },
      effective: resolved.publicAccess.value,
      source: resolved.publicAccess.source,
    },
  ];
}

/** Filas campo × Project/Zona/SubVault de la cascada del nodo. */
export function cascadeRows(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): CascadeRow[] {
  return buildRows(optionalLayersForTarget(snapshot, target));
}

/**
 * Cascada con el borrador aplicado al nivel abierto (P202): el efectivo que
 * verá el usuario es exactamente el que se guardaría.
 */
export function cascadeRowsAfterDraft(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  draft: CascadeDraft,
): CascadeRow[] {
  const hasAccess = "publicAccess" in draft;
  const layers = optionalLayersForTarget(snapshot, target).map((layer) => {
    if (layer.scope !== target.kind) return layer;
    const rules = { ...layer.rules };
    if (hasAccess) {
      if (draft.publicAccess === undefined) {
        delete rules.publicAccess;
      } else {
        rules.publicAccess = draft.publicAccess;
      }
    }
    if (draft.title !== undefined) rules.title = draft.title;
    return { ...layer, rules };
  });
  return buildRows(layers);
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
  const rows = cascadeRowsAfterDraft(snapshot, target, { publicAccess: draft });
  const row = rows.find((entry) => entry.field === "publicAccess");
  return row?.effective as PublicAccess | undefined;
}
