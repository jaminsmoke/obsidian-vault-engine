import type { ProjectVaultHygieneConsent } from "../../../core/plugin-settings";

/** Normaliza la decisión guardada; cualquier valor raro vuelve a preguntar. */
export function normalizeHygieneConsent(value: unknown): ProjectVaultHygieneConsent {
  if (value === "granted" || value === "denied") return value;
  return "ask";
}

/** Solo se escribe `configDir/app.json` con permiso explícito. */
export function hygieneAllowed(value: unknown): boolean {
  return normalizeHygieneConsent(value) === "granted";
}
