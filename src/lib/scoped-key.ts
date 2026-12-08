/** Documentación de claves de proyecto con alcance. */
export const SCOPED_KEY_DOCS_URL =
  "https://docs.composio.dev/reference/authenticating-to-composio/project-api-key-permissions";

/** Panel de Composio donde se crea la clave (Platform → proyecto → Settings → API Keys). */
export const SCOPED_KEY_DASHBOARD_URL = "https://platform.composio.dev";

/**
 * Permisos mínimos según las rutas que usa el plugin hoy:
 * sesión + link (`/tool_router/session…`), catálogo (`/tools`),
 * ejecución (`…/execute`) y listado de cuentas (`/connected_accounts`).
 * Listar toolkits va por la sesión, no por `/toolkits`, así que Toolkits Read
 * no hace falta. Conectar apps usa `…/link` (Session management Write), no
 * Connected accounts Write.
 */
export const SCOPED_KEY_MIN_PERMISSIONS = [
  { area: "Session management", level: "Read and write" },
  { area: "Session tool execution", level: "Write only" },
  { area: "Connected accounts", level: "Read only" },
  { area: "Tools", level: "Read only" },
] as const;

/** Áreas conocidas de Composio, para reconocerlas en un 403. */
export const COMPOSIO_PERMISSION_AREAS = [
  "Session management",
  "Session tool execution",
  "Connected accounts",
  "Tools",
  "Toolkits",
  "Auth configs",
  "Triggers",
  "Webhooks",
  "Observability",
  "MCP (Legacy)",
  "Tool execution (Legacy)",
  "Proxy execute (Legacy)",
] as const;

/** Texto corto para la fila de Ajustes. */
export function scopedKeySettingsHint(): string {
  const list = SCOPED_KEY_MIN_PERMISSIONS.map(
    (item) => `${item.area} (${nivelEs(item.level)})`,
  ).join("; ");
  return (
    `Recomendada: una clave acotada con ${list}. ` +
    "Los permisos no se pueden cambiar después de crearla. " +
    "Opcional: limita por IP en Composio si tu red es fija."
  );
}

/**
 * Si el cuerpo del error nombra un área de permiso, la devuelve; si no, null.
 * Composio no documenta un formato fijo: se busca por nombre de área o por el
 * slug con guiones bajos que aparece en algunos 403 (`auth_configs`, …).
 */
export function missingPermissionFromDetail(detail: string): string | null {
  const lower = detail.toLowerCase();
  let found: string | null = null;
  for (const area of COMPOSIO_PERMISSION_AREAS) {
    const plain = area.toLowerCase();
    const snake = plain.replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    if (!lower.includes(plain) && !lower.includes(snake)) continue;
    // Preferir el nombre más largo si varios coinciden (p. ej. Session tool
    // execution frente a Session management).
    if (!found || area.length > found.length) found = area;
  }
  return found;
}

type AccessLevel = (typeof SCOPED_KEY_MIN_PERMISSIONS)[number]["level"];

function nivelEs(level: AccessLevel): string {
  switch (level) {
    case "Read only":
      return "solo lectura";
    case "Write only":
      return "solo escritura";
    case "Read and write":
      return "lectura y escritura";
    default: {
      const _exhaustive: never = level;
      return _exhaustive;
    }
  }
}
