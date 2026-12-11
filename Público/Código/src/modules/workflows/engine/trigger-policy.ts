import { isTrustedNotePath, type SafeModeSettings } from "../../../core/security/policy/safe-mode";
import { t } from "../../../core/i18n";
import type { EventKind } from "../kismet/nodes/types";
import type { WorkpageOpening } from "../../workpages/open-context";

export function allowsPageOpen(
  opening: WorkpageOpening | undefined, target: string, settings: SafeModeSettings,
): boolean {
  return Boolean(opening?.isCurrent()
    && isTrustedNotePath(opening.path, settings)
    && isTrustedNotePath(target, settings));
}

/** Nota abierta y workflow deben ser confiables (mismo criterio que page-open). */
export function allowsFileOpen(notePath: string, target: string, settings: SafeModeSettings): boolean {
  return isTrustedNotePath(notePath, settings) && isTrustedNotePath(target, settings);
}

export function assertExplicitTemplateRun(
  opening: WorkpageOpening | undefined,
  startKind?: EventKind,
): void {
  if (opening || startKind === "page-open" || startKind === "file-open") {
    throw new Error(t("wfe.templaterManual"));
  }
}
