import { isTrustedNotePath, type SafeModeSettings } from "../../../../core/security/policy/safe-mode";
import { t } from "../../../../core/i18n";
import { isAutomaticEventKind } from "../../kismet/nodes/families/event/presentation";
import type { EventKind } from "../../kismet/nodes/types";
import type { WorkpageOpening } from "../../../workpages/open-context";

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

/** Disparos automáticos que lanza el controlador (no la work page). */
export type AutomaticTrigger =
  | "page-open" | "file-open" | "file-modify" | "file-create" | "file-delete" | "file-rename"
  | "interval" | "schedule";

/** Disparos que reaccionan a un archivo del Vault. */
const FILE_TRIGGERS: readonly AutomaticTrigger[] = [
  "page-open", "file-open", "file-modify", "file-create", "file-delete", "file-rename",
];

/**
 * ¿Puede este disparo automático ejecutar el workflow `target`?
 * - Notas (`file-open`, `file-modify`): nota y workflow confiables.
 * - Tiempo (`interval`, `schedule`): workflow confiable.
 * El evento del grafo debe ser del mismo tipo que el disparo.
 */
export function allowsAutomaticTrigger(
  trigger: AutomaticTrigger, eventKind: EventKind, notePath: string | undefined, target: string,
  settings: SafeModeSettings, options?: { subscription?: boolean },
): boolean {
  const subscription = options?.subscription === true;
  // Una suscripción (P266) no depende del tipo de evento del grafo: elige su
  // propio evento, que puede ser manual.
  if (!subscription && trigger !== eventKind) return false;
  if (FILE_TRIGGERS.includes(trigger)) {
    return Boolean(notePath) && allowsFileOpen(notePath ?? "", target, settings);
  }
  return isTrustedNotePath(target, settings);
}

export function assertExplicitTemplateRun(
  opening: WorkpageOpening | undefined,
  startKind?: EventKind,
): void {
  if (opening || (startKind !== undefined && isAutomaticEventKind(startKind))) {
    throw new Error(t("wfe.templaterManual"));
  }
}
