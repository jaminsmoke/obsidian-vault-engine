/**
 * Estado de borradores del panel de control (P232): valores iniciales, borrador,
 * dirty y lista de cambios. Puro (sin DOM ni `obsidian`) para testearlo aislado.
 */
import { t } from "../../../../core/i18n";
import type { DashboardTarget } from "../../model/dashboard";
import { cascadeRowsAfterDraft, effectiveAfterDraft } from "../../model/cascade";
import { findSubvault } from "../../model/tree";
import { ownScopeUserRules } from "../../model/user-rules";
import type { ProjectVaultSnapshot, PublicAccess, ScopeUserRule } from "../../model/types";
import { PROJECT_VAULT_PROTOCOL_NAME, SUBVAULT_PROTOCOL_NAME } from "../../model/paths";
import {
  allowsPublicAccessRule,
  optionalLayersForTarget,
  resolveOptionalRules,
} from "../../protocol/rules";
import { serializeProjectVaultProtocol, serializeSubVaultProtocol } from "../../protocol/format";

/** Valores editables del nivel abierto. */
export type ControlDraftValues = {
  title: string;
  publicAccess: PublicAccess | undefined;
  customRules: ScopeUserRule[];
};

/** Borrador en edición frente a lo guardado al abrir/navegar. */
export type ControlDraftState = {
  draft: ControlDraftValues;
  initial: ControlDraftValues;
};

function cloneRules(rules: ScopeUserRule[]): ScopeUserRule[] {
  return JSON.parse(JSON.stringify(rules)) as ScopeUserRule[];
}

/** Valor propio del nivel abierto (no el heredado). */
export function ownPublicAccess(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): PublicAccess | undefined {
  if (target.kind === "project") return snapshot.protocol.rules?.publicAccess;
  if (target.kind === "zone") return snapshot.protocol.zoneRules?.[target.zone]?.publicAccess;
  return findSubvault(target.path, snapshot)?.protocol.publicAccess;
}

/** Borrador recién leído del snapshot (borrador e inicial independientes). */
export function createDraftState(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): ControlDraftState {
  const resolved = resolveOptionalRules(optionalLayersForTarget(snapshot, target));
  const draft: ControlDraftValues = {
    title: resolved.title.value ?? "",
    publicAccess: ownPublicAccess(snapshot, target),
    customRules: ownScopeUserRules(snapshot, target),
  };
  return { draft, initial: { ...draft, customRules: cloneRules(draft.customRules) } };
}

/** Solo Project y Subvault tienen título propio. */
export function canEditTitle(target: DashboardTarget): boolean {
  return target.kind === "project" || target.kind === "subvault";
}

/** `publicAccess` editable: Project, zonas y subbóvedas que lo admiten. */
export function canEditPublicAccess(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
): boolean {
  if (target.kind === "project" || target.kind === "zone") return true;
  const sub = findSubvault(target.path, snapshot);
  return sub ? allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type) : false;
}

/** Qué partes del borrador difieren de lo guardado. */
export function draftDirtyParts(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  state: ControlDraftState,
): { title: boolean; access: boolean; customRules: boolean } {
  const { draft, initial } = state;
  return {
    title: canEditTitle(target) && draft.title.trim() !== initial.title,
    access:
      canEditPublicAccess(snapshot, target) && draft.publicAccess !== initial.publicAccess,
    customRules: JSON.stringify(draft.customRules) !== JSON.stringify(initial.customRules),
  };
}

export function isDraftDirty(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  state: ControlDraftState,
): boolean {
  const parts = draftDirtyParts(snapshot, target, state);
  return parts.title || parts.access || parts.customRules;
}

/** Etiqueta de un valor de `publicAccess` (vacío = sin fijar / heredar). */
export function publicAccessLabel(
  target: DashboardTarget,
  value: PublicAccess | undefined,
): string {
  if (value === "allow") return t("vs.panel.publicAccessAllow");
  if (value === "deny") return t("vs.panel.publicAccessDeny");
  return target.kind === "project" ? t("vs.panel.valueUnset") : t("vs.panel.valueInherit");
}

/** Cambios pendientes legibles (pie del panel y su tooltip). */
export function draftChangeList(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  state: ControlDraftState,
): string[] {
  const parts = draftDirtyParts(snapshot, target, state);
  const { draft, initial } = state;
  const changes: string[] = [];
  if (parts.title) {
    changes.push(t("vs.panel.changeTitle", { from: initial.title, to: draft.title.trim() }));
  }
  if (parts.access) {
    changes.push(
      t("vs.panel.changeAccess", {
        from: publicAccessLabel(target, initial.publicAccess),
        to: publicAccessLabel(target, draft.publicAccess),
      }),
    );
  }
  if (parts.customRules) changes.push(t("vs.panel.changeCustomRules"));
  return changes;
}

/** ¿El borrador haría público lo que antes no lo era? (pide confirmación). */
export function draftBecomesPublic(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  publicAccess: PublicAccess | undefined,
): boolean {
  const before = resolveOptionalRules(optionalLayersForTarget(snapshot, target)).publicAccess
    .value;
  return effectiveAfterDraft(snapshot, target, publicAccess) === "allow" && before !== "allow";
}

/** Filas de la cascada aplicando el `publicAccess` del borrador si es editable. */
export function cascadeRowsForDraft(
  snapshot: ProjectVaultSnapshot,
  target: DashboardTarget,
  publicAccess: PublicAccess | undefined,
): ReturnType<typeof cascadeRowsAfterDraft> {
  const draft: { publicAccess?: PublicAccess } = {};
  if (canEditPublicAccess(snapshot, target)) draft.publicAccess = publicAccess;
  return cascadeRowsAfterDraft(snapshot, target, draft);
}

/** Ruta del protocolo del nivel abierto (subbóveda o raíz). */
export function protocolPathFor(snapshot: ProjectVaultSnapshot, target: DashboardTarget): string {
  if (target.kind === "subvault" && findSubvault(target.path, snapshot)) {
    return `${target.path}/${SUBVAULT_PROTOCOL_NAME}`;
  }
  return PROJECT_VAULT_PROTOCOL_NAME;
}

/** JSON del protocolo del nivel abierto, tal como se escribiría. */
export function protocolJsonFor(snapshot: ProjectVaultSnapshot, target: DashboardTarget): string {
  if (target.kind === "subvault") {
    const sub = findSubvault(target.path, snapshot);
    if (sub) return serializeSubVaultProtocol(sub.protocol);
  }
  return serializeProjectVaultProtocol(snapshot.protocol);
}

/** Salud solo en Project y en la zona privada (su exclusión de Git). */
export function showsHealthFor(node: DashboardTarget): boolean {
  return node.kind === "project" || (node.kind === "zone" && node.zone === "private");
}
