import { isTrustedNotePath, type SafeModeSettings } from "../../../../core/security/policy/safe-mode";
import { t } from "../../../../core/i18n";
import type { WorkpageOpening } from "../../workpages/open-context";

export function allowsPageOpen(
  opening: WorkpageOpening | undefined, target: string, settings: SafeModeSettings,
): boolean {
  return Boolean(opening?.isCurrent()
    && isTrustedNotePath(opening.path, settings)
    && isTrustedNotePath(target, settings));
}

export function assertExplicitTemplateRun(opening: WorkpageOpening | undefined): void {
  if (opening) throw new Error(t("wfe.templaterManual"));
}
