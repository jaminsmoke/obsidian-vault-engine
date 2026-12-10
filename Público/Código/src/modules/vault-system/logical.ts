import { posix } from "../../core/data/paths/posix";
import { subvaultFolder } from "./model/paths";
import type { VaultZone } from "./model/types";

/** Raíces de subbóveda Lógica (pública y privada). */
export function logicalRoots(): readonly string[] {
  return [subvaultFolder("public", "logica"), subvaultFolder("private", "logica")];
}

/** Raíz Lógica de una zona. */
export function logicalRoot(zone: VaultZone): string {
  return subvaultFolder(zone, "logica");
}

/** True si la ruta está bajo Público/Lógica o Privado/Lógica. */
export function isUnderLogical(path: string): boolean {
  const normalized = posix(path);
  for (const root of logicalRoots()) {
    if (normalized === root || normalized.startsWith(`${root}/`)) return true;
  }
  return false;
}

/** Zona de una ruta bajo Lógica, o undefined si no aplica. */
export function logicalZoneOf(path: string): VaultZone | undefined {
  const normalized = posix(path);
  for (const zone of ["public", "private"] as const) {
    const root = logicalRoot(zone);
    if (normalized === root || normalized.startsWith(`${root}/`)) return zone;
  }
  return undefined;
}

/** Carpeta padre inmediata (sin validar Lógica). */
export function enclosingFolder(path: string): string {
  const normalized = posix(path);
  const index = normalized.lastIndexOf("/");
  return index <= 0 ? "" : normalized.slice(0, index);
}

/**
 * Workflows/workpages de Lógica activos: Project API key configurada.
 * Las raíces existen con el Project Vault; no hay interruptor aparte.
 */
export function canUseLogicalWorkflows(settings: { projectApiKey: string }): boolean {
  return Boolean(settings.projectApiKey.trim());
}
