/**
 * Texto localizado de los problemas de contención (P233): el dominio solo
 * emite `code`/`path`/`zone` y la presentación traduce aquí.
 */
import { t } from "../../../core/i18n";
import { ZONE_FOLDER } from "../model/paths";
import type { ContainmentIssue } from "../model/types";

export function containmentIssueMessage(issue: ContainmentIssue): string {
  switch (issue.code) {
    case "public_under_private":
      return t("vs.publicUnderPrivate", { path: issue.path });
    case "zone_mismatch":
      return t("vs.zoneMismatch", { path: issue.path, zone: issue.zone ?? "" });
    case "path_outside_zone":
      return t("vs.pathOutsideZone", { path: issue.path });
    case "private_remote":
      return t("vs.privateRemoteLeak", { path: issue.path });
    case "zones_fixed":
      return t("vs.zonesFixed", { private: ZONE_FOLDER.private, public: ZONE_FOLDER.public });
  }
}
