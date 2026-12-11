/** Id de comunidad (carpeta `<configDir>/plugins/<id>/`). */
export const PLUGIN_ID = "vault-engine";

/** Id anterior del listing archivado (Composio Tools / Vault Engine). */
export const LEGACY_PLUGIN_ID = "composio-tools";

/**
 * View types del antiguo panel lateral (P127: tools viven en Ajustes).
 * No se registran como views; solo sirven para `detachLegacyToolLeaves`.
 * No borrar: workspaces antiguos pueden seguir trayendo esas leaves.
 */
export const PANEL_VIEW_TYPE = "vault-engine-view";
export const LEGACY_PANEL_VIEW_TYPE = "composio-tools-view";

/** Icono propio de Vault Engine (bóveda + núcleo), registrado con addIcon. */
export const VAULT_ENGINE_ICON = "vault-engine";
export const VAULT_ENGINE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M50 88 L14 68 V32 L50 12 L86 32 V68 Z"/><path d="M50 12 V50"/><path d="M14 68 L50 50 L86 68"/><path d="M50 38 L61 44.5 V57 L50 63.5 L39 57 V44.5 Z"/><circle cx="50" cy="50" r="4" fill="currentColor" stroke="none"/></svg>`;

/** Prefijo de comandos Obsidian (`${PLUGIN_ID}:…`). */
export function commandId(localId: string): string {
  return `${PLUGIN_ID}:${localId}`;
}
