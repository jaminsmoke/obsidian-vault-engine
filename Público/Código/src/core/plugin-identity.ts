/** Id de comunidad actual (carpeta `.obsidian/plugins/<id>/`). */
export const PLUGIN_ID = "vault-engine";

/** Id anterior (Composio Tools); solo migración y deprecación. */
export const LEGACY_PLUGIN_ID = "composio-tools";

/** View del panel de tools / conexiones. */
export const PANEL_VIEW_TYPE = "vault-engine-view";

/** View type legado guardado en workspace.json de installs antiguas. */
export const LEGACY_PANEL_VIEW_TYPE = "composio-tools-view";

/** Prefijo de comandos Obsidian (`${PLUGIN_ID}:…`). */
export function commandId(localId: string): string {
  return `${PLUGIN_ID}:${localId}`;
}
