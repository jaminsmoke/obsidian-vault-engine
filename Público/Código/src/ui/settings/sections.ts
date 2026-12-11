/** Secciones de Ajustes (P126/P134): una página navigable por dominio. */
export const SETTINGS_SECTIONS = [
  "general",
  "integrations",
  "security",
  "advanced",
] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTIONS)[number];

export const DEFAULT_SETTINGS_SECTION: SettingsSectionId = "integrations";

/** Filas declarativas por sección (ids de setting), para tests y auditoría. */
export const SECTION_ROW_IDS: Record<SettingsSectionId, readonly string[]> = {
  general: ["locale-mode", "vaults"],
  security: ["safe-mode", "trusted", "image-domains"],
  integrations: [
    "composio",
    "composio-status",
    "status-summary",
    "composio-connection",
    "project-key",
    "user-id",
    "store",
    "accounts-list",
    "disconnect-all",
    "composio-catalog",
    "toolkits",
    "write",
    "confirm-false",
    "ttl",
    "block-cache",
    "catalog-cache",
    "tools",
    "session",
    "composio-tools",
    "plugins",
    "obsidian-core",
    "integrations-assisted",
    "integration-editing-toolbar",
    "integration-dataview",
    "integration-templater-obsidian",
    "integration-iconic",
    "integration-obsidian-excalidraw-plugin",
    "integrations-review",
  ],
  advanced: ["base-url"],
};

export function isSettingsSectionId(value: unknown): value is SettingsSectionId {
  return typeof value === "string" && (SETTINGS_SECTIONS as readonly string[]).includes(value);
}

export function normalizeSettingsSection(value: unknown): SettingsSectionId {
  // Legado: la página Workspaces se absorbió en Avanzado (inspector).
  if (value === "workspaces") return "advanced";
  // Legado P186: Estado, Conexión, Catálogo y Herramientas viven en Integraciones → Composio.
  if (value === "status" || value === "connection" || value === "catalog" || value === "tools") {
    return "integrations";
  }
  return isSettingsSectionId(value) ? value : DEFAULT_SETTINGS_SECTION;
}
