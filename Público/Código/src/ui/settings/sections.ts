/** Secciones de Ajustes (P126): una página navigable por dominio. */
export const SETTINGS_SECTIONS = [
  "status",
  "connection",
  "catalog",
  "security",
  "workspaces",
  "integrations",
  "advanced",
  "tools",
] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTIONS)[number];

export const DEFAULT_SETTINGS_SECTION: SettingsSectionId = "status";

/** Filas declarativas por sección (ids de setting), para tests y auditoría. */
export const SECTION_ROW_IDS: Record<SettingsSectionId, readonly string[]> = {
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
  workspaces: ["workspaces", "inspector-open"],
  integrations: [
    "integrations-assisted",
    "integration-editing-toolbar",
    "integration-dataview",
    "integration-templater-obsidian",
    "integration-iconic",
    "integrations-review",
  ],
  advanced: ["base-url"],
  tools: ["tools-placeholder"],
};

export function isSettingsSectionId(value: unknown): value is SettingsSectionId {
  return typeof value === "string" && (SETTINGS_SECTIONS as readonly string[]).includes(value);
}

export function normalizeSettingsSection(value: unknown): SettingsSectionId {
  return isSettingsSectionId(value) ? value : DEFAULT_SETTINGS_SECTION;
}
