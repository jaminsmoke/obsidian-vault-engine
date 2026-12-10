import { t } from "../../../core/i18n";
import {
  canLogicalActOn,
  logicalZoneOf,
  publicAccessFromProtocol,
  type ProjectVaultSnapshot,
} from "../../vault-system";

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
  let publicAccess: "deny" | "allow" = "deny";
  if (projectVault) {
    const sub = projectVault.subvaults.find(
      (item) => item.protocol.type === "logica" && item.protocol.zone === "private",
    );
    if (sub) publicAccess = publicAccessFromProtocol(sub.protocol);
  }
  if (!canLogicalActOn({ zone: "private", type: "logica", publicAccess }, { zone: to })) {
    throw new Error(t("wfe.logicalCallDenied"));
  }
}
