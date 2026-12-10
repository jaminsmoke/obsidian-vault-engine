export type ExecutionPolicy = {
  toolkits?: { enable: string[] };
  tags?: { disable: string[] };
};

export const WRITE_HINTS = ["createHint", "updateHint", "destructiveHint"] as const;

export type PolicySettings = {
  toolkits: string;
  allowWriteActions: boolean;
};

/**
 * Trozo de cuerpo que limita la sesión de ejecución en el servidor:
 * - `toolkits.enable` si Ajustes tiene una lista (vacía = sin restricción).
 * - `tags.disable` con las pistas de escritura cuando la escritura está apagada.
 */
export function executionPolicy(settings: PolicySettings): ExecutionPolicy {
  const toolkits = [
    ...new Set(
      settings.toolkits
        .split(",")
        .map((value) => value.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];
  const policy: ExecutionPolicy = {};
  if (toolkits.length > 0) policy.toolkits = { enable: toolkits };
  if (!settings.allowWriteActions) policy.tags = { disable: [...WRITE_HINTS] };
  return policy;
}

/** Huella estable de la política, para invalidar solo la sesión de ejecución. */
export function policyFingerprint(policy: ExecutionPolicy): string {
  return JSON.stringify(policy);
}

/** Compara slugs de toolkit ignorando guiones y guiones bajos. */
function normalizeToolkit(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** true si el slug pertenece a un toolkit permitido, o si no hay lista. */
export function isToolkitAllowed(toolSlug: string, toolkits: string[]): boolean {
  if (toolkits.length === 0) return true;
  const slug = toolSlug.trim().toUpperCase();
  return toolkits.some((toolkit) => {
    const prefix = normalizeToolkit(toolkit).toUpperCase();
    return prefix.length > 0 && slug.startsWith(`${prefix}_`);
  });
}
