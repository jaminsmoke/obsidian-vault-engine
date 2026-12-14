import {
  PROJECT_VAULT_PROTOCOL_NAME,
  SUBVAULT_PROTOCOL_NAME,
} from "../../model/paths";
import { findSubvault } from "../../model/tree";
import { allowsPublicAccessRule } from "../../protocol/rules";
import {
  serializeProjectVaultProtocol,
  serializeSubVaultProtocol,
} from "../../protocol/format";
import {
  mergeProjectCustomRules,
  mergeProjectPublicAccess,
  mergeSubVaultCustomRules,
  mergeSubVaultPublicAccess,
  mergeZoneCustomRules,
  mergeZonePublicAccess,
} from "../../model/rule-edits";
import type { DashboardTarget } from "../../model/dashboard";
import type { ProjectVaultSnapshot, PublicAccess, ScopeUserRule } from "../../model/types";

export type ControlDraft = {
  write: (path: string, data: string) => Promise<void>;
  snapshot: ProjectVaultSnapshot;
  target: DashboardTarget;
  title: string;
  publicAccess: PublicAccess | undefined;
  customRules: ScopeUserRule[];
};

/**
 * Escribe el borrador del panel en el protocolo del ámbito (P225).
 * Devuelve false si falta el título o la subbóveda, sin escribir.
 */
export async function persistControlDraft(draft: ControlDraft): Promise<boolean> {
  const { write, snapshot, target, publicAccess, customRules } = draft;
  const title = draft.title.trim();
  if (target.kind === "project") {
    if (!title) return false;
    const next = mergeProjectCustomRules(
      mergeProjectPublicAccess({ ...snapshot.protocol, title }, publicAccess),
      customRules,
    );
    await write(PROJECT_VAULT_PROTOCOL_NAME, serializeProjectVaultProtocol(next));
    return true;
  }
  if (target.kind === "zone") {
    const next = mergeZoneCustomRules(
      mergeZonePublicAccess(snapshot.protocol, target.zone, publicAccess),
      target.zone,
      customRules,
    );
    await write(PROJECT_VAULT_PROTOCOL_NAME, serializeProjectVaultProtocol(next));
    return true;
  }
  const sub = findSubvault(target.path, snapshot);
  if (!sub || !title) return false;
  const base = { ...sub.protocol, title };
  const withAccess = allowsPublicAccessRule(sub.protocol.zone, sub.protocol.type)
    ? mergeSubVaultPublicAccess(base, publicAccess)
    : (() => {
        const cleaned = { ...base };
        delete cleaned.publicAccess;
        return cleaned;
      })();
  const next = mergeSubVaultCustomRules(withAccess, customRules);
  await write(`${sub.path}/${SUBVAULT_PROTOCOL_NAME}`, serializeSubVaultProtocol(next));
  return true;
}
