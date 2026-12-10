/** Secciones de Ajustes (P126/P134): una página navigable por dominio. */
export const SETTINGS_SECTIONS = [
  "general",
  "status",
  "connection",
  "catalog",
  "security",
  "integrations",
  "advanced",
  "tools",
] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTIONS)[number];

export const DEFAULT_SETTINGS_SECTION: SettingsSectionId = "status";

/** Filas declarativas por sección (ids de setting), para tests y auditoría. */
export const SECTION_ROW_IDS: Record<SettingsSectionId, readonly string[]> = {
  general: ["locale-mode"],
  status: ["status-summary"],
  connection: ["project-key", "user-id", "store", "accounts-list", "disconnect-all"],
  catalog: [
    "toolkits",
    "write",
    "confirm-false",
    "ttl",
    "block-cache",
    "catalog-cache",
    "tools",
    "session",
  ],
  security: ["safe-mode", "trusted", "image-domains"],
  integrations: [
    "composio",
    "plugins",
    "obsidian-core",
    "integrations-assisted",
    "integration-editing-toolbar",
    "integration-dataview",
    "integration-templater-obsidian",
    "integration-iconic",
    "integrations-review",
  ],
  advanced: ["base-url"],
  tools: ["tools-panel"],
};

export function isSettingsSectionId(value: unknown): value is SettingsSectionId {
  return typeof value === "string" && (SETTINGS_SECTIONS as readonly string[]).includes(value);
}

export function normalizeSettingsSection(value: unknown): SettingsSectionId {
  // Legado: la página Workspaces se absorbió en Avanzado (inspector).
  if (value === "workspaces") return "advanced";
  return isSettingsSectionId(value) ? value : DEFAULT_SETTINGS_SECTION;
}
