import { t } from "../../../core/i18n";
import { logicalZoneOf } from "../../vault-system/logical";
import { effectivePublicAccessForPath } from "../../vault-system/model/effective-access";
import { canLogicalActOn } from "../../vault-system/model/permissions";
import type { ProjectVaultSnapshot } from "../../vault-system/model/types";

/**
 * Impide que un workflow en Lógica privada llame a uno público
 * si `publicAccess` no es allow.
 */
export function assertLogicalCallAllowed(
  fromPath: string,
  toPath: string,
  projectVault: ProjectVaultSnapshot | null | undefined,
): void {
  const from = logicalZoneOf(fromPath);
  const to = logicalZoneOf(toPath);
  if (!from || !to || from === to) return;
  if (from === "public") {
    if (to === "private") throw new Error(t("wfe.logicalCallDenied"));
    return;
  }
  const publicAccess: "deny" | "allow" = projectVault
    ? effectivePublicAccessForPath(projectVault, fromPath)
    : "deny";
  if (!canLogicalActOn({ zone: "private", type: "logica", publicAccess }, { zone: to })) {
    throw new Error(t("wfe.logicalCallDenied"));
  }
}
