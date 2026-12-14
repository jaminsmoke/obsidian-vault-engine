import type { ApiKeyScope } from "../../../core/plugin-settings";
import { httpStatus } from "../../../core/runtime/errors";

/**
 * Resultado de un paso de la sonda (sesión o ejecución).
 * `denied` solo es un 403: permiso ausente. Red, 429 y 5xx son `transient`
 * y no deben degradar el alcance guardado (P221).
 */
export type ScopeProbeStep = "ok" | "denied" | "transient";

export type KeyCapabilityProbe = {
  toolCount: number;
  /** Alcance que queda guardado. Si la sonda no concluye, es el anterior. */
  scope: ApiKeyScope | undefined;
  determined: boolean;
  reason?: string;
};

/** 403 confirma que la clave no puede; cualquier otro fallo es transitorio. */
export function classifyScopeProbeError(error: unknown): "denied" | "transient" {
  return httpStatus(error) === 403 ? "denied" : "transient";
}

/**
 * Combina los dos pasos. Un fallo transitorio en cualquiera de los dos
 * deja el alcance sin determinar: no se infiere `readonly` ni `session`.
 */
export function scopeFromProbeSteps(
  session: ScopeProbeStep,
  execute: ScopeProbeStep,
): { determined: true; scope: ApiKeyScope } | { determined: false } {
  if (session === "transient") return { determined: false };
  if (session === "denied") return { determined: true, scope: "readonly" };
  if (execute === "transient") return { determined: false };
  if (execute === "ok") return { determined: true, scope: "execute" };
  return { determined: true, scope: "session" };
}

export type ScopeBadge =
  | { kind: "scope"; scope: ApiKeyScope }
  | { kind: "undetermined" };

/** Insignias de Conexión y Estado: el alcance guardado y, si aplica, la sonda inconclusa. */
export function scopeBadges(
  scope: ApiKeyScope | undefined,
  probe: { determined: boolean } | null,
): ScopeBadge[] {
  const badges: ScopeBadge[] = [];
  if (scope) badges.push({ kind: "scope", scope });
  if (probe && !probe.determined) badges.push({ kind: "undetermined" });
  return badges;
}
