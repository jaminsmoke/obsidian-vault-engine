import { t } from "../../../core/i18n";
import { isUnderPrivateZone, isUnderPublicZone } from "./paths";
import type { ProjectVaultProtocol, SubVaultRef } from "./types";

export type ContainmentIssue = {
  code: "public_under_private" | "zone_mismatch" | "path_outside_zone";
  path: string;
  message: string;
};

/**
 * Reglas de contención:
 * - Una subbóveda pública no puede vivir bajo la carpeta privada.
 * - `protocol.zone` debe coincidir con la carpeta donde está el `vault.json`.
 */
export function validateContainment(
  project: ProjectVaultProtocol,
  subvaults: SubVaultRef[],
): ContainmentIssue[] {
  const issues: ContainmentIssue[] = [];
  const privateFolder = project.zones.private;
  const publicFolder = project.zones.public;

  for (const sub of subvaults) {
    const underPrivate = isUnderPrivateZone(sub.path, privateFolder);
    const underPublic = isUnderPublicZone(sub.path, publicFolder);

    if (sub.protocol.zone === "public" && underPrivate) {
      issues.push({
        code: "public_under_private",
        path: sub.path,
        message: t("vs.publicUnderPrivate", { path: sub.path }),
      });
      continue;
    }

    if (sub.protocol.zone === "private" && !underPrivate) {
      issues.push({
        code: "zone_mismatch",
        path: sub.path,
        message: t("vs.zoneMismatch", { path: sub.path, zone: "private" }),
      });
      continue;
    }

    if (sub.protocol.zone === "public" && !underPublic) {
      issues.push({
        code: "zone_mismatch",
        path: sub.path,
        message: t("vs.zoneMismatch", { path: sub.path, zone: "public" }),
      });
      continue;
    }

    if (!underPrivate && !underPublic) {
      issues.push({
        code: "path_outside_zone",
        path: sub.path,
        message: t("vs.pathOutsideZone", { path: sub.path }),
      });
    }
  }

  return issues;
}
